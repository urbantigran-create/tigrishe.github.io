#!/usr/bin/env python3
"""Голова, вылепленная кистями: quad-сфера → скульпт → глаза, веки, брови, уши.

Почему отдельный скрипт от `anime_head.py`. Тот собирал голову **лофтом**: набор
горизонтальных сечений, у которого всё лицо — сумма гауссиан. Лофт хорошо держит
силуэт, но не умеет главного: локальных объёмов (слезник, крыло носа, валик
верхнего века, угол челюсти). Здесь база — quad-сфера, и дальше по ней идут
**кисти** из `sculpt_kit.py`: grab, inflate, pinch, crease, flatten, smooth.

Порядок лепки повторяет то, как лепят руками (и как советуют школы скульптинга):

  1. большая форма: черепная коробка, сужение к челюсти, плоскость лица;
  2. средние формы: скулы, надбровные дуги, затылок, висок, угол челюсти;
  3. впадины: глазницы, носогубные, висок, под скулой;
  4. малые формы: нос (спинка → кончик → крылья → ноздри), губы, подбородок;
  5. разглаживание и только потом — вырезание века и посадка глаза.

Глаз при этом не «наклейка на шаре»: в лице прорезается миндалевидное отверстие,
из кромки выреза строится манжета внутрь (иначе в проёме видна изнанка), а сам
глаз — плоская карта из `make_eye_textures.py`, выгнутая по поверхности лица.

Запуск (из rebound-src):

    python3 scripts/blender/head_sculpt.py --char mimi --render preview/blender/sculpt
    python3 scripts/blender/head_sculpt.py --all --render preview/blender/sculpt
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
# bmesh и mathutils появляются только после старта bpy — импорт строго здесь
from sculpt_kit import Sculpt, quad_sphere, to_object, apply_modifiers  # noqa: E402
import bmesh  # noqa: E402
from mathutils import Vector  # noqa: E402
from mathutils.bvhtree import BVHTree  # noqa: E402

TAU = math.tau
H = 0.225                  # высота головы, м (аниме: ~6.7 голов в росте)
EYE_TEX_DIR = "preview/blender/eyes"


# --------------------------------------------------------------------------- #
# параметры каста: то, что делает персонажа собой
# --------------------------------------------------------------------------- #
# Все линейные размеры — в метрах, углы — в градусах. Значения сняты с артов:
# у Кая челюсть шире и лицо длиннее, у Мими подбородок тоньше и глаза крупнее и
# «вздёрнуты» к виску, у Ноа лицо мягкое, овальное, глаза чуть опущены.
CAST = {
    "kai": dict(
        id="kai",
        # реф: бледная тёплая кожа, пепельно-розовый блонд, серо-сиреневые глаза
        skin="#f0d3c0", skin_deep="#cfa189",
        eye="#7d8798", iris_dark="#39404e", lash="#463a42", brow="#bda9aa",
        hair="#d6c9d6", hair_dark="#a899ac", hair_light="#efe7ef",
        lip="#c08878", blush="#d98f7e",
        # форма
        width=1.00, depth=1.00, height=1.02, jaw=1.00, chin_w=0.98, chin_fwd=1.00,
        cheek=0.92, cheek_z=1.00, temple=1.00, cranium=1.00,
        eye_a=1.02, eye_b=0.94, eye_tilt=4.0, eye_gap=1.04, eye_z=1.00,
        brow_z=1.00, brow_thick=1.10, brow_angle=-4.0,
        nose_len=1.06, nose_w=1.04, lip_w=1.06, lip_full=0.94, mouth_z=1.00,
        neck=1.02, ear=1.00,
        # волосы: объём шапки, линия роста, длина прядей сзади (в долях H)
        hair_volume=1.00, hair_flare=0.006, hairline=0.60, hair_back=0.10, hair_side=0.34,
        bangs=0.34, bangs_sweep=0.55, hair_spikes=0.0,
    ),
    "mimi": dict(
        id="mimi",
        skin="#f6d8c2", skin_deep="#d9a894",
        eye="#e05f8c", iris_dark="#8d2b50", lash="#6b3450", brow="#c99aae",
        hair="#f5b6cf", hair_dark="#dd8bad", hair_light="#ffdcea",
        lip="#cf7188", blush="#e08e9c",
        width=0.96, depth=0.98, height=1.00, jaw=0.84, chin_w=0.62, chin_fwd=0.92,
        cheek=1.14, cheek_z=0.98, temple=0.96, cranium=1.02,
        eye_a=1.12, eye_b=1.10, eye_tilt=7.0, eye_gap=1.00, eye_z=0.99,
        brow_z=1.01, brow_thick=0.80, brow_angle=6.0,
        nose_len=0.90, nose_w=0.84, lip_w=0.90, lip_full=1.06, mouth_z=0.99,
        neck=0.90, ear=0.94,
        hair_volume=1.00, hair_flare=0.008, hairline=0.58, hair_back=0.02, hair_side=0.16,
        bangs=0.30, bangs_sweep=-0.35, hair_spikes=0.0, bow=True,
        bow_color="#e8336f",
    ),
    "noah": dict(
        id="noah",
        # по канону: белые/серебристые волосы, светлая кожа, красная заколка-гибискус.
        # Тёмнокожий парень с повязкой на артах — это Чипс, его в этой тройке нет.
        skin="#f0ded4", skin_deep="#cfada0",
        eye="#8f86d8", iris_dark="#453d8a", lash="#584f6c", brow="#cdc9dc",
        hair="#f2f3f7", hair_dark="#ccd0df", hair_light="#ffffff",
        lip="#d69a97", blush="#dda3ab",
        width=0.97, depth=0.99, height=1.00, jaw=0.90, chin_w=0.88, chin_fwd=0.96,
        cheek=1.08, cheek_z=1.02, temple=0.98, cranium=1.02,
        eye_a=1.06, eye_b=1.10, eye_tilt=-3.0, eye_gap=1.06, eye_z=1.00,
        brow_z=1.02, brow_thick=0.90, brow_angle=0.0,
        nose_len=0.94, nose_w=0.90, lip_w=0.94, lip_full=1.00, mouth_z=1.00,
        neck=0.96, ear=1.00,
        hair_volume=1.10, hair_flare=0.014, hairline=0.58, hair_back=-0.02, hair_side=0.22,
        bangs=0.32, bangs_sweep=0.15, hair_spikes=0.0,
        hair_long=0.34, flower=True, flower_color="#d8363f",
    ),
}

CFG = CAST["kai"]


# --------------------------------------------------------------------------- #
# мелочи
# --------------------------------------------------------------------------- #
def hex_rgb(value: str):
    value = value.lstrip("#")
    srgb = [int(value[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb)


def sstep(a, b, x):
    if a == b:
        return 0.0 if x < a else 1.0
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3.0 - 2.0 * t)


def mat(name, rgb, rough=0.55, sss=0.0, sss_radius=(0.02, 0.011, 0.008)):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    if sss:
        for key in ("Subsurface Weight", "Subsurface"):
            if key in bsdf.inputs:
                bsdf.inputs[key].default_value = sss
                break
        if "Subsurface Radius" in bsdf.inputs:
            bsdf.inputs["Subsurface Radius"].default_value = sss_radius
    return m


def skin_mat(cfg):
    return mat(f"skin_{cfg['id']}", hex_rgb(cfg["skin"]), rough=0.58, sss=0.12)


def mesh_object(name, verts, faces, material=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(v) for v in verts], [], faces)
    me.validate()
    if smooth:
        for poly in me.polygons:
            poly.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    if material:
        me.materials.append(material)
    bpy.context.scene.collection.objects.link(ob)
    return ob


# --------------------------------------------------------------------------- #
# лепка головы
# --------------------------------------------------------------------------- #
def landmark(cfg, key, default=0.0):
    return cfg.get(key, default)


# Профиль головы: (t от подбородка к темени, полуширина, глубина вперёд, глубина назад).
# Это болванка, «block-out»: скульптор тоже не начинает с идеального шара, а
# сначала ставит черепную коробку и челюсть — иначе кисти будут бороться с формой.
PROFILE = [
    (0.00, 0.034, 0.036, 0.030),   # подбородок — мягкий клин, не точка
    (0.03, 0.044, 0.044, 0.036),
    (0.07, 0.054, 0.049, 0.046),
    (0.12, 0.060, 0.053, 0.053),   # угол челюсти
    (0.17, 0.062, 0.054, 0.058),
    (0.24, 0.067, 0.056, 0.065),
    (0.32, 0.071, 0.058, 0.072),   # основание носа
    (0.40, 0.0755, 0.059, 0.078),  # скула — самое широкое место
    (0.48, 0.0770, 0.059, 0.083),  # линия глаз
    (0.56, 0.0768, 0.058, 0.087),  # бровь
    (0.64, 0.0758, 0.056, 0.090),  # висок (уже скулы)
    (0.72, 0.0742, 0.052, 0.091),
    (0.80, 0.0712, 0.046, 0.089),
    (0.88, 0.0648, 0.038, 0.082),
    (0.94, 0.0540, 0.029, 0.068),
    (1.00, 0.0255, 0.015, 0.042),
]


HEAD_W = 0.076          # базовая полуширина черепа, м
W_SCALE = 1.14          # аниме-голова шире человеческой: h/w ≈ 1.38, а не 1.55


def head_width(cfg) -> float:
    """Полуширина головы персонажа — один источник правды для всех частей."""
    return HEAD_W * cfg["width"] * W_SCALE


def profile_at(t: float):
    t = max(0.0, min(1.0, t))
    for i in range(len(PROFILE) - 1):
        t0, w0, f0, b0 = PROFILE[i]
        t1, w1, f1, b1 = PROFILE[i + 1]
        if t0 <= t <= t1:
            k = 0.0 if t1 == t0 else (t - t0) / (t1 - t0)
            return (w0 + (w1 - w0) * k, f0 + (f1 - f0) * k, b0 + (b1 - b0) * k)
    w, f, b = PROFILE[-1][1:]
    return w, f, b


def build_head_mesh(cfg) -> Sculpt:
    """Болванка по профилю (quads, без полюсов), затем лепка кистями."""
    bm = quad_sphere(24)
    w_scale = cfg["width"] * W_SCALE
    hh = H * cfg["height"]

    # --- 0. болванка: каждый вертекс quad-сферы пересаживаем на профиль ------
    for v in bm.verts:
        t = max(0.0, min(1.0, (v.co.z + 1.0) * 0.5))
        ang = math.atan2(v.co.x, -v.co.y)          # 0 — вперёд, ±π — затылок
        w, f, b = profile_at(t)
        # сужение челюсти задаётся персонажем, а не только кистями
        if t < 0.24:
            k = 1.0 - sstep(0.0, 0.24, t)          # 1 у подбородка, 0 на скуле
            w *= 1.0 - (1.0 - cfg["jaw"]) * 0.55 * k * k
        c = math.cos(ang)
        x = w * w_scale * math.sin(ang)
        y = -f * cfg["depth"] * c if c > 0 else b * cfg["depth"] * (-c)
        v.co = Vector((x, y, t * hh))
    bm.normal_update()
    s = Sculpt(bm, mirror_x=True)

    # базовые высоты-ориентиры: всё остальное считается от них
    jaw_z = hh * 0.20
    eye_z = hh * 0.435 * cfg["eye_z"]
    w_head = head_width(cfg)

    # --- 1. череп: затылок назад, темя чуть назад, лоб вперёд -----------------
    s.inflate(center=(0.0, 0.070, hh * 0.62), radius=hh * 0.36, amount=0.0085 * cfg["cranium"])
    s.inflate(center=(0.0, -0.030, hh * 0.70), radius=hh * 0.26, amount=0.0035)
    # виски: сужение над скулой (без него лицо читается «доской»)
    s.inflate(center=(w_head * 1.02, -0.030, hh * 0.62), radius=w_head * 0.42,
              amount=-0.0035 * (2.0 - cfg["temple"]))

    # --- 2. челюсть: угол («полка») и мягкое сужение к подбородку ------------
    s.inflate(center=(w_head * 0.78 * cfg["jaw"], 0.012, jaw_z), radius=w_head * 0.34,
              amount=0.0050)
    s.scale(center=(0.0, 0.0, hh * 0.06), radius=hh * 0.30,
            factors=(cfg["jaw"] * 0.96, 1.0, 1.0), kind="smooth")
    s.pinch(center=(0.0, -0.050, hh * 0.05), radius=w_head * 0.60,
            factor=0.30 * (1.0 - cfg["chin_w"]))

    # линия челюсти: цепочка crease от угла к подбородку — край челюсти
    # читается в профиль, хотя это всего лишь мягкая складка
    for k in (0.0, 0.25, 0.5, 0.75, 1.0):
        jx = w_head * (0.80 - 0.62 * k) * cfg["jaw"]
        jz = hh * (0.145 - 0.075 * k)
        jy = -0.020 + 0.030 * k
        s.crease(center=(jx, jy, jz), radius=w_head * 0.16, depth=0.0016, sharpness=1.8)

    # --- 3. плоскость лица ---------------------------------------------------
    s.flatten(center=(0.0, 0.0, hh * 0.50), radius=w_head * 1.15, normal=(0, -1, 0),
              amount=0.40, offset=0.056)

    # --- 4. скулы, впадины ---------------------------------------------------
    s.inflate(center=(w_head * 0.86, -0.030, hh * 0.395), radius=w_head * 0.38,
              amount=0.0044 * cfg["cheek"])
    s.inflate(center=(w_head * 0.52, -0.050, hh * 0.30), radius=w_head * 0.30,
              amount=0.0018 * cfg["cheek"])          # щека под глазом
    s.flatten(center=(w_head * 0.98, -0.022, hh * 0.395), radius=w_head * 0.32,
              normal=(0.80, -0.60, 0.06), amount=0.30)
    s.inflate(center=(w_head * 0.74, -0.006, hh * 0.30), radius=w_head * 0.30,
              amount=-0.0035 * max(0.0, 1.30 - cfg["cheek"]))   # под скулой
    s.inflate(center=(w_head * 0.42, -0.052, hh * 0.565), radius=w_head * 0.26,
              amount=0.0032)                                   # надбровье

    # --- 5. глазницы ---------------------------------------------------------
    eye_x = w_head * 0.50 * cfg["eye_gap"]
    s.inflate(center=(eye_x, -0.052, eye_z), radius=w_head * 0.44, amount=-0.0060)
    s.flatten(center=(eye_x, -0.058, eye_z), radius=w_head * 0.38,
              normal=(0, -1, 0), amount=0.22, offset=0.054)
    # валик верхнего века: без него глаз «приклеен» к лицу
    s.inflate(center=(eye_x, -0.056, eye_z + hh * 0.055), radius=w_head * 0.30,
              amount=0.0026)

    # --- 6. нос --------------------------------------------------------------
    nose_tip_z = hh * 0.272
    s.grab(center=(0.0, -0.058, hh * 0.42), radius=w_head * 0.20,
           delta=(0, -0.0060 * cfg["nose_len"], 0))
    s.grab(center=(0.0, -0.058, nose_tip_z + hh * 0.020), radius=w_head * 0.15,
           delta=(0, -0.0090 * cfg["nose_len"], 0))
    s.grab(center=(0.0, -0.062, nose_tip_z), radius=w_head * 0.12,
           delta=(0, -0.0125 * cfg["nose_len"], -0.0012))
    # скаты носа: узкие впадины по бокам спинки — нос читается в фас
    s.crease(center=(w_head * 0.075, -0.060, nose_tip_z + hh * 0.020),
             radius=w_head * 0.075, depth=0.0022, sharpness=1.8)
    s.inflate(center=(0.0, -0.062, nose_tip_z), radius=w_head * 0.09, amount=0.0024)
    s.inflate(center=(w_head * 0.15 * cfg["nose_w"], -0.056, nose_tip_z - hh * 0.010),
              radius=w_head * 0.12, amount=0.0026 * cfg["nose_w"])
    s.crease(center=(w_head * 0.12 * cfg["nose_w"], -0.055, nose_tip_z - hh * 0.018),
             radius=w_head * 0.09, depth=0.0018, sharpness=1.6)
    s.inflate(center=(0.0, -0.058, hh * 0.50), radius=w_head * 0.16, amount=-0.0018)

    # --- 7. губы и подбородок ------------------------------------------------
    mouth_z = hh * 0.172 * cfg["mouth_z"]
    lip_w = w_head * 0.36 * cfg["lip_w"]
    s.inflate(center=(0.0, -0.056, mouth_z + hh * 0.018), radius=w_head * 0.24, amount=0.0022)
    s.inflate(center=(0.0, -0.056, mouth_z - hh * 0.016), radius=w_head * 0.22,
              amount=0.0028 * cfg["lip_full"])
    s.crease(center=(0.0, -0.058, mouth_z), radius=lip_w * 0.90, depth=0.0032, sharpness=1.4)
    s.crease(center=(lip_w * 0.52, -0.054, mouth_z + hh * 0.003), radius=w_head * 0.07,
             depth=0.0014, sharpness=1.4)
    s.crease(center=(0.0, -0.056, mouth_z + hh * 0.036), radius=w_head * 0.06,
             depth=0.0010, sharpness=2.2)
    s.crease(center=(0.0, -0.054, mouth_z - hh * 0.042), radius=w_head * 0.14,
             depth=0.0012, sharpness=2.0)
    s.grab(center=(0.0, -0.048, hh * 0.048), radius=w_head * 0.38,
           delta=(0, -0.0045 * cfg["chin_fwd"], 0))
    s.inflate(center=(0.0, -0.052, hh * 0.048), radius=w_head * 0.20, amount=0.0018)

    # --- 8. разглаживание: убираем следы кистей ------------------------------
    s.smooth(center=(0.0, -0.060, mouth_z), radius=w_head * 0.50, iterations=1, amount=0.20)
    s.smooth(center=(0.0, -0.062, nose_tip_z), radius=w_head * 0.32, iterations=1, amount=0.14)
    s.smooth(center=(0.0, 0.0, hh * 0.5), radius=w_head * 2.6, iterations=1, amount=0.08)

    bm.normal_update()
    return s


# --------------------------------------------------------------------------- #
# поверхность: BVH для посадки века, ресниц и бровей на скульпт
# --------------------------------------------------------------------------- #
class Surface:
    """Проекция на готовую голову: луч по −Y даёт точку лица в любом (x, z).

    Строится по **итоговой** сетке (после Subdivision): иначе веко и глаз
    окажутся на пару миллиметров внутри поверхности и утонут в лице.
    """

    def __init__(self, mesh):
        verts = [v.co.copy() for v in mesh.vertices]
        polys = [tuple(p.vertices) for p in mesh.polygons]
        self.bvh = BVHTree.FromPolygons(verts, polys, all_triangles=False)

    def face_y(self, x, z, default=-0.07):
        hit = self.bvh.ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)))
        if hit[0] is None:
            return default
        return hit[0].y

    def point(self, x, z, offset=0.0):
        return Vector((x, self.face_y(x, z) - offset, z))


# --------------------------------------------------------------------------- #
# глаз: разрез, манжета, веко, ресница, бровь
# --------------------------------------------------------------------------- #
def eye_metrics(cfg, surf):
    """Размеры и посадка глаза. Точка отсчёта — сама поверхность лица."""
    w = head_width(cfg)
    hh = H * cfg["height"]
    ex = w * 0.50 * cfg["eye_gap"]
    ez = hh * 0.445 * cfg["eye_z"]
    a = 0.0260 * cfg["eye_a"]            # полуширина разреза
    b = 0.0158 * cfg["eye_b"]            # полувысота: разрез ~15 % высоты головы
    tilt = math.radians(cfg["eye_tilt"])
    return dict(x=ex, z=ez, a=a, b=b, tilt=tilt)


def eye_mask(u, v, tilt, side):
    """Миндаль в плоскости лица: u,v — метры от центра глаза.

    Верхняя дуга поднята, нижняя опущена, внешний угол срезан сильнее
    внутреннего — это и есть «аниме-разрез», а не овал.
    """
    ct, st = math.cos(tilt), math.sin(tilt)
    ur = u * ct + v * st
    vr = -u * st * side + v * ct
    return ur, vr


def cut_eye_opening(ob, cfg, surf, side):
    """Прорезать веко по миндалю.

    Сетка под Subdivision уже плотная (2–3 мм на грань), поэтому режем сразу:
    край века получается гладким, без «лестницы».
    """
    me = ob.data
    bm = bmesh.new()
    bm.from_mesh(me)
    m = eye_metrics(cfg, surf)
    ex, ez, a, b = m["x"] * side, m["z"], m["a"], m["b"]

    doomed = []
    for f in bm.faces:
        c = f.calc_center_median()
        if c.y > -0.020:            # только передняя часть головы
            continue
        ur, vr = eye_mask(c.x - ex, c.z - ez, m["tilt"], side)
        nu, nv = ur / a, vr / b
        if nv > 0:
            nv *= 1.08              # верхнее веко выше
        else:
            nv *= 1.12              # нижнее ниже
        if nu * nu + nv * nv < 1.0:
            doomed.append(f)
    if doomed:
        bmesh.ops.delete(bm, geom=doomed, context="FACES")

    # Кромка после резки по граням — «пила» в 2–3 мм на этой плотности.
    # Приводим каждую граничную вершину на идеальный миндаль: край века
    # становится гладким, а не собранным из ступенек.
    for e in [e for e in bm.edges if len(e.link_faces) == 1]:
        for v in e.verts:
            ur, vr = eye_mask(v.co.x - ex, v.co.z - ez, m["tilt"], side)
            nu, nv = ur / a, vr / b
            n = math.hypot(nu, nv)
            if n < 1e-6:
                continue
            # верхняя дуга чуть шире, нижняя уже — миндаль, а не овал
            scale = 1.0 + 0.06 * (1.0 if nv > 0 else -1.0)
            nu, nv = nu / n * scale, nv / n * scale
            # обратно в мировые (x, z)
            ct, st = math.cos(m["tilt"]), math.sin(m["tilt"])
            u2 = nu * a * ct - nv * b * st * side
            u3 = nu * a * st * side + nv * b * ct
            nx = ex + u2
            nz = ez + u3
            v.co.x = nx
            v.co.z = nz
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    me.update()
    return len(doomed)


def eye_patch(cfg, surf, side):
    """Глаз — вогнутая «чаша» внутри века, а не шар и не наклейка.

    Край чаши садится ровно на поверхность лица (перекрывает кромку выреза, так
    что щели не видно), а центр утоплен на 4–5 мм. Текстура натянута по
    альмонду: радужка занимает ровно глаз, а не четверть его.
    """
    m = eye_metrics(cfg, surf)
    ex, ez, a, b = m["x"] * side, m["z"], m["a"], m["b"]
    y_edge = surf.face_y(ex, ez)
    rings, seg = 10, 48
    verts, uvs, faces = [], [], []
    for i in range(rings + 1):
        r = i / rings
        for j in range(seg):
            ang = TAU * j / seg
            u = math.cos(ang) * r * a * 0.99
            v = math.sin(ang) * r * b * 1.02
            x = ex + u * math.cos(m["tilt"]) - v * math.sin(m["tilt"]) * side
            z = ez + u * math.sin(m["tilt"]) * side + v * math.cos(m["tilt"])
            # край — на коже, центр — в глубине глазницы
            y_face = surf.face_y(x, z, default=y_edge)
            # +y — внутрь головы: край прячется ПОД кожу, а центр утоплен
            y = y_face + 0.0018 + 0.0030 * (1.0 - r) ** 1.4
            verts.append(Vector((x, y, z)))
            # UV: альмонд карты занимает 0.425 × 0.350 от квадрата
            uvs.append((0.5 + math.cos(ang) * r * 0.425,
                        0.5 + math.sin(ang) * r * 0.350))
    for i in range(rings):
        for j in range(seg):
            a0 = i * seg + j
            b0 = i * seg + (j + 1) % seg
            a1 = (i + 1) * seg + j
            b1 = (i + 1) * seg + (j + 1) % seg
            faces.append((a0, b0, b1, a1))

    path = os.path.join(EYE_TEX_DIR, f"eye-{cfg['id']}.png")
    material = bpy.data.materials.new(f"eye_{cfg['id']}")
    material.use_nodes = True
    nt = material.node_tree
    bsdf = nt.nodes["Principled BSDF"]
    bsdf.inputs["Roughness"].default_value = 0.28
    if os.path.exists(path):
        image = bpy.data.images.load(path, check_existing=True)
        tex = nt.nodes.new("ShaderNodeTexImage")
        tex.image = image
        tex.extension = "CLIP"
        tex.interpolation = "Cubic"
        nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
        if "Alpha" in bsdf.inputs:
            nt.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
        material.blend_method = "BLEND" if hasattr(material, "blend_method") else None
    else:
        bsdf.inputs["Base Color"].default_value = (*hex_rgb(cfg["eye"]), 1.0)

    ob = mesh_object(f"eye{side}", verts, faces, material)
    me = ob.data
    uv_layer = me.uv_layers.new(name="UVMap")
    for poly in me.polygons:
        for li in poly.loop_indices:
            uv_layer.data[li].uv = uvs[me.loops[li].vertex_index]
    return ob


def lash_strip(cfg, surf, side):
    """Верхняя ресница-подводка: линия по кромке века с крылом к виску.

    В аниме именно эта линия, а не геометрия глаза, делает взгляд: она толще
    к внешнему углу и выходит за разрез «стрелкой».
    """
    m = eye_metrics(cfg, surf)
    ex, ez, a, b = m["x"] * side, m["z"], m["a"], m["b"]
    ink = mat(f"lash_{cfg['id']}", hex_rgb(cfg["lash"]), rough=0.42)
    steps = 30
    verts, faces = [], []
    ct, st = math.cos(m["tilt"]), math.sin(m["tilt"])
    for i in range(steps + 1):
        k = i / steps
        phi = math.pi * (0.98 - 0.96 * k)          # внутренний угол → внешний
        u = math.cos(phi) * a * 1.02
        v = math.sin(phi) * b * 1.10
        # крыло: за внешним углом линия вытягивается и приподнимается
        wing = max(0.0, (k - 0.86) / 0.14) ** 1.4
        u += wing * a * 0.30 * side
        v += wing * b * 0.22
        x = ex + u * ct - v * st * side
        z = ez + u * st * side + v * ct
        p = surf.point(x, z, offset=0.0016)
        thick = 0.0018 + 0.0044 * (k ** 1.2) + wing * 0.0016
        verts.append(p + Vector((0, -0.0004, thick)))
        verts.append(p + Vector((0, -0.0009, -0.0014)))
    for i in range(steps):
        k = i * 2
        faces.append((k, k + 1, k + 3, k + 2))
    return mesh_object(f"lash{side}", verts, faces, ink)


def brow_strip(cfg, surf, side):
    """Бровь: короткая густая дуга; у Мими тоньше, у Кая толще и прямее."""
    m = eye_metrics(cfg, surf)
    ex, ez = m["x"] * side, m["z"]
    z0 = ez + m["b"] * 1.55 * cfg["brow_z"]
    thick0 = 0.0028 * cfg["brow_thick"]
    ang = math.radians(cfg["brow_angle"])
    material = mat(f"brow_{cfg['id']}", hex_rgb(cfg["brow"]), rough=0.5)
    steps = 14
    verts, faces = [], []
    for i in range(steps + 1):
        k = i / steps
        x = ex + side * (-0.022 + 0.044 * k)
        z = z0 + math.sin(k * math.pi) * 0.0035 - math.tan(ang) * (k - 0.45) * 0.044
        p = surf.point(x, z, offset=0.0026)
        r = thick0 * (1.0 - 0.62 * abs(2 * k - 1))
        verts.append(p + Vector((0, 0, r)))
        verts.append(p + Vector((0, 0, -r * 0.35)))
    for i in range(steps):
        k = i * 2
        faces.append((k, k + 1, k + 3, k + 2))
    return mesh_object(f"brow{side}", verts, faces, material)


# --------------------------------------------------------------------------- #
# шея и уши
# --------------------------------------------------------------------------- #
def build_neck(cfg):
    seg = 28
    verts, faces = [], []
    rings = ((0.040, 0.030), (0.043, -0.020), (0.050, -0.090))
    for r, z in rings:
        r *= cfg["neck"]
        for i in range(seg):
            a = TAU * i / seg
            verts.append(Vector((math.sin(a) * r, math.cos(a) * r * 1.06 + 0.006, z)))
    for j in range(len(rings) - 1):
        for i in range(seg):
            a = j * seg + i
            b = j * seg + (i + 1) % seg
            faces.append((a, b, b + seg, a + seg))
    return mesh_object("neck", verts, faces, skin_mat(cfg))


def build_ear(cfg, side, surf):
    """Ухо: сплющенная сфера с вырезом-«раковиной», посаженная на поверхность."""
    hh = H * cfg["height"]
    ez = hh * 0.415
    x = 0.0755 * cfg["width"] * 1.02 * side
    z = ez
    y = surf.face_y(x * 0.35, z) * 0.30 + 0.012
    verts, faces = [], []
    ru, rv, rw = 0.0125 * cfg["ear"], 0.0195 * cfg["ear"], 0.0080 * cfg["ear"]
    nu, nv = 18, 14
    for j in range(nv + 1):
        phi = math.pi * j / nv
        for i in range(nu):
            th = TAU * i / nu
            vx = math.sin(phi) * math.cos(th)
            vy = math.sin(phi) * math.sin(th)
            vz = math.cos(phi)
            verts.append(Vector((x + vx * rw * side, y + vy * rv, z + vz * ru)))
    for j in range(nv):
        for i in range(nu):
            a = j * nu + i
            b = j * nu + (i + 1) % nu
            faces.append((a, b, b + nu, a + nu))
    return mesh_object(f"ear{side}", verts, faces, skin_mat(cfg))





def mouth_line(cfg, surf):
    """Линия рта: тонкая лента по коже + приподнятые уголки.

    В аниме рот — это линия и объём вокруг неё, а не рельеф губ: полностью
    вылепленный рот в фас выглядит «реалистичной дыркой» и ломает стиль.
    """
    hh = H * cfg["height"]
    w_head = head_width(cfg)
    mouth_z = hh * 0.172 * cfg["mouth_z"]
    lip_w = w_head * 0.36 * cfg["lip_w"]
    material = mat(f"lip_line_{cfg['id']}", hex_rgb(cfg["lip"]), rough=0.35)
    steps = 16
    verts, faces = [], []
    for i in range(steps + 1):
        k = i / steps
        x = (k - 0.5) * 2.0 * lip_w
        # уголки чуть вверх, середина — маленькая дуга вниз
        z = mouth_z + 0.0018 * (k - 0.5) ** 2 * 4.0 - 0.0008 * math.sin(math.pi * k)
        p = surf.point(x, z, offset=0.0009)
        r = 0.0011 * (1.0 - 0.45 * abs(2 * k - 1))
        verts.append(p + Vector((0, 0, r)))
        verts.append(p + Vector((0, 0, -r)))
    for i in range(steps):
        a = i * 2
        faces.append((a, a + 1, a + 3, a + 2))
    return mesh_object("mouth_line", verts, faces, material)


# --------------------------------------------------------------------------- #
# волосы: шапка по черепу + пряди-ленты
# --------------------------------------------------------------------------- #
def hair_material(cfg, tip=False):
    name = f"hair_tip_{cfg['id']}" if tip else f"hair_{cfg['id']}"
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    color = hex_rgb(cfg["hair_light"] if tip else cfg["hair"])
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.52 if tip else 0.62
    if "Sheen Weight" in bsdf.inputs:
        bsdf.inputs["Sheen Weight"].default_value = 0.35
    return m


def hairline_at(angle: float, cfg) -> float:
    """Высота линии роста волос: спереди выше (лоб), сзади ниже (затылок)."""
    a = abs(math.degrees(angle))
    base = cfg["hairline"]
    if a < 45.0:
        return base + 0.06
    if a < 110.0:
        k = (a - 45.0) / 65.0
        return base + 0.06 - 0.10 * k
    k = min(1.0, (a - 110.0) / 70.0)
    return base - 0.04 - 0.10 * k


def axis_radius(surf, cfg, angle: float, z: float):
    """Расстояние от оси головы до кожи по азимуту и высоте.

    Ниже подбородка кожи уже нет (там шея), поэтому для длинных причёсок
    берём радиус шеи — иначе пряди «схлопываются» в точку.
    """
    hh = H * cfg["height"]
    if z < hh * 0.10:
        return 0.052 + (hh * 0.10 - z) * 0.20
    s_, c_ = math.sin(angle), -math.cos(angle)
    hit = surf.bvh.ray_cast(Vector((s_ * 0.40, c_ * 0.40, z)), Vector((-s_, -c_, 0.0)), 1.0)
    if hit[0] is not None:
        return math.hypot(hit[0].x, hit[0].y)
    w, f, b = profile_at(max(0.0, min(1.0, z / hh)))
    c = math.cos(angle)
    rad = (f if c > 0 else b) * cfg["depth"]
    return math.hypot(w * cfg["width"] * W_SCALE * math.sin(angle), rad * c)


def hair_bottom(cfg, angle: float) -> float:
    """Нижняя граница причёски по азимуту (0 — лицо, π — затылок), в долях H."""
    a = abs(math.degrees(angle))
    front = cfg["hairline"] + 0.06
    side, back = cfg["hair_side"], cfg["hair_back"]
    if a < 55.0:
        return front
    if a < 120.0:
        k = sstep(55.0, 120.0, a)
        return front + (side - front) * k
    k = sstep(120.0, 180.0, a)
    return side + (back - side) * k


def hair_mass(cfg, head, surf):
    """Большая форма волос: тонкая оболочка по черепу + свой силуэт по краю.

    Пробовали делать «толстую массу» (радиус от оси + 1–2 см): в 3/4 такая
    масса нависает над лицом и закрывает глаз. Работает наоборот — оболочка
    миллиметров 5–8 по нормалям, а силуэт (длину, объём на концах) дают
    крупные пряди поверх неё. Это и есть «большие формы → средние → мелкие».
    """
    hh = H * cfg["height"]
    me = head.data
    vol = cfg["hair_volume"]
    verts, index_map = [], {}
    for v in me.vertices:
        ang = math.atan2(v.co.x, -v.co.y)
        bottom = hh * hair_bottom(cfg, ang)
        if v.co.z < bottom:
            continue
        k = max(0.0, min(1.0, (v.co.z - bottom) / (hh * 0.30)))
        a_deg = abs(math.degrees(ang))
        side_k = sstep(45.0, 110.0, a_deg)
        thickness = (0.004 + 0.006 * k) * vol + cfg.get("hair_flare", 0.006) * side_k * k
        index_map[v.index] = len(verts)
        verts.append(v.co + v.normal * thickness)
    faces = []
    for poly in me.polygons:
        ids = [index_map.get(i) for i in poly.vertices]
        if any(i is None for i in ids) or len(set(ids)) != len(ids):
            continue
        faces.append(tuple(ids))
    return mesh_object("hair_mass", verts, faces, hair_material(cfg))


def surface_point(surf, angle: float, z: float, offset: float = 0.0):
    """Точка на коже по азимуту и высоте: луч снаружи в сторону оси головы."""
    s, c = math.sin(angle), -math.cos(angle)
    origin = Vector((s * 0.40, c * 0.40, z))
    direction = Vector((-s, -c, 0.0))
    hit = surf.bvh.ray_cast(origin, direction, 1.0)
    if hit[0] is None:
        return None
    loc, normal = hit[0], hit[1]
    return loc + normal * offset


def ribbon(name, pts, half_w, bulge, material, taper=0.55):
    """Плоская лента — оставлена для мелочи (брови, кончики)."""
    verts, faces = [], []
    n = len(pts)
    for i, p in enumerate(pts):
        t = (pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)])
        if t.length < 1e-6:
            t = Vector((0.0, 0.0, -1.0))
        t.normalize()
        radial = Vector((p.x, p.y - 0.010, 0.0))
        if radial.length < 1e-6:
            radial = Vector((0, -1, 0))
        radial.normalize()
        side = t.cross(radial).normalized()
        k = i / max(1, n - 1)
        w = half_w * (1.0 - taper * k ** 1.5)
        b = bulge * (1.0 - 0.55 * k)
        verts.append(p - side * w)
        verts.append(p + radial * b)
        verts.append(p + side * w)
    for i in range(n - 1):
        a = i * 3
        for c in (0, 1):
            faces.append((a + c, a + c + 1, a + c + 4, a + c + 3))
    return mesh_object(name, verts, faces, material)


def _frame(pts, i, n):
    """Касательная, «наружу» и «в сторону» в точке пряди."""
    t = pts[min(i + 1, n - 1)] - pts[max(i - 1, 0)]
    if t.length < 1e-6:
        t = Vector((0.0, 0.0, -1.0))
    t.normalize()
    radial = Vector((pts[i].x, pts[i].y - 0.010, 0.0))
    if radial.length < 1e-6:
        radial = Vector((0.0, -1.0, 0.0))
    radial.normalize()
    radial = (radial - t * radial.dot(t))
    if radial.length < 1e-6:
        radial = Vector((0.0, -1.0, 0.0))
    radial.normalize()
    side = t.cross(radial).normalized()
    return t, radial, side


def clump(name, pts, half_w, thick, material, taper_w=0.86, taper_t=0.72,
          sides=6, twist=0.0, pointy=False):
    """Клок — объёмная прядь с сечением: сплющенная «лепёшка», сужается к кончику.

    Именно этого не хватало плоским лентам: у ленты видно ребро, оно ловит свет
    острой полосой, у клока есть толщина 4–8 мм и гладкая нормаль по кругу, так
    что блик идёт полосой вдоль пряди, как на волосах в артах.
    """
    n = len(pts)
    verts, faces, rings = [], [], []
    for i, p in enumerate(pts):
        t, radial, side = _frame(pts, i, n)
        k = i / max(1, n - 1)
        # ширина: у корня не максимум — клок сначала раздаётся, потом сходит в точку
        body = 0.60 + 0.40 * sstep(0.0, 0.30, k)
        w = half_w * body * (1.0 - taper_w * k ** 1.5)
        th = thick * (1.0 - taper_t * k ** 1.1)
        tw = twist * k
        ring = len(verts)
        for j in range(sides):
            a = 2.0 * math.pi * j / sides + tw
            verts.append(p + side * (w * math.cos(a)) + radial * (th * math.sin(a)))
        rings.append(ring)
    for i in range(n - 1):
        a, b = rings[i], rings[i + 1]
        for j in range(sides):
            j2 = (j + 1) % sides
            faces.append((a + j, a + j2, b + j2, b + j))
    faces.append(tuple(range(rings[0] + sides - 1, rings[0] - 1, -1)))
    if pointy:
        # кончик сходится в точку: у плоского торца видно грань, и она блестит
        tip = len(verts)
        last = pts[-1] + _frame(pts, n - 1, n)[0] * (half_w * 0.55)
        verts.append(last)
        r = rings[-1]
        for j in range(sides):
            faces.append((r + j, r + (j + 1) % sides, tip))
    else:
        faces.append(tuple(rings[-1] + j for j in range(sides)))
    return mesh_object(name, verts, faces, material)


def _ellipsoid(name, center, axes, radii, material, rings=8, segs=12):
    """Эллипсоид в произвольном базисе — из него собирается бант."""
    u, v, w = axes
    verts, faces = [], []
    for i in range(1, rings):
        phi = math.pi * i / rings
        for j in range(segs):
            th = 2.0 * math.pi * j / segs
            verts.append(center
                         + u * (radii[0] * math.sin(phi) * math.cos(th))
                         + v * (radii[1] * math.sin(phi) * math.sin(th))
                         + w * (radii[2] * math.cos(phi)))
    top = len(verts)
    verts.append(center + w * radii[2])
    bot = len(verts)
    verts.append(center - w * radii[2])
    for i in range(rings - 2):
        a, b = i * segs, (i + 1) * segs
        for j in range(segs):
            j2 = (j + 1) % segs
            faces.append((a + j, a + j2, b + j2, b + j))
    for j in range(segs):
        j2 = (j + 1) % segs
        faces.append((top, j2, j))
        faces.append((bot, (rings - 2) * segs + j, (rings - 2) * segs + j2))
    return mesh_object(name, verts, faces, material)


def bow_material(cfg):
    name = f"bow_{cfg['id']}"
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*hex_rgb(cfg.get("bow_color", "#e8336f")), 1.0)
    bsdf.inputs["Roughness"].default_value = 0.78
    if "Sheen Weight" in bsdf.inputs:
        bsdf.inputs["Sheen Weight"].default_value = 0.25
    return m


def flower_material(cfg):
    name = f"flower_{cfg['id']}"
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*hex_rgb(cfg.get("flower_color", "#d8363f")), 1.0)
    bsdf.inputs["Roughness"].default_value = 0.72
    return m


def hair_flower(cfg, surf):
    """Гибискус Ноа: пять плоских лепестков и жёлтая серединка."""
    mat = flower_material(cfg)
    ang = math.radians(-84.0)
    z = H * cfg["height"] * 0.665
    p = surface_point(surf, ang, z, offset=0.026)
    if p is None:
        return []
    n = Vector((math.sin(ang), -math.cos(ang), 0.30)).normalized()
    up = Vector((0.0, 0.0, 1.0))
    sx = n.cross(up).normalized()
    uy = sx.cross(n).normalized()
    parts = []
    for i in range(5):
        a = 2.0 * math.pi * i / 5.0
        d = sx * math.cos(a) + uy * math.sin(a)
        c = p + d * 0.017 + n * 0.002
        parts.append(_ellipsoid(f"petal{i}", c, (sx, uy, n),
                                (0.0185, 0.0130, 0.0032), mat, rings=6, segs=10))
    core = bpy.data.materials.new(f"flower_core_{cfg['id']}")
    core.use_nodes = True
    core.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.92, 0.72, 0.18, 1.0)
    parts.append(_ellipsoid("flower_core", p + n * 0.006, (sx, uy, n),
                            (0.0050, 0.0050, 0.0040), core, rings=5, segs=8))
    return parts


def hair_bow(cfg, surf, side=1):
    """Бант Мими: две доли + узел, посажен на прядь над ухом."""
    mat = bow_material(cfg)
    ang = math.radians(side * 64.0)
    z = H * cfg["height"] * 0.615
    p = surface_point(surf, ang, z, offset=0.017)
    if p is None:
        return []
    n = Vector((math.sin(ang), -math.cos(ang), 0.35)).normalized()
    up = Vector((0.0, 0.0, 1.0))
    side_ax = n.cross(up).normalized()
    up_ax = side_ax.cross(n).normalized()
    parts = []
    for k in (-1, 1):
        c = p + side_ax * (k * 0.024) + up_ax * (k * -0.006) + n * 0.005
        parts.append(_ellipsoid(f"bow_lobe{k}", c, (side_ax, up_ax, n),
                                (0.025, 0.019, 0.0080), mat))
    parts.append(_ellipsoid("bow_knot", p + n * 0.010, (side_ax, up_ax, n),
                            (0.012, 0.012, 0.010), mat, rings=6, segs=10))
    return parts


def hair_strand(surf, cfg, a0, a1, z0, z1, off0=0.006, off1=0.010,
                steps=6, bend=0.0):
    """Прядь по поверхности: идёт по коже от корней к кончику, не «палкой»."""
    pts = []
    for i in range(steps + 1):
        k = i / steps
        a = a0 + (a1 - a0) * k + bend * math.sin(math.pi * k) * 0.10
        z = z0 + (z1 - z0) * (0.35 * k + 0.65 * k * k)
        p = surface_point(surf, a, z, offset=off0 + (off1 - off0) * k)
        if p is None:
            continue
        pts.append(p)
    return pts


def hair_fall(surf, cfg, a0, a1, z0, z_end, off=0.012, steps=14):
    """Прядь, которая сходит с черепа и падает ниже: у Ноа волосы до плеч.

    Пока точка лежит на голове — берём её с поверхности; ниже головы поверхности
    нет, поэтому прядь идёт вниз почти вертикально, чуть подбираясь к шее.
    """
    hh = H * cfg["height"]
    pts, last = [], None
    for i in range(steps + 1):
        k = i / steps
        a = a0 + (a1 - a0) * k
        z = z0 + (z_end - z0) * (0.55 * k + 0.45 * k * k)
        bottom = hh * hair_bottom(cfg, a)
        if z >= bottom:
            p = surface_point(surf, a, z, offset=off)
            if p is not None:
                pts.append(p)
                last = p
        elif last is not None:
            drop = max(0.0, (bottom - z))
            p = Vector((last.x * (1.0 - 0.10 * drop), last.y * (1.0 - 0.10 * drop), z))
            pts.append(p)
    return pts


def build_hair(cfg, head, surf):
    """Оболочка + клоки (чёлка, бока, затылок) + мелкие кончики.

    Клоков мало и они крупные: 5 на чёлку, 2 по бокам, 4 на затылке. Пять-семь
    крупных форм читаются в силуэте, а пятнадцать узких лент превращаются в
    «штриховку». Мелкие кончики — отдельный, третий уровень.
    """
    hh = H * cfg["height"]
    parts = [hair_mass(cfg, head, surf)]
    rng = __import__("random").Random(11)
    base_mat = hair_material(cfg)
    tip_mat = hair_material(cfg, tip=True)
    brow_z = hh * 0.520

    # --- чёлка: 5 крупных клоков поверх лба --------------------------------
    for i in range(4):
        k = (i + 0.5) / 4
        a0 = math.radians(-64 + 128 * k)
        a1 = a0 + math.radians(cfg["bangs_sweep"] * 46 + 10 * (k - 0.5))
        z0 = hh * (cfg["hairline"] + 0.080)
        # длина вразнобой: чёлка не «частокол», пряди кончаются на разной высоте
        drop = (0.018, -0.004, 0.008, -0.010)[i]
        z1 = brow_z + drop
        pts = hair_strand(surf, cfg, a0, a1, z0, z1, off0=0.002, off1=0.006,
                          steps=9, bend=(k - 0.5) * 1.2)
        if len(pts) >= 4:
            parts.append(clump(f"bang{i}", pts, 0.036, 0.0040, base_mat,
                               taper_w=0.80, taper_t=0.75, pointy=True,
                               twist=math.radians(10) * (1 if i % 2 else -1)))

    # --- бока: клок-рамка лица, до линии челюсти ---------------------------
    for side in (-1, 1):
        pts = hair_strand(surf, cfg, math.radians(side * 72), math.radians(side * 94),
                          hh * (cfg["hairline"] + 0.02), hh * (cfg["hair_side"] + 0.03),
                          off0=0.008, off1=0.009, steps=9, bend=side * 0.5)
        if len(pts) >= 4:
            parts.append(clump(f"side{side}", pts, 0.0215, 0.0058, base_mat,
                               taper_w=0.80, taper_t=0.9, pointy=True,
                               twist=math.radians(22) * -side))

    # --- затылок: 4 клока, перекрывают друг друга --------------------------
    for i in range(4):
        k = (i + 0.5) / 4
        a0 = math.radians(102 + 156 * k)
        pts = hair_strand(surf, cfg, a0, a0 + math.radians(rng.uniform(-6, 6)),
                          hh * (cfg["hairline"] + 0.10), hh * (cfg["hair_back"] + 0.06),
                          off0=0.010, off1=0.013, steps=10, bend=0.3)
        if len(pts) >= 4:
            parts.append(clump(f"back{i}", pts, 0.0275, 0.0072,
                               base_mat if i % 2 else tip_mat,
                               taper_w=0.84, taper_t=0.9, pointy=True,
                               twist=math.radians(14)))

    # --- коронный слой: 6 широких клоков от макушки к краю массы ----------
    #      без него оболочка читается как гладкий шлем: силуэт должен быть
    #      рваным, а не «шапочка для плавания».
    for i in range(8):
        side = -1 if i < 4 else 1
        a0 = side * math.radians(36 + 30 * (i % 4) + rng.uniform(-7, 7))
        a1 = a0 + side * math.radians(rng.uniform(14, 34))
        z0 = hh * (cfg["hairline"] + rng.uniform(0.15, 0.24))
        z1 = hh * (hair_bottom(cfg, a1) + rng.uniform(-0.02, 0.01))
        pts = hair_strand(surf, cfg, a0, a1, z0, z1, off0=0.004, off1=0.009,
                          steps=10, bend=rng.uniform(-0.4, 0.4))
        if len(pts) >= 4:
            parts.append(clump(f"crown{i}", pts, 0.0300, 0.0050, base_mat,
                               taper_w=0.80, taper_t=0.9, pointy=True,
                               twist=math.radians(rng.uniform(-7, 7))))

    # --- мелкие кончики: 6 тонких прядей вразнобой -------------------------
    for i in range(6):
        a0 = math.radians(rng.choice((-1, 1)) * rng.uniform(62, 172))
        z0 = hh * (hair_bottom(cfg, rng.uniform(-math.pi, math.pi)) + 0.02)
        pts = hair_strand(surf, cfg, a0, a0 + math.radians(rng.uniform(-8, 8)),
                          z0, z0 - hh * rng.uniform(0.02, 0.05),
                          off0=0.012, off1=0.014, steps=5)
        if len(pts) >= 3:
            parts.append(clump(f"tip{i}", pts, 0.0090, 0.0030, tip_mat,
                               taper_w=0.96, taper_t=0.9, pointy=True))

    # --- длинные пряди ниже головы (Ноа) ----------------------------------
    long_k = cfg.get("hair_long", 0.0)
    if long_k > 0.0:
        for i in range(7):
            k = (i + 0.5) / 7
            a0 = math.radians(100 + 160 * k)
            a1 = a0 + math.radians(rng.uniform(-9, 9))
            z0 = hh * (cfg["hairline"] + rng.uniform(0.08, 0.16))
            z_end = -hh * long_k * rng.uniform(0.85, 1.15)
            pts = hair_fall(surf, cfg, a0, a1, z0, z_end,
                            off=0.012 + rng.uniform(0.0, 0.006), steps=16)
            if len(pts) >= 5:
                parts.append(clump(f"long{i}", pts, 0.030 + rng.uniform(-0.003, 0.004),
                                   0.0060, base_mat if i % 2 else tip_mat,
                                   taper_w=0.72, taper_t=0.85, pointy=True,
                                   twist=math.radians(rng.uniform(-8, 8))))

    if cfg.get("bow"):
        parts.extend(hair_bow(cfg, surf, side=1))
    if cfg.get("flower"):
        parts.extend(hair_flower(cfg, surf))
    return parts


# --------------------------------------------------------------------------- #
# сборка персонажа
# --------------------------------------------------------------------------- #
def build_character(name):
    global CFG
    cfg = CAST[name]
    CFG = cfg

    s = build_head_mesh(cfg)
    head = to_object(bpy, s.bm, f"head_{name}", skin_mat(cfg), subsurf=1)
    s.bm.free()
    # Subdivision применяем сразу: резать веко по плотной сетке (2–3 мм на
    # четырёхугольник) можно, а по кейджу в 7 мм — получается «лестница».
    apply_modifiers(bpy, head)
    surf = Surface(head.data)

    parts = [head]
    # скульпт уже применён: дальше режем по готовой (но ещё без subdivision) сетке
    for side in (-1, 1):
        cut_eye_opening(head, cfg, surf, side)
        parts.append(eye_patch(cfg, surf, side))
        parts.append(lash_strip(cfg, surf, side))
        parts.append(brow_strip(cfg, surf, side))
        parts.append(build_ear(cfg, side, surf))
    parts.append(mouth_line(cfg, surf))
    parts.append(build_neck(cfg))
    parts.extend(build_hair(cfg, head, surf))
    return parts, cfg


def stage(samples=24, res=520, exposure=0.0):
    subject = sk.subject_meshes(bpy)
    studio = sk.build_studio(bpy, center=(0.0, 0.0, 0.125), scale=1.0,
                             subject_objects=subject, bloom=False, exposure=exposure)
    sk.setup_cycles(bpy, samples=samples, res=res, exposure=exposure)
    bpy.context.scene.render.resolution_x = int(res * 0.92)
    bpy.context.scene.render.resolution_y = int(res * 1.10)
    return studio


def render_views(studio, out_dir, name, views=(0, 35, 90)):
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for yaw in views:
        sk.orbit(bpy, studio["camera"], yaw, studio["distance"] * 1.02, 0.006,
                 center=(0.0, 0.0, 0.125))
        path = os.path.join(out_dir, f"sculpt-{name}-{yaw:03d}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        paths.append(path)
        print(f"рендер -> {path}")
    return paths


def export_glb(path):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    for ob in bpy.context.scene.objects:
        if ob.type == "MESH":
            apply_modifiers(bpy, ob)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=False,
                              export_apply=True)
    print(f"glb -> {path}")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--render", default="")
    ap.add_argument("--views", default="0,35,90")
    ap.add_argument("--samples", type=int, default=24)
    ap.add_argument("--res", type=int, default=520)
    ap.add_argument("--glb", default="")
    ap.add_argument("--exposure", type=float, default=0.0)
    args = ap.parse_args()

    names = list(CAST) if args.all else [args.char]
    views = tuple(int(v) for v in args.views.split(","))
    for name in names:
        clean_scene(bpy)
        parts, cfg = build_character(name)
        print(f"{name}: объектов {len(parts)}")
        if args.glb:
            export_glb(os.path.join(args.glb, f"sculpt-{name}.glb"))
        if args.render:
            studio = stage(samples=args.samples, res=args.res, exposure=args.exposure)
            render_views(studio, args.render, name, views)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
