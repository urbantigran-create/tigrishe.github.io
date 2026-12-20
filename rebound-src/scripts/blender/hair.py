"""Причёски каста настоящей геометрией (headless Blender + Cycles CPU).

Зачем: в игре волосы собираются в TypeScript из десятков патчей на эллипсоиде
черепа. Даже с объёмными «прядями» (см. src/entities/hairKit.ts) это остаётся
поверхностью головы — чёлка не имеет собственной толщины, пряди не
перекрывают друг друга слоями, силуэт гладкий.

Здесь волосы строятся как в любом стилизованном пайплайне: базовый колпак по
черепу + отдельные пряди-ленты с толщиной, сужением к кончику и наклоном.
Пряди кладутся слоями (сначала тёмный подслой, потом основной, потом блики),
поэтому вблизи видно расслоение, а не «шлем».

    python3 scripts/blender/hair.py --char kai --shape preview/mh/head-kai.json \
        --render preview/hair --glb public/models/hair/kai.glb

Координаты: авторские — игровые (x вправо, y вверх, z вперёд), метры; внутри
переводятся в Blender (x, y, z) → (x, -z, y), glTF экспорт возвращает Y-up.

СТАТУС (черновик): пряди-ленты и их раскладка уже дают нужное расслоение, но
колпак по черепу в общем рендере пока не читается — разбираться дальше.
В игру этот GLB ещё не подключён; то, что проверено, — геометрия прядей.
"""

from __future__ import annotations

import argparse
import json
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()
from mathutils import Vector  # noqa: E402
import bmesh  # noqa: E402

TAU = math.pi * 2

# ── палитры: сняты пипеткой с официальных карточек ────────────────────────────
PALETTE = {
    "kai": {"main": "#dbc7a2", "shade": "#a8845f", "light": "#f2e8cd"},
    "mimi": {"main": "#f7c3d6", "shade": "#e08fb0", "light": "#ffdce9"},
}


def hex_to_rgb(value: str) -> tuple[float, float, float]:
    value = value.lstrip("#")
    srgb = [int(value[i : i + 2], 16) / 255.0 for i in (0, 2, 4)]

    def to_linear(c: float) -> float:
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    return tuple(to_linear(c) for c in srgb)


class Head:
    """Суперэллипсоид черепа — та же форма, что в hairKit.onShell."""

    def __init__(self, shape: dict):
        self.c = Vector((shape["cx"], shape["cy"], shape["cz"]))
        self.r = Vector((shape["rx"], shape["ry"], shape["rz"]))
        self.brow = shape.get("browY", self.c.y + self.r.y * 0.2)
        self.chin = shape.get("chinY", self.c.y - self.r.y)
        self.crown = shape.get("crownY", self.c.y + self.r.y)

    def point(self, u: float, v: float, grow: float = 0.0) -> Vector:
        cv = math.cos(v)
        sx, sy, sz = math.sin(u) * cv, math.sin(v), math.cos(u) * cv
        k = (abs(sx) ** 2.6 + abs(sy) ** 2.6 + abs(sz) ** 2.6) ** (1 / 2.6) or 1.0
        return Vector((
            self.c.x + (self.r.x + grow) * sx / k,
            self.c.y + (self.r.y + grow) * sy / k,
            self.c.z + (self.r.z + grow) * sz / k,
        ))

    def normal(self, u: float, v: float) -> Vector:
        p = self.point(u, v)
        n = p - self.c
        n.normalize()
        return n


def to_blender(p: Vector) -> Vector:
    # игра: x вправо, y вверх, z вперёд → Blender: Z вверх, персонаж смотрит -Y
    return Vector((p.x, -p.z, p.y))


def make_object(name: str, verts: list[Vector], faces: list[tuple[int, ...]], color: str, smooth=True):
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata([tuple(to_blender(v)) for v in verts], [], [tuple(f) for f in faces])
    mesh.validate()
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    mat = bpy.data.materials.get(f"hair_{color}")
    if mat is None:
        mat = bpy.data.materials.new(f"hair_{color}")
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes["Principled BSDF"]
        bsdf.inputs["Base Color"].default_value = (*hex_to_rgb(color), 1.0)
        bsdf.inputs["Roughness"].default_value = 0.62
        if "Specular IOR Level" in bsdf.inputs:
            bsdf.inputs["Specular IOR Level"].default_value = 0.28
    obj.data.materials.append(mat)
    if smooth:
        for poly in mesh.polygons:
            poly.use_smooth = True
    return obj


