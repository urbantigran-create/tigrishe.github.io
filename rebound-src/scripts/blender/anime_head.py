"""Аниме-голова с нуля: не шар с наклейкой, а честная сетка.

Зачем отдельный файл. `head.py` строил голову деформацией сферы — на рендере
получалось яйцо с крошечными глазами. Здесь голова собирается как **лофт из
горизонтальных сечений**: для каждой высоты задана полуширина и глубины
вперёд/назад, поэтому череп, скулы, челюсть и подбородок управляются числами,
а не суммой гауссов.

Что есть в модели:
  * череп с плоским «лицом» (плоскость, а не выпуклость);
  * сужение к подбородку с сохранением угла челюсти;
  * глазницы с вырезанным миндалевидным отверстием и глазным яблоком внутри
    (склера + радужка + зрачок + блик) — глаз виден настоящий, не наклейка;
  * верхняя ресница-обводка по кромке века, брови;
  * нос-клин, губы, уши, шея;
  * волосы: оболочка по черепу + пряди-клинья с толщиной.

Запуск (из rebound-src):
    python3 scripts/blender/anime_head.py --char kai --render preview/blender/head
    python3 scripts/blender/anime_head.py --all --render preview/blender/head
"""

from __future__ import annotations

import argparse
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()
import bmesh  # noqa: E402
from mathutils import Vector  # noqa: E402

# --------------------------------------------------------------------------- #
# параметры каста: то, что делает персонажа собой
# --------------------------------------------------------------------------- #
CFG = None              # текущий конфиг персонажа (нужен хелперам геометрии)
EYE_TEX_DIR = "preview/blender/eyes"   # карты глаз из make_eye_textures.py
HEAD_H = 0.235          # высота головы, м (аниме: ~6.5 голов в росте 1.7)
TAU = math.tau

CAST = {
    "kai": dict(
        id="kai", skin="#eccfb4", eye="#9ec4de", iris_dark="#3d6480", hair="#cdb992",
        hair_dark="#9d8462", hair_light="#f0e7d0", lash="#4a4152", brow="#b9a687", lip="#b8788a",
        jaw=1.00, cheek=1.00, brow_h=1.00, hair_style="shaggy", head=1.00,
    ),
    "mimi": dict(
        id="mimi", skin="#f4d3bb", eye="#d95f8c", iris_dark="#8d2b50", hair="#f2b3cd",
        hair_dark="#e08fb0", hair_light="#ffdce9", lash="#7a4257", brow="#c79bb0", lip="#c2687f",
        jaw=0.92, cheek=1.06, brow_h=0.92, hair_style="long", head=0.97,
    ),
    "noah": dict(
        id="noah", skin="#96613f", eye="#a9d0e4", iris_dark="#3a5f78", hair="#2e2018",
        hair_dark="#1d130e", hair_light="#4a3325", lash="#241a14", brow="#241a14", lip="#8a4a52",
        jaw=1.04, cheek=1.00, brow_h=1.10, hair_style="curly", head=1.02,
    ),
}

# --------------------------------------------------------------------------- #
# профиль головы: (t, полуширина, глубина вперёд, глубина назад)
# t = 0 подбородок, 1 макушка. Глубины — от оси, метры.
# --------------------------------------------------------------------------- #
PROFILE = [
    (0.00, 0.031, 0.032, 0.028),   # подбородок (не точка: у аниме он мягкий)
    (0.05, 0.044, 0.041, 0.036),
    (0.10, 0.054, 0.047, 0.046),   # угол челюсти
    (0.18, 0.059, 0.051, 0.054),
    (0.26, 0.066, 0.054, 0.062),   # рот
    (0.34, 0.070, 0.055, 0.068),
    (0.42, 0.075, 0.057, 0.075),   # скула
    (0.50, 0.078, 0.058, 0.082),   # линия глаз
    (0.58, 0.079, 0.058, 0.088),   # бровь
    (0.66, 0.078, 0.056, 0.092),   # висок
    (0.74, 0.075, 0.052, 0.093),
    (0.82, 0.069, 0.045, 0.089),
    (0.90, 0.058, 0.036, 0.080),
    (0.95, 0.043, 0.026, 0.066),
    (0.99, 0.022, 0.014, 0.045),
    (1.00, 0.000, 0.000, 0.000),
]

RING_SEG = 64           # сегментов в кольце
RING_ROWS = 44          # колец по высоте (частые — чтобы вырезать глаз дугой, а не прямоугольником)
EYE_T = 0.455           # высота линии глаз в профиле
EYE_X = 0.0400          # половина межзрачкового (просвет между глазами ≈ 0.2 ширины лица)
EYE_OPEN_A = 0.0245     # полуширина глаза
EYE_OPEN_B = 0.0160     # полувысота глаза


