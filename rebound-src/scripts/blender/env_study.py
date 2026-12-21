#!/usr/bin/env python3
"""Учебная сцена: класс с окном — сборка интерьера и дневной свет.

Это вторая половина «учёбы по сценам» (первая — `scene_kit.py` про портрет).
Здесь собирается не голова на циклораме, а комната с настоящим проёмом окна,
порталом, солнцем, мебелью и камерой на уровне глаз. Всё, что делается в
скрипте, повторяет порядок из `docs/BLENDER-SCENE.md`:

  1. реальный масштаб (комната 5.6 × 4.4 × 2.9 м, стены 12 см),
  2. стены с толщиной, скруглённые рёбра (bevel) — иначе углы «режут» глаз,
  3. настоящий проём в стене + рама + стекло без тени,
  4. свет: Sky Texture в мире, Sun для пятен на полу, Area-портал в проёме,
     и только потом — лампы на потолке,
  5. камера 24 мм на высоте 1.55 м, строго горизонтальная, кадрирование сдвигом,
  6. экспозиция — в конце, свет не «выкручиваем».

Запуск (из rebound-src):

    python3 scripts/blender/env_study.py --render preview/blender/env --samples 48 --res 480
"""

from __future__ import annotations

import argparse
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402
import scene_kit as sk  # noqa: E402

bpy = boot()

# --- размеры комнаты (метры) ------------------------------------------------- #
ROOM = dict(width=5.6, depth=4.4, height=2.9, wall=0.12)
WINDOW = dict(x0=-0.95, x1=0.95, z0=1.05, z1=2.35)


# --------------------------------------------------------------------------- #
# утилиты геометрии и материалов
# --------------------------------------------------------------------------- #
def link(ob):
    bpy.context.scene.collection.objects.link(ob)
    return ob


def box(name, center, size, material, bevel=0.0, segments=2):
    """Прямоугольный бокс по центру и габаритам (с опциональным bevel)."""
    cx, cy, cz = center
    sx, sy, sz = (s * 0.5 for s in size)
    verts = [
        (cx - sx, cy - sy, cz - sz), (cx + sx, cy - sy, cz - sz),
        (cx + sx, cy + sy, cz - sz), (cx - sx, cy + sy, cz - sz),
        (cx - sx, cy - sy, cz + sz), (cx + sx, cy - sy, cz + sz),
        (cx + sx, cy + sy, cz + sz), (cx - sx, cy + sy, cz + sz),
    ]
    faces = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    me.materials.append(material)
    ob = link(bpy.data.objects.new(name, me))
    if bevel > 0:
        mod = ob.modifiers.new("bevel", "BEVEL")
        mod.width = bevel
        mod.segments = segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(40)
    return ob


def blob(name, center, radius, material, subdivisions=2):
    """Низкополигональная сфера: кроны деревьев, камни, всё округлое."""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdivisions, radius=radius,
                                          location=center)
    ob = bpy.context.active_object
    ob.name = name
    ob.data.materials.append(material)
    return ob