def cap(head: Head, hairline) -> list:
    """Колпак по черепу с кромкой, зависящей от азимута."""
    seg_u, seg_v = 56, 26
    verts: list[Vector] = []
    faces: list[tuple[int, ...]] = []
    for i in range(seg_u):
        u = -math.pi + (i / seg_u) * TAU
        v0 = hairline(u)
        for j in range(seg_v + 1):
            t = j / seg_v
            v = v0 + (math.pi / 2 + 0.04 - v0) * (t ** 0.85)
            verts.append(head.point(u, v, 0.014 + 0.004 * (1 - t)))
    row = seg_v + 1
    for i in range(seg_u):
        i2 = (i + 1) % seg_u
        for j in range(seg_v):
            a = i * row + j
            b = i2 * row + j
            faces.append((a, b, b + 1, a + 1))
    obj = make_object("cap", verts, faces, PALETTE[_char]["main"])
    return [obj]


def ribbon(head: Head, path, widths, grow, color, thickness=0.006):
    """Прядь-локон: выгнутая по ширине лента с толщиной (Solidify).

    Плоская лента в рендере читается листом бумаги. Настоящая прядь выгнута
    поперёк: центр вынесен наружу от черепа, края прижаты. Три образующих по
    ширине + Solidify дают объём без сложной топологии.
    """
    rings = []
    n = len(path) - 1
    for i, (u, v) in enumerate(path):
        t = i / n
        g = grow + 0.008 * t
        p = head.point(u, v, g)
        nxt = path[min(i + 1, n)]
        prv = path[max(i - 1, 0)]
        du = nxt[0] - prv[0]
        dv = nxt[1] - prv[1]
        tan = head.point(u + du * 0.5, v + dv * 0.5, g) - head.point(u - du * 0.5, v - dv * 0.5, g)
        if tan.length < 1e-6:
            tan = Vector((0, 0, 1))
        tan.normalize()
        nrm = head.normal(u, v)
        side = tan.cross(nrm)
        if side.length < 1e-6:
            side = Vector((1, 0, 0))
        side.normalize()
        w = widths[i] * 0.5
        arch = w * 0.42 * (1.0 - 0.5 * t)
        rings.append([
            p + side * w - nrm * 0.002,
            p + nrm * arch,
            p - side * w - nrm * 0.002,
        ])
    verts: list[Vector] = []
    for r in rings:
        verts.extend(r)
    faces: list[tuple[int, ...]] = []
    for i in range(len(rings) - 1):
        a = i * 3
        b = (i + 1) * 3
        faces.append((a, a + 1, b + 1, b))
        faces.append((a + 1, a + 2, b + 2, b + 1))
    obj = make_object("lock", verts, faces, color)
    solid = obj.modifiers.new("solid", "SOLIDIFY")
    solid.thickness = thickness
    solid.offset = 0.0
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.modifier_apply(modifier=solid.name)
    return obj


def lock_path(head: Head, u0: float, u1: float, v0: float, v1: float, bulge: float = 0.0, steps: int = 7):
    """Дуга от корня к кончику: середина вынесена вперёд по азимуту (волна)."""
    path = []
    for i in range(steps):
        t = i / (steps - 1)
        u = u0 + (u1 - u0) * t + bulge * math.sin(math.pi * t)
        v = v0 + (v1 - v0) * (t ** 0.92)
        path.append((u, v))
    return path


def widths_profile(w0: float, w1: float, steps: int, power: float = 0.8):
    return [w0 + (w1 - w0) * (i / (steps - 1)) ** power for i in range(steps)]


# ── стили ─────────────────────────────────────────────────────────────────────
_char = "kai"