# --------------------------------------------------------------------------- #
# мелкая математика
# --------------------------------------------------------------------------- #
def sstep(a: float, b: float, x: float) -> float:
    if a == b:
        return 0.0 if x < a else 1.0
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3.0 - 2.0 * t)


def hex_rgb(value: str) -> tuple[float, float, float]:
    value = value.lstrip("#")
    srgb = [int(value[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb)


def saturate(rgb, amount: float):
    """Поднять насыщенность плоского цвета — аниме-радужка не бывает пастельно-серой."""
    r, g, b = rgb
    m = (r + g + b) / 3.0
    return tuple(min(1.0, max(0.0, m + (c - m) * (1.0 + amount))) for c in rgb)


def lerp(a, b, t):
    return a + (b - a) * t


def profile_at(t: float):
    """Линейная интерполяция профиля по t."""
    t = max(0.0, min(1.0, t))
    for i in range(len(PROFILE) - 1):
        t0, w0, f0, b0 = PROFILE[i]
        t1, w1, f1, b1 = PROFILE[i + 1]
        if t0 <= t <= t1:
            k = 0.0 if t1 == t0 else (t - t0) / (t1 - t0)
            return lerp(w0, w1, k), lerp(f0, f1, k), lerp(b0, b1, k)
    return PROFILE[-1][1], PROFILE[-1][2], PROFILE[-1][3]


# --------------------------------------------------------------------------- #
# материалы
# --------------------------------------------------------------------------- #
def mat(name: str, rgb, rough=0.55, sss=0.0, emit=0.0):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    if sss:
        try:
            bsdf.inputs["Subsurface Weight"].default_value = sss
        except KeyError:
            pass
    if emit:
        for key in ("Emission Color", "Emission"):
            if key in bsdf.inputs:
                bsdf.inputs[key].default_value = (*rgb, 1.0)
                break
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emit
    return m


def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj


def mesh_object(name: str, verts, faces, material=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    if smooth:
        for poly in me.polygons:
            poly.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    if material:
        me.materials.append(material)
    return link(ob)


# --------------------------------------------------------------------------- #
# череп
# --------------------------------------------------------------------------- #
def head_surface(t: float, angle: float) -> Vector:
    """Точка поверхности головы: t — высота, angle — по кольцу (0 = вперёд)."""
    w, front, back = profile_at(t)
    z = t * HEAD_H
    # эллипс с разной глубиной спереди и сзади
    cy = -front * math.cos(angle) if math.cos(angle) > 0 else back * -math.cos(angle)
    x = w * math.sin(angle)
    return Vector((x, cy, z))


def face_curve(p: Vector, cfg) -> Vector:
    """Плоскость лица: сглаживаем выпуклость, добавляем скулы и подбородок."""
    x, y, z = p
    t = z / HEAD_H
    frontness = max(0.0, -y)

    # «плоское лицо»: центр выдвинут меньше, чем бока — так лицо читается
    # плоскостью, а не шаром (главная ошибка новичка по гайдам Blender Studio)
    flat = 1.0 - 0.16 * math.exp(-((x / 0.040) ** 2)) * sstep(0.18, 0.42, t) * (1.0 - sstep(0.62, 0.8, t))
    y *= flat

    # скула
    cheek = math.exp(-((t - 0.40) / 0.075) ** 2) * math.exp(-((abs(x) - 0.050) / 0.028) ** 2)
    y -= 0.002 * cheek * cfg["cheek"]

    # подбородок чуть вперёд, к нему лицо сходится клином
    chin = math.exp(-((t - 0.04) / 0.055) ** 2)
    y -= 0.007 * chin * (1.0 - sstep(0.0, 0.030, abs(x)))

    # челюсть: сужаем к подбородку, но не в конус — угол челюсти остаётся
    if t < 0.42:
        k = (1.0 - 0.06 * cfg["jaw"] * sstep(0.42, 0.02, t))
        x *= k
    # надо лбом череп слегка сужается (виски)
    if t > 0.62:
        x *= 1.0 - 0.10 * sstep(0.62, 0.95, t)

    # нос: спинка + кончик — объём в самом лофте, иначе в профиле «шарик на палочке»
    bridge = math.exp(-((t - 0.415) / 0.105) ** 2) * math.exp(-(x / 0.0115) ** 2)
    tip = math.exp(-((t - 0.352) / 0.030) ** 2) * math.exp(-(x / 0.0100) ** 2)
    y -= 0.0070 * bridge + 0.0135 * tip
    # крылья носа
    wing = math.exp(-((t - 0.338) / 0.022) ** 2) * math.exp(-((abs(x) - 0.0105) / 0.0055) ** 2)
    y -= 0.0024 * wing
    # губы
    lips = math.exp(-((t - 0.22) / 0.035) ** 2) * math.exp(-(x / 0.020) ** 2)
    y -= 0.0052 * lips

    return Vector((x, y, z))


def build_skull(cfg):
    verts = []
    faces = []
    rings = RING_ROWS
    for r in range(rings):
        t = r / (rings - 1)
        for s in range(RING_SEG):
            angle = TAU * s / RING_SEG
            p = head_surface(t, angle)
            verts.append(face_curve(p, cfg))
    for r in range(rings - 1):
        for s in range(RING_SEG):
            a = r * RING_SEG + s
            b = r * RING_SEG + (s + 1) % RING_SEG
            c = (r + 1) * RING_SEG + (s + 1) % RING_SEG
            d = (r + 1) * RING_SEG + s
            faces.append((a, b, c, d))
    bottom = len(verts)
    verts.append(Vector((0.0, 0.004, -0.006)))
    for s in range(RING_SEG):
        faces.append((bottom, (s + 1) % RING_SEG, s))
    top = len(verts)
    verts.append(Vector((0.0, 0.006, HEAD_H + 0.002)))
    last = (rings - 1) * RING_SEG
    for s in range(RING_SEG):
        faces.append((top, last + s, last + (s + 1) % RING_SEG))
    return verts, faces


def cut_eye_openings(ob, cfg):
    """Вырезаем миндалевидные отверстия век: иначе глазное яблоко не видно."""
    me = ob.data
    bm = bmesh.new()
    bm.from_mesh(me)
    ez = EYE_T * HEAD_H
    doomed = []
    for f in bm.faces:
        c = f.calc_center_median()
        if c.y > -0.010:
            continue
        for sx in (-1, 1):
            u = c.x - sx * EYE_X
            v = c.z - ez
            ang = math.radians(6.0) * sx
            ur = u * math.cos(ang) + v * math.sin(ang)
            vr = -u * math.sin(ang) + v * math.cos(ang)
            if (ur / EYE_OPEN_A) ** 2 + (vr / EYE_OPEN_B) ** 2 < 1.0:
                doomed.append(f)
                break
    bmesh.ops.delete(bm, geom=doomed, context="FACES")
    bm.to_mesh(me)
    bm.free()
    return len(doomed)


# --------------------------------------------------------------------------- #
# глаз: склера, радужка, зрачок, блик
# --------------------------------------------------------------------------- #
def uv_sphere(radius, seg=24, ring=16, squash=(1.0, 1.0, 1.0)):
    verts = []
    faces = []
    for i in range(ring + 1):
        phi = math.pi * i / ring
        for j in range(seg):
            th = TAU * j / seg
            verts.append(Vector((
                radius * math.sin(phi) * math.cos(th) * squash[0],
                radius * math.sin(phi) * math.sin(th) * squash[1],
                radius * math.cos(phi) * squash[2],
            )))
    for i in range(ring):
        for j in range(seg):
            a = i * seg + j
            b = i * seg + (j + 1) % seg
            c = (i + 1) * seg + (j + 1) % seg
            d = (i + 1) * seg + j
            faces.append((a, b, c, d))
    return verts, faces


def disc(name, cx, cz, rx, rz, y, material, dome=0.0, ring=56, tilt=0.0):
    """Плоский эллипс-декаль, смотрящий вперёд (-Y).

    Аниме-глаз — это слои плоских форм в глазнице, а не набор шаров:
    так радужка и зрачок всегда видны целиком и не «плавают» в склере.
    """
    verts = [Vector((cx, y - dome, cz))]
    for i in range(ring):
        a = TAU * i / ring
        x = rx * math.cos(a)
        z = rz * math.sin(a)
        verts.append(Vector((cx + x, y, cz + z)))
    faces = []
    for i in range(ring):
        faces.append((0, 1 + i, 1 + (i + 1) % ring))
    return mesh_object(name, verts, faces, material)


def eye_material(cid: str):
    """Материал глаза: нарисованная карта с альфой (sclera + радужка + блики)."""
    path = os.path.join(EYE_TEX_DIR, f"eye-{cid}.png")
    img = bpy.data.images.load(path, check_existing=True) if os.path.exists(path) else None
    m = bpy.data.materials.new(f"eye_{cid}")
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.34
    if img is not None:
        tex = nt.nodes.new("ShaderNodeTexImage")
        tex.image = img
        tex.interpolation = "Linear"
        tex.extension = "CLIP"
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
        nt.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
        for attr, value in (("blend_method", "CLIP"), ("surface_render_method", "DITHERED")):
            try:
                setattr(m, attr, value)
            except Exception:
                pass
    return m


def build_eye(cfg, side: int):
    """Глаз — плоская карта в глазнице (техника аниме-моделей), а не набор шаров."""
    w = 2 * EYE_OPEN_A * 1.30
    h = 2 * EYE_OPEN_B * 1.60
    ez = EYE_T * HEAD_H
    ex = side * EYE_X
    _w, front, _b = profile_at(EYE_T)
    surface_y = face_curve(Vector((ex, -front, ez)), cfg).y
    y0 = surface_y + 0.0068

    nx, nz = 18, 14
    verts = []
    uvs = []
    faces = []
    for j in range(nz + 1):
        v = j / nz
        for i in range(nx + 1):
            u = i / nx
            x = ex + (u - 0.5) * w
            z = ez - 0.0006 + (v - 0.5) * h
            # карта повторяет кривизну лица: иначе на внешних уголках видна щель
            tt = min(0.99, max(0.01, z / HEAD_H))
            _wf, frontf, _bf = profile_at(tt)
            local = face_curve(Vector((x, -frontf, z)), cfg)
            rr = min(1.0, ((x - ex) / (w * 0.5)) ** 2 + ((z - ez) / (h * 0.5)) ** 2)
            y = local.y + 0.0068 - 0.0040 * (1.0 - rr)
            verts.append(Vector((x, y, z)))
            uvs.append((u, 1.0 - v))
    for j in range(nz):
        for i in range(nx):
            a = j * (nx + 1) + i
            faces.append((a, a + 1, a + nx + 2, a + nx + 1))

    ob = mesh_object(f"eye{side}", verts, faces, eye_material(cfg["id"]))
    me = ob.data
    uv_layer = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        for li in poly.loop_indices:
            lv = me.loops[li].vertex_index
            uv_layer.data[li].uv = uvs[lv]
    return [ob]


def build_eye_rim(cfg, side: int):
    """Толщина века: манжета от кромки выреза внутрь — без неё в проёме видна изнанка черепа."""
    ez = EYE_T * HEAD_H
    ex = side * EYE_X
    _w, front, _b = profile_at(EYE_T)
    ring = 44
    verts = []
    faces = []
    for i in range(ring):
        a = TAU * i / ring
        for scale, dy in ((1.09, -0.0004), (0.92, 0.0022)):
            u = math.cos(a) * EYE_OPEN_A * scale
            v = math.sin(a) * EYE_OPEN_B * scale
            p = face_curve(Vector((ex + u, -front, ez + v)), cfg)
            verts.append(Vector((p.x, p.y + dy, p.z)))
    for i in range(ring):
        a = i * 2
        b = ((i + 1) % ring) * 2
        faces.append((a, b, b + 1, a + 1))
    return mesh_object(f"lidrim{side}", verts, faces, mat(f"skin_{cfg['skin']}", hex_rgb(cfg["skin"]), rough=0.55, sss=0.08))


def build_lash(cfg, side: int):
    """Верхняя ресница: лента по кромке века, толще к внешнему углу."""
    ez = EYE_T * HEAD_H
    ex = side * EYE_X
    _w, front, _b = profile_at(EYE_T)
    pts_in = []
    pts_out = []
    steps = 18
    for i in range(steps + 1):
        a = math.pi * (0.02 + 0.96 * i / steps)      # от внутреннего угла к внешнему
        u = math.cos(a) * EYE_OPEN_A * side
        v = math.sin(a) * EYE_OPEN_B
        # кромка века на поверхности головы
        base = face_curve(Vector((ex + u, -front, ez + v)), cfg)
        thick = 0.0014 + 0.0020 * (i / steps) ** 1.5
        pts_in.append(base + Vector((0, -0.0018, -0.0006)))
        pts_out.append(base + Vector((0, -0.0026, thick)))
    verts = []
    faces = []
    for i in range(len(pts_in)):
        verts.append(pts_in[i])
        verts.append(pts_out[i])
    for i in range(len(pts_in) - 1):
        a = i * 2
        faces.append((a, a + 1, a + 3, a + 2))
    return mesh_object(f"lash{side}", verts, faces, mat(f"lash_{cfg['lash']}", hex_rgb(cfg["lash"]), rough=0.5))


def build_brow(cfg, side: int):
    ez = EYE_T * HEAD_H + 0.020 * cfg["brow_h"]
    ex = side * EYE_X
    _w, front, _b = profile_at(EYE_T + 0.09)
    pts = []
    steps = 10
    for i in range(steps + 1):
        k = i / steps
        x = ex + side * (-0.026 + 0.052 * k)
        z = ez + 0.006 * math.sin(k * math.pi) - 0.004 * k
        base = face_curve(Vector((x, -front, z)), cfg)
        pts.append(base + Vector((0, -0.0022, 0)))
    verts = []
    faces = []
    for i, p in enumerate(pts):
        r = 0.0035 * (1.0 - 0.55 * abs(2 * i / steps - 1))
        verts.append(p + Vector((0, 0, r)))
        verts.append(p + Vector((0, 0, -r * 0.4)))
    for i in range(len(pts) - 1):
        a = i * 2
        faces.append((a, a + 1, a + 3, a + 2))
    return mesh_object(f"brow{side}", verts, faces, mat(f"brow_{cfg['brow']}", hex_rgb(cfg["brow"]), rough=0.5))


def build_ear(cfg, side: int):
    t = 0.44
    _w, _f, back = profile_at(t)
    x = side * 0.073
    z = t * HEAD_H
    ev, ef = uv_sphere(0.016, 16, 12, (0.34, 0.85, 1.12))
    verts = [(p.x + x, p.y + 0.010, p.z + z) for p in ev]
    return mesh_object(f"ear{side}", verts, ef, mat(f"skin_{cfg['skin']}", hex_rgb(cfg["skin"]), rough=0.55, sss=0.08))


def build_neck(cfg):
    verts = []
    faces = []
    seg = 24
    for i, (r, z) in enumerate(((0.040, 0.010), (0.043, -0.030), (0.048, -0.085))):
        for s in range(seg):
            a = TAU * s / seg
            verts.append(Vector((math.sin(a) * r, math.cos(a) * r * 1.05 + 0.004, z)))
    for i in range(2):
        for s in range(seg):
            a = i * seg + s
            b = i * seg + (s + 1) % seg
            c = (i + 1) * seg + (s + 1) % seg
            d = (i + 1) * seg + s
            faces.append((a, b, c, d))
    return mesh_object("neck", verts, faces, mat(f"skin_{cfg['skin']}", hex_rgb(cfg["skin"]), rough=0.55, sss=0.08))


# --------------------------------------------------------------------------- #
# волосы: оболочка по черепу + пряди-клинья
# --------------------------------------------------------------------------- #
def tube(points, radii, name, material, seg=8):
    """Труба переменного радиуса по полилинии — прядь с толщиной."""
    verts = []
    faces = []
    n = len(points)
    for i, p in enumerate(points):
        nxt = points[min(i + 1, n - 1)]
        prv = points[max(i - 1, 0)]
        tan = (nxt - prv)
        if tan.length < 1e-6:
            tan = Vector((0, 0, 1))
        tan.normalize()
        up = Vector((0, 1, 0)) if abs(tan.y) < 0.9 else Vector((1, 0, 0))
        side = tan.cross(up).normalized()
        up2 = side.cross(tan).normalized()
        r = radii[i]
        for s in range(seg):
            a = TAU * s / seg
            verts.append(p + side * (math.cos(a) * r) + up2 * (math.sin(a) * r * 0.55))
    for i in range(n - 1):
        for s in range(seg):
            a = i * seg + s
            b = i * seg + (s + 1) % seg
            c = (i + 1) * seg + (s + 1) % seg
            d = (i + 1) * seg + s
            faces.append((a, b, c, d))
    return mesh_object(name, verts, faces, material)


def surface_frame(t: float, angle: float):
    """Точка на голове + горизонтальная нормаль + касательная по кольцу."""
    p = face_curve(head_surface(t, angle), None) if False else face_curve(head_surface(t, angle), CFG)
    d = 0.12
    a = face_curve(head_surface(t, angle - d), CFG)
    b = face_curve(head_surface(t, angle + d), CFG)
    tan = (b - a)
    if tan.length < 1e-6:
        tan = Vector((1, 0, 0))
    tan.normalize()
    n = Vector((p.x, p.y, 0.0))
    if n.length < 1e-6:
        n = Vector((0, -1, 0))
    n.normalize()
    return p, n, tan


def hairline_t(angle: float) -> float:
    """Линия роста волос: выше всего на лбу, ниже на висках, ещё ниже на затылке."""
    front = 0.5 * (1.0 + math.cos(angle))
    return lerp(0.50, 0.815, front ** 0.8)


def clump(samples, name, material, flat=0.42, seg=12):
    """Прядь-клин: плоская в поперечнике, повторяет поверхность с зазором.

    samples = [(t, angle, out, width), ...]; out — на сколько прядь вынесена
    наружу от кожи (0 = лежит на коже), width — полуширина вдоль кольца.
    """
    verts = []
    faces = []
    n = len(samples)
    for i, (t, ang, out, w) in enumerate(samples):
        p, nrm, tan = surface_frame(t, ang)
        if i == 0:
            nxt = Vector((0, 0, 0))
        c = p + nrm * (out + w * flat)
        # slightly taper along the ring direction as well
        for k in range(seg):
            a = TAU * k / seg
            verts.append(c + tan * (math.cos(a) * w) + nrm * (math.sin(a) * w * flat))
    for i in range(n - 1):
        for k in range(seg):
            a = i * seg + k
            b = i * seg + (k + 1) % seg
            c2 = (i + 1) * seg + (k + 1) % seg
            d = (i + 1) * seg + k
            faces.append((a, b, c2, d))
    ob = mesh_object(name, verts, faces, material)
    sub = ob.modifiers.new("smooth", "SUBSURF")
    sub.levels = 1
    sub.render_levels = 1
    return ob


def build_hair(cfg):
    global CFG
    CFG = cfg
    main = mat(f"hair_{cfg['hair']}", hex_rgb(cfg["hair"]), rough=0.42)
    dark = mat(f"hairdark_{cfg['hair_dark']}", hex_rgb(cfg["hair_dark"]), rough=0.45)
    light = mat(f"hairlight_{cfg['hair_light']}", hex_rgb(cfg["hair_light"]), rough=0.40)
    parts = []

    # ── оболочка: нижний край идёт по линии роста волос, а не по горизонтали
    verts = []
    faces = []
    seg = RING_SEG
    rows = 14
    for r in range(rows + 1):
        q = r / rows
        for i in range(seg):
            ang = TAU * i / seg
            t0 = hairline_t(ang)
            t = lerp(t0, 1.0, q ** 0.92)
            p, nrm, _tan = surface_frame(t, ang)
            grow = 0.0030 + 0.0095 * (q ** 0.50)
            zlift = 0.0016 * (1.0 - q)
            verts.append(p + nrm * grow + Vector((0, 0, zlift)))
    for r in range(rows):
        for i in range(seg):
            a = r * seg + i
            b = r * seg + (i + 1) % seg
            c = (r + 1) * seg + (i + 1) % seg
            d = (r + 1) * seg + i
            faces.append((a, b, c, d))
    parts.append(mesh_object("hair_cap", verts, faces, main))

    parts.append(bangs_sheet(cfg, main))

    style = cfg["hair_style"]
    if style == "curly":
        count, tip_lo, sweep = 7, 0.600, 0.085
    elif style == "long":
        count, tip_lo, sweep = 6, 0.615, 0.070
    else:
        count, tip_lo, sweep = 6, 0.592, 0.080

    # ── чёлка: пряди-клинья от линии роста вниз, каждая со своим наклоном
    part_dir = cfg.get("part", 1)       # сторона, куда зачёсана чёлка
    for i in range(count):
        k = i / (count - 1)
        a0 = lerp(-1.02, 1.02, k)
        # кончики уезжают в сторону зачёса — как в вебтуне, а не «ровной шторкой»
        a1 = a0 + part_dir * (0.30 + 0.28 * abs(k - 0.5)) * cfg.get("sweep", 1.0)
        t0 = hairline_t(a0) + 0.020
        t1 = tip_lo + 0.105 * abs(k - 0.5) * 2.0 - 0.026 * math.sin(k * math.pi * 3.1)
        pts = []
        steps = 10
        for s in range(steps + 1):
            q = s / steps
            ang = lerp(a0, a1, q ** 1.15)
            t = lerp(t0, t1, q ** 0.88)
            out = 0.0016 + 0.0092 * math.sin(q * math.pi * 0.92) + 0.0014 * (i % 3)
            w = lerp(0.0160, 0.0015, q ** 0.62)
            pts.append((t, ang, out + w * 0.34, w))
        material = main if i % 4 else light
        parts.append(clump(pts, f"fringe{i}", material))

    # ── второй слой: короткие пряди поверх первой чёлки
    for i in range(4):
        k = i / 3
        a0 = lerp(-0.85, 0.85, k) + 0.12 * part_dir
        pts = []
        for s_ in range(7):
            q = s_ / 6
            ang = a0 + part_dir * 0.34 * q
            t = lerp(hairline_t(a0) + 0.075, tip_lo + 0.115 - 0.02 * i, q ** 0.85)
            w = lerp(0.0125, 0.0014, q ** 0.6)
            out = 0.0075 + 0.0060 * math.sin(q * math.pi)
            pts.append((t, ang, out + w * 0.30, w))
        parts.append(clump(pts, f"fringeB{i}", light if i % 2 else main))

    # ── объём: крупные волны по силуэту (в вебтуне голова шире черепа за счёт волос)
    waves = 5
    for j in range(waves):
        side = -1 if j % 2 else 1
        a0 = side * (0.85 + 0.30 * (j // 2))
        pts = []
        for s in range(9):
            q = s / 8
            ang = a0 + side * (0.40 * q) + part_dir * 0.25 * q
            t = lerp(hairline_t(a0) + 0.16, 0.80 - 0.10 * q, q ** 0.9)
            w = lerp(0.019, 0.0022, q ** 0.7)
            out = 0.009 + 0.010 * math.sin(q * math.pi * 0.9)
            pts.append((t, ang, out + w * 0.3, w))
        parts.append(clump(pts, f"wave{j}", main if j % 2 else light))

    # ── боковые пряди перед ушами (у Ноя и Мими — длинные, ниже челюсти)
    if style in ("long", "curly"):
        for side in (-1, 1):
            for j in range(2):
                a0 = side * (1.24 + 0.17 * j)
                t_end = 0.13 - 0.055 * j
                pts = []
                steps = 11
                for s in range(steps + 1):
                    q = s / steps
                    ang = a0 + side * 0.10 * q - side * 0.06 * q * q
                    t = lerp(hairline_t(a0) - 0.03, t_end, q ** 1.05)
                    w = lerp(0.0130, 0.0020, q ** 0.6)
                    pts.append((t, ang, 0.0018 + w * 0.26, w))
                parts.append(clump(pts, f"side{side}_{j}", main if j else dark))
    else:
        # короткая стрижка: короткий вихор у виска + «хвостик» на затылке
        for side in (-1, 1):
            pts = []
            for s in range(7):
                q = s / 6
                ang = side * (1.35 + 0.10 * q)
                t = lerp(hairline_t(ang) - 0.01, 0.52, q)
                w = lerp(0.0085, 0.0032, q)
                pts.append((t, ang, 0.0020 + w * 0.3, w))
            parts.append(clump(pts, f"sideburn{side}", main))

    # ── затылок: несколько крупных прядей поверх оболочки, чтобы силуэт не был «шлемом»
    for j in range(7):
        ang = math.pi * (0.55 + 0.9 * j / 6)
        pts = []
        for s in range(7):
            q = s / 6
            t = lerp(hairline_t(ang) + 0.03, 0.30 + 0.05 * math.sin(j * 2.0), q)
            w = lerp(0.0125, 0.0040, q ** 0.7)
            pts.append((t, ang + 0.05 * math.sin(q * 3 + j), 0.0012 + w * 0.26, w))
        parts.append(clump(pts, f"nape{j}", main if j % 2 else dark))

    # ── чубчик (ahoge)
    if cfg.get("ahoge"):
        pts = []
        for s in range(8):
            q = s / 7
            t = lerp(0.96, 1.10, q)
            pts.append((t, math.pi * 0.06 * q, 0.008 + 0.004 * q, lerp(0.0045, 0.0012, q)))
        parts.append(clump(pts, "ahoge", main, flat=0.5))
    return parts



def bangs_sheet(cfg, material):
    """Сплошная подложка чёлки: без неё пряди читаются рядом отдельных «зубьев».

    Нижний край неровный (несколько синусов) — так силуэт выглядит стрижкой,
    а не полосой. Толщину даёт модификатор Solidify.
    """
    seg = 48
    rows = 5
    span = 1.16
    verts = []
    faces = []
    for r in range(rows + 1):
        q = r / rows
        for i in range(seg + 1):
            ang = lerp(-span, span, i / seg)
            t_top = hairline_t(ang) + 0.030
            edge = 0.622 + 0.028 * math.sin(ang * 3.1 + 0.75) + 0.016 * math.sin(ang * 7.3 + 1.2)
            t = lerp(t_top, edge, q ** 0.82)
            p, nrm, _tan = surface_frame(t, ang)
            verts.append(p + nrm * (0.0030 + 0.0026 * math.sin(q * math.pi)))
    for r in range(rows):
        for i in range(seg):
            a = r * (seg + 1) + i
            b = a + 1
            c = (r + 1) * (seg + 1) + i + 1
            d = c - 1
            faces.append((a, b, c, d))
    ob = mesh_object("bangs_sheet", verts, faces, material)
    sol = ob.modifiers.new("solid", "SOLIDIFY")
    sol.thickness = 0.0045
    sol.offset = 0.0
    return ob



def build_mouth(cfg):
    """Линия рта + нижняя губа: без них лицо читается «без рта» на любом рендере."""
    verts = []
    faces = []
    steps = 14
    rows = []
    for i in range(steps + 1):
        k = i / steps
        x = lerp(-0.0138, 0.0138, k)
        z = (0.256 - 0.0042 * math.cos(k * math.pi)) * HEAD_H
        tt = z / HEAD_H
        _w, front, _b = profile_at(tt)
        base = face_curve(Vector((x, -front, z)), cfg)
        rows.append(base)
    # тонкая полоса (линия губ) + чуть заглублённая тень внутри
    for i, p in enumerate(rows):
        r = 0.0034 * (1.0 - 0.40 * abs(2 * i / steps - 1))
        verts.append(Vector((p.x, p.y - 0.0006, p.z + r)))
        verts.append(Vector((p.x, p.y + 0.0034, p.z - 0.0014)))
    for i in range(len(rows) - 1):
        a = i * 2
        faces.append((a, a + 1, a + 3, a + 2))
    return mesh_object("mouth", verts, faces, mat(f"lip_{cfg['lip']}", tuple(c * 0.82 for c in saturate(hex_rgb(cfg["lip"]), 0.35)), rough=0.45))



def build_nose(cfg):
    """Кончик носа: лофт даёт только мягкий бугор, отдельный шарик читается как нос."""
    t = 0.358
    _w, front, _b = profile_at(t)
    base = face_curve(Vector((0.0, -front, t * HEAD_H)), cfg)
    nv, nf = uv_sphere(1.0, 18, 12, (0.0078, 0.0062, 0.0066))
    verts = [(Vector((p.x, p.y, p.z)) + base + Vector((0, -0.0016, -0.0022))) for p in nv]
    return mesh_object("nose", verts, nf, mat(f"skin_{cfg['skin']}", hex_rgb(cfg["skin"]), rough=0.55, sss=0.08))


# --------------------------------------------------------------------------- #
# сборка и рендер
# --------------------------------------------------------------------------- #
def build_character(name: str, cfg):
    global CFG
    CFG = cfg
    clean_scene(bpy)
    verts, faces = build_skull(cfg)
    skull = mesh_object("skull", verts, faces, mat(f"skin_{cfg['skin']}", hex_rgb(cfg["skin"]), rough=0.55, sss=0.08))
    cut = cut_eye_openings(skull, cfg)
    sub = skull.modifiers.new("subsurf", "SUBSURF")
    sub.levels = 1
    sub.render_levels = 2
    build_mouth(cfg)
    for side in (-1, 1):
        build_eye(cfg, side)
        build_eye_rim(cfg, side)
        build_lash(cfg, side)
        build_brow(cfg, side)
        build_ear(cfg, side)
    build_neck(cfg)
    build_hair(cfg)
    print(f"[{name}] сетка: {len(verts)} вершин, вырезано {cut} граней под глаза")
    return cfg


def stage_lights():
    for name, energy, size, loc, rot in (
        ("key", 220, 2.2, (1.5, -2.2, 2.2), (52, 0, 34)),
        ("fill", 70, 3.0, (-2.2, -1.6, 0.8), (74, 0, -28)),
        ("rim", 150, 1.6, (-0.6, 2.6, 2.0), (120, 0, 190)),
    ):
        light = bpy.data.lights.new(name, "AREA")
        light.energy = energy
        light.size = size
        ob = bpy.data.objects.new(name, light)
        ob.location = loc
        ob.rotation_euler = tuple(math.radians(a) for a in rot)
        link(ob)


def setup_render(samples: int = 32, res: int = 640):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = res
    scene.render.resolution_y = res
    scene.view_settings.view_transform = "Standard"

    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.74, 0.78, 0.85, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
    scene.world = world

    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 85
    cam = bpy.data.objects.new("cam", cam_data)
    link(cam)
    scene.camera = cam

    target = bpy.data.objects.new("target", None)
    target.location = (0.0, 0.0, HEAD_H * 0.52)
    link(target)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    return cam


def aim(cam, yaw_deg: float, dist: float = 0.62, height: float = HEAD_H * 0.55):
    yaw = math.radians(yaw_deg)
    cam.location = (math.sin(yaw) * dist, -math.cos(yaw) * dist, height)
    bpy.context.view_layer.update()


def render_views(cam, out_dir: str, name: str, views=(0, 35, 90)):
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for v in views:
        aim(cam, v)
        path = os.path.join(out_dir, f"anime-{name}-{v:03d}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        paths.append(path)
    return paths


def export_glb(path: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    for name in ("cam", "key", "fill", "rim", "target"):
        ob = bpy.data.objects.get(name)
        if ob:
            bpy.data.objects.remove(ob, do_unlink=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_apply=True, export_yup=True)
    return path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--render", default="")
    ap.add_argument("--glb", default="")
    ap.add_argument("--samples", type=int, default=32)
    ap.add_argument("--res", type=int, default=640)
    ap.add_argument("--views", default="0,35,90")
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    names = list(CAST) if args.all else [args.char]
    for name in names:
        cfg = CAST[name]
        build_character(name, cfg)
        if args.render or args.glb:
            cam = setup_render(args.samples, args.res)
            stage_lights()
        if args.render:
            views = tuple(int(v) for v in args.views.split(","))
            for p in render_views(cam, args.render, name, views):
                print(f"[{name}] рендер -> {p}")
        if args.glb:
            out = os.path.join(args.glb, f"anime-{name}.glb")
            print(f"[{name}] glb -> {export_glb(out)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