def pbr(name, rgb, roughness=0.6, metallic=0.0, transmission=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if transmission:
        bsdf.inputs["Transmission Weight"].default_value = transmission
    return mat


def noise_roughness(mat, scale=18.0, strength=0.30, base=0.55):
    """Шероховатость с процедурным разбросом: идеально ровных поверхностей не бывает."""
    nt = mat.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    tex = nt.nodes.new("ShaderNodeTexNoise")
    tex.inputs["Scale"].default_value = scale
    tex.inputs["Detail"].default_value = 4.0
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.color_ramp.elements[0].position = 0.35
    ramp.color_ramp.elements[0].color = (base - strength, base - strength, base - strength, 1)
    ramp.color_ramp.elements[1].position = 0.75
    ramp.color_ramp.elements[1].color = (base + strength, base + strength, base + strength, 1)
    nt.links.new(tex.outputs["Fac"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bsdf.inputs["Roughness"])


def materials():
    """Палитра комнаты. Белый — не 1.0: переотражение от чистого белого врёт."""
    m = {}
    m["plaster"] = pbr("plaster", (0.70, 0.715, 0.735), roughness=0.82)
    noise_roughness(m["plaster"], scale=9.0, strength=0.10, base=0.80)
    m["floor"] = pbr("floor", (0.24, 0.15, 0.095), roughness=0.38)
    noise_roughness(m["floor"], scale=26.0, strength=0.22, base=0.42)
    m["ceiling"] = pbr("ceiling", (0.80, 0.80, 0.78), roughness=0.9)
    m["wood"] = pbr("wood", (0.40, 0.26, 0.15), roughness=0.44)
    noise_roughness(m["wood"], scale=14.0, strength=0.16, base=0.40)
    m["metal"] = pbr("metal", (0.35, 0.36, 0.38), roughness=0.35, metallic=0.85)
    m["steel"] = pbr("steel", (0.13, 0.135, 0.14), roughness=0.45, metallic=0.6)
    m["board"] = pbr("blackboard", (0.045, 0.10, 0.075), roughness=0.85)
    m["curtain"] = pbr("curtain", (0.55, 0.58, 0.62), roughness=0.95)
    m["door"] = pbr("door", (0.42, 0.45, 0.48), roughness=0.5)
    m["locker"] = pbr("locker", (0.30, 0.36, 0.34), roughness=0.55, metallic=0.25)
    m["chalk"] = pbr("chalk", (0.90, 0.91, 0.88), roughness=0.95)
    m["paper"] = pbr("paper", (0.86, 0.85, 0.80), roughness=0.9)
    m["panel"] = pbr("panel", (0.92, 0.91, 0.88), roughness=0.8)
    bsdf = m["panel"].node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Emission Color"].default_value = (1.0, 0.93, 0.82, 1.0)
    bsdf.inputs["Emission Strength"].default_value = 1.8
    m["glass"] = pbr("glass", (0.85, 0.90, 0.95), roughness=0.05, transmission=1.0)
    return m


# --------------------------------------------------------------------------- #
# комната
# --------------------------------------------------------------------------- #
def build_room(M):
    w, d, h, t = ROOM["width"], ROOM["depth"], ROOM["height"], ROOM["wall"]
    half_w, half_d = w / 2, d / 2

    box("floor", (0, 0, -t / 2), (w + 2 * t, d + 2 * t, t), M["floor"])
    box("ceiling", (0, 0, h + t / 2), (w + 2 * t, d + 2 * t, t), M["ceiling"])
    box("wall_left", (-half_w - t / 2, 0, h / 2), (t, d, h), M["plaster"])
    box("wall_right", (half_w + t / 2, 0, h / 2), (t, d, h), M["plaster"])
    box("wall_front", (0, -half_d - t / 2, h / 2), (w, t, h), M["plaster"])

    # --- задняя стена собирается вокруг проёма: четыре куска, а не «стена + деколь»
    wy = half_d + t / 2
    x0, x1 = WINDOW["x0"], WINDOW["x1"]
    z0, z1 = WINDOW["z0"], WINDOW["z1"]
    parts = [
        ("wall_back_l", ((-half_w + x0) / 2, wy, h / 2), ((-half_w) * -1 + x0, t, h)),
        ("wall_back_r", ((half_w + x1) / 2, wy, h / 2), (half_w - x1, t, h)),
        ("wall_back_b", ((x0 + x1) / 2, wy, z0 / 2), (x1 - x0, t, z0)),
        ("wall_back_t", ((x0 + x1) / 2, wy, (h + z1) / 2), (x1 - x0, t, h - z1)),
    ]
    for name, center, size in parts:
        width = abs(size[0])
        box(name, (center[0], center[1], center[2]), (width, size[1], size[2]), M["plaster"])

    # --- окно: рама, подоконник, стекло
    frame_t = 0.06
    box("win_frame_b", ((x0 + x1) / 2, half_d + 0.03, z0 - frame_t / 2),
        (x1 - x0 + frame_t * 2, 0.08, frame_t), M["wood"], bevel=0.006)
    box("win_frame_t", ((x0 + x1) / 2, half_d + 0.03, z1 + frame_t / 2),
        (x1 - x0 + frame_t * 2, 0.08, frame_t), M["wood"], bevel=0.006)
    box("win_frame_l", (x0 - frame_t / 2, half_d + 0.03, (z0 + z1) / 2),
        (frame_t, 0.08, z1 - z0), M["wood"], bevel=0.006)
    box("win_frame_r", (x1 + frame_t / 2, half_d + 0.03, (z0 + z1) / 2),
        (frame_t, 0.08, z1 - z0), M["wood"], bevel=0.006)
    box("win_mullion", ((x0 + x1) / 2, half_d + 0.03, (z0 + z1) / 2),
        (0.055, 0.07, z1 - z0), M["wood"], bevel=0.005)
    box("window_sill", ((x0 + x1) / 2, half_d - 0.06, z0 - 0.04),
        (x1 - x0 + 0.24, 0.22, 0.055), M["wood"], bevel=0.008)

    glass = box("window_glass", ((x0 + x1) / 2, half_d + 0.02, (z0 + z1) / 2),
                (x1 - x0, 0.012, z1 - z0), M["glass"])
    # стекло не должно отбрасывать тень: иначе оно «съедает» дневной свет и шумит
    for attr in ("visible_shadow", "visible_diffuse"):
        try:
            setattr(glass, attr, False)
        except Exception:
            pass


    # --- доска на левой стене, дверь на правой
    box("board_frame", (-half_w + 0.06, 0.2, 1.62), (0.06, 2.5, 1.25), M["wood"], bevel=0.01)
    box("board", (-half_w + 0.10, 0.2, 1.62), (0.02, 2.36, 1.12), M["board"])
    for i, (dy, dz, ln) in enumerate([(0.0, 0.20, 1.30), (0.0, 0.02, 0.95), (0.0, -0.16, 1.12)]):
        box(f"chalk{i}", (-half_w + 0.115, 0.2 + dy, 1.62 + dz), (0.008, ln, 0.016), M["chalk"])
    box("door", (half_w - 0.02, -1.1, 1.02), (0.12, 0.92, 2.04), M["door"], bevel=0.01)
    box("door_handle", (half_w - 0.10, -0.72, 1.02), (0.05, 0.05, 0.16), M["metal"], bevel=0.01)

    # --- потолочные панели (практический свет позже)
    for i, y in enumerate((-1.2, 0.4, 1.9)):
        box(f"ceiling_panel{i}", (0.0, y, h - 0.02), (1.5, 0.28, 0.05), M["panel"])


def build_furniture(M):
    """Модульный набор: парта, стул, шкаф, стол учителя.

    Всё — из боксов, но с фаской, толщиной и реальными размерами: парта 1.3 × 0.62
    при высоте 0.74, сиденье на 0.45. Парты смотрят на доску (в -X), поэтому
    длинная сторона парты идёт по Y.
    """
    def desk(x, y, along="y", w=1.30, d=0.62, h=0.74):
        sx, sy = (d, w) if along == "y" else (w, d)
        parts = [box(f"desk_top_{x:.1f}_{y:.1f}", (x, y, h), (sx, sy, 0.045), M["wood"], bevel=0.008)]
        for dx in (-sx / 2 + 0.05, sx / 2 - 0.05):
            for dy in (-sy / 2 + 0.05, sy / 2 - 0.05):
                parts.append(box(f"desk_leg_{x:.1f}_{y:.1f}_{dx:.2f}_{dy:.2f}",
                                 (x + dx, y + dy, (h - 0.02) / 2), (0.035, 0.035, h - 0.02),
                                 M["steel"], bevel=0.004))
        # царга под столешницей: без неё парта «висит» на ножках
        parts.append(box(f"desk_apron_{x:.1f}_{y:.1f}", (x, y, h - 0.09),
                         (sx - 0.10, sy - 0.10, 0.10), M["steel"]))
        return parts

    def chair(x, y, face=-1.0, along="y"):
        """face = куда смотрит сидящий по X (-1 — на доску)."""
        parts = [box(f"chair_seat_{x:.1f}_{y:.1f}", (x, y, 0.45), (0.40, 0.40, 0.04), M["wood"], bevel=0.006)]
        bx = x - face * 0.19
        parts.append(box(f"chair_back_{x:.1f}_{y:.1f}", (bx, y, 0.68), (0.04, 0.38, 0.40), M["wood"], bevel=0.006))
        for dx in (-0.17, 0.17):
            for dy in (-0.17, 0.17):
                parts.append(box(f"chair_leg_{x:.1f}_{y:.1f}_{dx:.2f}_{dy:.2f}",
                                 (x + dx, y + dy, 0.22), (0.03, 0.03, 0.44), M["steel"], bevel=0.004))
        return parts

    def cabinet(x, y):
        parts = [box("cabinet_body", (x, y, 0.9), (0.42, 0.92, 1.8), M["locker"], bevel=0.012)]
        for i in range(2):
            parts.append(box(f"cabinet_door{i}", (x - 0.215, y - 0.23 + i * 0.46, 0.9),
                             (0.02, 0.44, 1.72), M["locker"], bevel=0.008))
            parts.append(box(f"cabinet_handle{i}", (x - 0.235, y - 0.06 + i * 0.46, 0.95),
                             (0.02, 0.03, 0.14), M["steel"]))
        return parts

    # --- ряд парт: 2 колонки × 3 ряда, все лицом к доске
    for cx in (0.35, 1.75):
        for cy in (-1.35, 0.05, 1.45):
            desk(cx, cy)
            chair(cx - 0.70, cy)
    # --- стол учителя у доски + книги на нём
    desk(-1.85, 0.25, w=1.60, d=0.70, h=0.76)
    box("teacher_book", (-1.85, -0.25, 0.80), (0.20, 0.28, 0.04), M["chalk"], bevel=0.004)
    # --- шкаф у правой стены
    cabinet(2.45, 1.55)


# --------------------------------------------------------------------------- #
# свет и камера
# --------------------------------------------------------------------------- #
def build_outside(M):
    """Улица за окном. Нужна не для красоты: плоский фон в проёме читается
    как «дырка в мир», а силуэты домов дают окну глубину и масштаб."""
    half_d = ROOM["depth"] / 2
    ground = pbr("street", (0.13, 0.135, 0.13), roughness=0.85)
    box("street_ground", (0.0, half_d + 16.0, -0.06), (44.0, 34.0, 0.08), ground)
    facade = pbr("facade", (0.44, 0.44, 0.45), roughness=0.75)
    facade2 = pbr("facade_near", (0.52, 0.47, 0.42), roughness=0.7)
    glass_dark = pbr("facade_glass", (0.045, 0.05, 0.06), roughness=0.15, metallic=0.4)
    # Дома ставим ДАЛЬШЕ линии солнца: при 30° любая высокая коробка ближе 15 м
    # съедает все пятна в комнате (проверяется ray_cast'ом, см. docs).
    houses = [
        # (x, y, ширина, глубина, высота, материал)
        # ярус 1 — 18–26 м: крыши чуть выше линии взгляда
        (-7.5, 18.0, 5.0, 4.0, 4.6, facade),
        (-1.5, 20.0, 6.6, 4.0, 5.2, facade2),
        (7.0, 19.0, 4.6, 4.0, 4.4, facade),
        # ярус 2 — 28–40 м: дальний город, уже ниже линии крыши
        (2.5, 30.0, 8.0, 5.0, 7.0, facade),
        (-11.0, 33.0, 7.0, 5.0, 9.0, facade2),
        (12.0, 28.0, 6.0, 4.0, 6.0, facade),
        (-4.0, 44.0, 10.0, 6.0, 11.0, facade2),
    ]
    for i, (x, y, w, d, h, mat) in enumerate(houses):
        box(f"house{i}", (x, y, h / 2), (w, d, h), mat, bevel=0.05)
        # окна: ряд тёмных плоскостей на фасаде, чтобы силуэт не был «плитой»
        cols = int(w / 1.5)
        rows = max(1, int((h - 1.2) / 2.0))
        for c in range(cols):
            for r in range(rows):
                wx = x - w / 2 + (c + 0.5) * (w / cols)
                wz = 1.2 + r * 2.0
                box(f"house{i}_win{c}_{r}", (wx, y - d / 2 - 0.02, wz),
                    (0.75, 0.04, 1.0), glass_dark)
    # дерево у тротуара: человек-масштаб
    trunk = pbr("trunk", (0.16, 0.12, 0.09), roughness=0.9)
    leaves = pbr("leaves", (0.16, 0.24, 0.10), roughness=0.95)
    # Кроны — низкополигональные сферы, а не боксы: бокс в проёме читается
    # как «зелёный куб», сфера — как дерево даже в грейбоксе.
    box("tree_trunk", (10.5, 22.0, 1.6), (0.28, 0.28, 3.2), trunk)
    blob("tree_crown", (10.5, 22.0, 4.8), 1.6, leaves)
    box("tree_trunk2", (-13.0, 27.0, 1.7), (0.28, 0.28, 3.4), trunk)
    blob("tree_crown2", (-13.0, 27.0, 5.2), 1.8, leaves)


def daylight(M, sun_energy=4.0, sun_rot=(60.0, 0.0, 145.0), sky_strength=1.0,
             ceiling_energy=8.0):
    """Дневной свет: небо + солнце + портал в проёме, и только потом лампы."""
    # --- мир: небо Nishita
    world = bpy.data.worlds.new("room_sky")
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")
    bg = nt.nodes.new("ShaderNodeBackground")
    sky = nt.nodes.new("ShaderNodeTexSky")
    try:
        sky.sky_type = "NISHITA"
        sky.sun_elevation = math.radians(30.0)
        sky.sun_rotation = math.radians(145.0)
        sky.altitude = 60.0
        sky.air_density = 1.0
        sky.dust_density = 1.0
    except Exception:
        pass
    bg.inputs["Strength"].default_value = sky_strength
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])
    nt.links.new(bg.outputs["Background"], out.inputs["Surface"])
    bpy.context.scene.world = world

    # --- солнце
    sun_data = bpy.data.lights.new("sun", "SUN")
    sun_data.energy = sun_energy
    sun_data.angle = math.radians(2.0)      # почти реальный диск: мягкие, но читаемые пятна
    sun_data.color = (1.0, 0.96, 0.90)
    sun = link(bpy.data.objects.new("sun", sun_data))
    sun.rotation_euler = tuple(math.radians(a) for a in sun_rot)

    # --- портал: подсказывает Cycles, откуда идёт свет (мощность портала игнорируется)
    half_d = ROOM["depth"] / 2
    x0, x1 = WINDOW["x0"], WINDOW["x1"]
    z0, z1 = WINDOW["z0"], WINDOW["z1"]
    portal_data = bpy.data.lights.new("window_portal", "AREA")
    portal_data.shape = "RECTANGLE"
    portal_data.size = x1 - x0
    portal_data.size_y = z1 - z0
    portal_data.cycles.is_portal = True
    portal = link(bpy.data.objects.new("window_portal", portal_data))
    portal.location = ((x0 + x1) / 2, half_d + 0.01, (z0 + z1) / 2)
    portal.rotation_euler = (math.radians(-90.0), 0.0, 0.0)   # светит внутрь комнаты

    # --- лампы на потолке: видимые панели + свет под ними
    for i, y in enumerate((-1.2, 0.4, 1.9)):
        data = bpy.data.lights.new(f"ceiling_light{i}", "AREA")
        data.shape = "RECTANGLE"
        data.size = 1.4
        data.size_y = 0.24
        data.energy = ceiling_energy
        data.color = (1.0, 0.96, 0.90)
        ob = link(bpy.data.objects.new(f"ceiling_light{i}", data))
        ob.location = (0.0, y, ROOM["height"] - 0.06)
        ob.rotation_euler = (math.pi, 0.0, 0.0)   # вниз

    return sun, portal