def style_shaggy(head: Head) -> list:
    """Kai: отросший шэг — длинная чёлка-вихрь, виски до скулы, кончики наружу.

    Чёлка строится от ЛИНИИ РОСТА (v ≈ 0.8), а не от темени: пряди, начатые у
    макушки, стекают по всей голове и читаются щупальцами. Пробор — справа
    (u = +0.55), поэтому справа пряди короче, а слева доходят до скулы.
    """
    pal = PALETTE[_char]
    objs = cap(head, lambda u: (0.50 if abs(u) < 0.95 else -0.46 - 0.14 * math.cos(u)))
    # ── чёлка: три слоя, от подслоя к бликам ────────────────────────────────
    layers = [
        # (u корня, u кончика, v корня, v кончика, ширина, grow, цвет)
        (0.50, 0.22, 0.83, 0.30, 0.050, 0.012, pal["shade"]),
        (0.34, -0.10, 0.86, 0.18, 0.050, 0.014, pal["shade"]),
        (0.18, -0.44, 0.88, 0.10, 0.048, 0.016, pal["shade"]),
        (0.02, -0.78, 0.90, 0.06, 0.046, 0.018, pal["shade"]),
        (0.62, 0.36, 0.80, 0.40, 0.044, 0.022, pal["main"]),
        (0.46, 0.06, 0.84, 0.26, 0.046, 0.024, pal["main"]),
        (0.32, -0.20, 0.86, 0.16, 0.048, 0.026, pal["main"]),
        (0.18, -0.48, 0.88, 0.08, 0.046, 0.028, pal["main"]),
        (0.04, -0.76, 0.90, 0.04, 0.044, 0.030, pal["main"]),
        (-0.10, -1.02, 0.92, 0.10, 0.040, 0.032, pal["main"]),
        (0.58, 0.30, 0.82, 0.44, 0.030, 0.034, pal["light"]),
        (0.40, 0.02, 0.86, 0.32, 0.028, 0.036, pal["light"]),
        (0.24, -0.26, 0.88, 0.22, 0.026, 0.038, pal["light"]),
    ]
    for u0, u1, v0, v1, w, grow, color in layers:
        steps = 7
        # лёгкая волна: середина пряди вынесена по азимуту
        bulge = -0.10 if u1 < u0 else 0.0
        path = lock_path(head, u0, u1, v0, v1, bulge, steps)
        objs.append(ribbon(head, path, widths_profile(w, 0.007, steps), grow, color))
    # ── виски и уши ─────────────────────────────────────────────────────────
    for side in (-1, 1):
        objs.append(ribbon(head, [(side * 1.05, 0.78), (side * 1.28, 0.42), (side * 1.32, 0.00),
                                  (side * 1.24, -0.44), (side * 1.26, -0.60)],
                           widths_profile(0.062, 0.014, 5), 0.014, pal["main"]))
        objs.append(ribbon(head, [(side * 0.98, 0.66), (side * 1.16, 0.22), (side * 1.18, -0.18)],
                           widths_profile(0.034, 0.010, 3), 0.026, pal["shade"]))
    # ── затылок: пряди с подвёрнутыми кончиками ─────────────────────────────
    for i in range(8):
        a = math.pi - 1.45 + (i / 7) * 2.9
        path = [(a, 0.62), (a + 0.04 * (1 if i % 2 else -1), 0.10),
                (a + 0.12 * (1 if i % 2 else -1), -0.50)]
        objs.append(ribbon(head, path, widths_profile(0.052, 0.014, 3), 0.016,
                           pal["shade"] if i % 3 == 0 else pal["main"]))
    # ── торчащие пряди у темени ─────────────────────────────────────────────
    for i in range(3):
        a = 0.7 + i * 0.45
        objs.append(ribbon(head, [(a, 1.15), (a + 0.08, 1.34), (a + 0.20, 1.44)],
                           widths_profile(0.034, 0.004, 3), 0.020, pal["main"], thickness=0.007))
    return objs


def style_bob(head: Head) -> list:
    """Mimi: розовый боб с пробором, длинные пряди у лица, подвёрнутые кончики."""
    pal = PALETTE[_char]
    objs = cap(head, lambda u: (0.55 if abs(u) < 0.9 else -0.58 - 0.12 * math.cos(u)))
    # чёлка с пробором
    for side in (-1, 1):
        for k in range(3):
            steps = 7
            u0 = side * (0.10 + k * 0.10)
            u1 = side * (0.62 + k * 0.22)
            objs.append(ribbon(head, lock_path(head, u0, u1, 1.12, 0.06 - k * 0.10, 0.10 * side, steps),
                               widths_profile(0.040, 0.008, steps), 0.022 + 0.003 * k,
                               pal["light"] if k == 0 else pal["main"]))
    # длинные пряди у лица
    for side in (-1, 1):
        for k, (du, v_end) in enumerate(((0.0, -0.72), (0.16, -0.50))):
            objs.append(ribbon(head, [(side * (1.10 + k * 0.1), 0.92), (side * (1.32 + k * 0.1), 0.40),
                                      (side * (1.30 + k * 0.1), -0.20), (side * (1.18 + k * 0.1), v_end)],
                               widths_profile(0.062, 0.014, 4), 0.018, pal["main"] if k == 0 else pal["shade"]))
    # затылок с «волной»: кончики наружу
    for i in range(9):
        a = math.pi - 1.7 + (i / 8) * 3.4
        objs.append(ribbon(head, [(a, 0.50), (a + 0.05 * (1 if i % 2 else -1), -0.10),
                                  (a + 0.14 * (1 if i % 2 else -1), -0.70)],
                           widths_profile(0.048, 0.012, 3), 0.020,
                           pal["shade"] if i % 3 == 1 else pal["main"]))
    return objs


STYLES = {"shaggy": style_shaggy, "bob": style_bob}


# ── сборка, рендер, экспорт ───────────────────────────────────────────────────
def join(objs, name: str):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    obj = bpy.context.object
    obj.name = name
    return obj


def proxy_head(head: Head):
    """Кожаная «голова» для превью: без неё волосы висят в воздухе."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=1.0,
                                         location=tuple(to_blender(head.c)))
    ob = bpy.context.object
    ob.scale = (head.r.x * 1.02, head.r.z * 1.02, head.r.y * 1.02)
    mat = bpy.data.materials.new("skin_preview")
    mat.use_nodes = True
    mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (*hex_to_rgb("#e8c3a6"), 1)
    ob.data.materials.append(mat)
    for poly in ob.data.polygons:
        poly.use_smooth = True
    return ob


def render(path: str, samples: int, head: Head, views=(0.0, 35.0, 90.0)):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.render.resolution_x = 460
    scene.render.resolution_y = 520
    scene.render.film_transparent = False
    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.10, 0.12, 0.16, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.55
    scene.world = world
    bpy.ops.object.light_add(type="AREA", location=(1.6, -1.9, 2.4))
    key = bpy.context.object
    key.data.energy = 420
    key.data.size = 2.4
    bpy.ops.object.light_add(type="AREA", location=(-1.8, -1.2, 1.4))
    fill = bpy.context.object
    fill.data.energy = 160
    fill.data.size = 2.0
    cam_data = bpy.data.cameras.new("cam")
    cam = bpy.data.objects.new("cam", cam_data)
    bpy.context.collection.objects.link(cam)
    scene.camera = cam
    cam_data.lens = 55
    target = to_blender(head.c) + Vector((0, 0, 0.01))
    dist = 0.86
    outs = []
    for i, yaw in enumerate(views):
        a = math.radians(yaw)
        cam.location = target + Vector((math.sin(a) * dist, -math.cos(a) * dist, 0.05))
        direction = target - cam.location
        cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        out = f"{path}-{int(yaw)}.png"
        scene.render.filepath = out
        bpy.ops.render.render(write_still=True)
        outs.append(out)
    return outs


def main() -> int:
    global _char
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--style", default="")
    ap.add_argument("--shape", default="", help="JSON-файл с параметрами черепа")
    ap.add_argument("--glb", default="")
    ap.add_argument("--render", default="")
    ap.add_argument("--samples", type=int, default=40)
    args = ap.parse_args()

    _char = args.char
    style = args.style or ("bob" if _char in ("mimi", "dawn") else "shaggy")
    with open(args.shape, "r", encoding="utf-8") as fh:
        shape = json.load(fh)
    head = Head(shape)

    clean_scene(bpy)
    objs = STYLES[style](head)
    obj = join(objs, f"hair_{_char}")
    tris = sum(len(p.vertices) - 2 for p in obj.data.polygons)
    print(f"[hair] {_char}/{style}: {tris} треугольников")

    if args.render:
        proxy_head(head)
        outs = render(args.render, args.samples, head)
        print("[hair] превью:", ", ".join(outs))

    if args.glb:
        os.makedirs(os.path.dirname(args.glb), exist_ok=True)
        # только волосы, без превью-головы
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.export_scene.gltf(
            filepath=args.glb, export_format="GLB", use_selection=True,
            export_yup=True, export_apply=True,
        )
        print(f"[hair] GLB: {args.glb} ({os.path.getsize(args.glb)} байт)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