def setup_camera(name="cam_wide", location=(0.0, -1.95, 1.55), yaw=0.0, pitch=0.0,
                 lens=24.0, shift=(0.0, 0.0)):
    """Камера на уровне глаз, горизонтальная: вертикали не заваливаются."""
    data = bpy.data.cameras.new(name)
    data.lens = lens
    data.sensor_width = 36.0
    data.shift_x, data.shift_y = shift
    cam = link(bpy.data.objects.new(name, data))
    cam.location = location
    # ВАЖНО: pitch в градусах. Прибавлять «сырое» число к math.radians(90)
    # — классическая ловушка: 1.0 читается как радиан, и камера смотрит в потолок.
    cam.rotation_euler = (math.radians(90.0 + pitch), 0.0, math.radians(yaw))
    return cam


# --------------------------------------------------------------------------- #
# сборка и рендер
# --------------------------------------------------------------------------- #
def build_scene():
    clean_scene(bpy)
    M = materials()
    build_room(M)
    build_furniture(M)
    build_outside(M)
    daylight(M)
    return M


def render_views(out_dir, views, samples, res):
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for name, file in views:
        cam = setup_camera(**{**name})
        bpy.context.scene.camera = cam
        sk.setup_cycles(bpy, samples=samples, res=res, noise_threshold=0.02,
                        min_samples=32, bounces=8, exposure=-0.8)
        bpy.context.scene.render.resolution_x = int(res * 1.5)
        bpy.context.scene.render.resolution_y = res
        path = os.path.join(out_dir, file)
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        paths.append(path)
        print(f"рендер -> {path}")
    return paths


VIEWS = [
    (dict(name="cam_wide", location=(-2.38, -2.02, 1.55), yaw=-44.0, pitch=0.0, lens=24.0,
          shift=(0.0, -0.04)),
     "env-classroom-wide.png"),
    (dict(name="cam_window", location=(-1.95, -0.75, 1.48), yaw=-44.0, pitch=2.0, lens=30.0),
     "env-classroom-window.png"),
    (dict(name="cam_desk", location=(1.55, 1.45, 1.46), yaw=150.0, pitch=-4.0, lens=30.0),
     "env-classroom-desk.png"),
]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--render", default="")
    ap.add_argument("--samples", type=int, default=64)
    ap.add_argument("--res", type=int, default=420)
    ap.add_argument("--views", default="0,1,2", help="индексы ракурсов из VIEWS")
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    build_scene()
    print(f"сцена: {len(bpy.context.scene.objects)} объектов")

    if args.render:
        idx = [int(i) for i in args.views.split(",")]
        chosen = [VIEWS[i] for i in idx if 0 <= i < len(VIEWS)]
        render_views(args.render, chosen, args.samples, args.res)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
