"""Study 01 — планарная голова по числам: ориентиры, плоскости, челюсть, нос-клин.

Учебная работа, а не персонаж. Цель — голова, у которой:
  * видно смену плоскостей (лоб → висок, скула → боковина, челюсть → бок);
  * есть угол челюсти у уха;
  * в профиле выступают бровь, нос, губы и подбородок;
  * пропорции посчитаны, а не «на глаз».

Ориентиры считаются от высоты головы H так, как их даёт теория
(docs/BLENDER-SCULPT-CRAFT.md):

    линия глаз    — середина головы
    линия брови   — на 1/3 «бровь-нос» выше глаз
    основание носа— на 1/3 «бровь-нос» ниже глаз
    линия рта     — треть от основания носа к подбородку
    ширина головы на линии глаз ≈ 5 глазных щелей

Запуск:

    python3 scripts/blender/study_head.py --out preview/portfolio/study01 --views 0,35,90
"""

from __future__ import annotations

import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()

from mathutils import Vector as Vector3  # noqa: E402

import scene_kit as sk  # noqa: E402
import sculpt_kit as skl  # noqa: E402
import form_check as fc  # noqa: E402

# --------------------------------------------------------------------------- #
# числа головы: один источник правды
# --------------------------------------------------------------------------- #
H = 0.225                  # высота головы, м
CZ = 0.1125                # центр головы по Z (низ головы = 0)
RZ = H / 2                 # полувысота
RX = 0.082                 # полуширина черепа (h/w ≈ 1.37)
RY = 0.098                 # полудглубина черепа

TOP = CZ + RZ              # макушка
CHIN = CZ - RZ             # подбородок
EYE_Z = CZ                 # линия глаз — ровно середина головы
# Бровь, основание носа и подбородок делят нижнюю часть головы на три равные
# части (классические трети). Первая версия ставила нос на 18 мм выше, а рот на
# 33 мм выше нужного — отсюда «инопланетянин» с длинным гладким подбородком.
BROW_Z = EYE_Z + 0.014
LOWER_FACE = BROW_Z - CHIN
NOSE_BASE_Z = BROW_Z - LOWER_FACE / 3
MOUTH_Z = NOSE_BASE_Z - LOWER_FACE / 3
EYE_X = 0.030              # центр глазницы
# Болванка: тот же профиль, что проверен на персонажах (scripts/blender/
# head_sculpt.py), но здесь он — учебная база, а не персонаж.
# (доля высоты, полуширина, глубина вперёд, глубина назад), метры.
BLANK_PROFILE = (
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
    (0.64, 0.0758, 0.056, 0.090),  # висок
    (0.72, 0.0742, 0.052, 0.091),
    (0.80, 0.0712, 0.046, 0.089),
    (0.88, 0.0648, 0.038, 0.082),
    (0.94, 0.0540, 0.029, 0.068),
    (1.00, 0.0255, 0.015, 0.042),
)
W_SCALE = 1.14            # аниме-голова шире человеческой: h/w ≈ 1.28
BASE_F = 0.058            # глубина лица на линии брови — нуль для целей профиля


def profile_at(t: float):
    """Линейная интерполяция болванки."""
    t = max(0.0, min(1.0, t))
    for i in range(len(BLANK_PROFILE) - 1):
        t0, w0, f0, b0 = BLANK_PROFILE[i]
        t1, w1, f1, b1 = BLANK_PROFILE[i + 1]
        if t0 <= t <= t1:
            k = (t - t0) / (t1 - t0) if t1 > t0 else 0.0
            return (w0 + (w1 - w0) * k, f0 + (f1 - f0) * k, b0 + (b1 - b0) * k)
    return BLANK_PROFILE[-1][1:]


FACE_Y = -BASE_F          # запасной ориентир, если луч не нашёл кожу


def surface_point(bm, x: float, z: float, axis: str = "front"):
    """Точка на коже: луч снаружи в голову.

    Главная ошибка, на которой я потерял два прогона: центр кисти надо ставить
    НА поверхность. Если поставить его внутри головы (например на плоскость
    лица `FACE_Y`), то вершины кожи окажутся на краю радиуса и получат почти
    нулевой вес — форма просто не появится.
    """
    from mathutils.bvhtree import BVHTree
    tree = BVHTree.FromBMesh(bm)
    if axis == "front":
        origin, direction = Vector3((x, -0.45, z)), Vector3((0.0, 1.0, 0.0))
    elif axis == "side":
        origin, direction = Vector3((0.45, x, z)), Vector3((-1.0, 0.0, 0.0))
    else:
        origin, direction = Vector3((x, 0.45, z)), Vector3((0.0, -1.0, 0.0))
    hit = tree.ray_cast(origin, direction)
    return hit[0] if hit[0] is not None else None


def fp(bm, x, z, push=0.0015):
    """Точка на коже спереди (луч из -Y), чуть наружу — центр кисти."""
    p = surface_point(bm, x, z, "front")
    return (p + Vector3((0.0, -push, 0.0))) if p else Vector3((x, FACE_Y, z))


def sp(bm, y, z, push=0.0015):
    """Точка на коже сбоку (луч из +X)."""
    p = surface_point(bm, y, z, "side")
    return (p + Vector3((push, 0.0, 0.0))) if p else Vector3((RX, y, z))


def skull(bm, s):
    """Яйцо черепа, плоскость лица, висок и боковина."""
    # Плоскость лица — только в средней зоне. Радиус 100 мм накрывал всю голову
    # и делал профиль вертикальной плитой: лоб переставал уходить назад.
    s.flatten(center=fp(bm, 0.0, EYE_Z - 0.010), radius=0.055,
              normal=(0.0, -1.0, 0.0), amount=0.55, offset=-0.004)
    # висок: лоб переходит в бок резко
    s.flatten(center=sp(bm, 0.012, BROW_Z), radius=0.045,
              normal=(1.0, -0.12, 0.0), amount=0.50, offset=-0.003)
    # боковина черепа над ухом
    s.flatten(center=sp(bm, 0.020, EYE_Z), radius=0.040,
              normal=(1.0, 0.10, 0.0), amount=0.40, offset=-0.002)
    # висок — впадина, а не продолжение скулы
    s.inflate(center=sp(bm, -0.006, EYE_Z + 0.020), radius=0.030, amount=-0.0045)


def jaw(bm, s):
    """Челюсть отдельной массой: угол у уха, подбородок вперёд."""
    s.grab(center=fp(bm, 0.030, CHIN + 0.050), radius=0.050,
           delta=(0.0, -0.007, -0.010))
    s.grab(center=fp(bm, 0.0, CHIN + 0.030), radius=0.034,
           delta=(0.0, -0.007, -0.006))
    # угол челюсти — где челюсть поворачивает вверх к уху. В профиле это
    # самая заметная точка нижней трети, её недолепливают чаще всего.
    s.inflate(center=sp(bm, 0.010, CHIN + 0.030), radius=0.026, amount=0.0075)
    s.inflate(center=sp(bm, 0.006, CHIN + 0.058), radius=0.024, amount=0.0060)
    # скуловая плоскость: главный поворот лица в бок
    s.flatten(center=fp(bm, 0.046, EYE_Z - 0.005), radius=0.040,
              normal=(0.55, -0.83, 0.0), amount=0.45, offset=-0.001)
    s.inflate(center=fp(bm, 0.042, EYE_Z - 0.004), radius=0.022, amount=0.0085)
    s.inflate(center=sp(bm, -0.020, EYE_Z - 0.012), radius=0.026, amount=0.0050)
    # подбородок
    s.inflate(center=fp(bm, 0.0, CHIN + 0.022), radius=0.020, amount=0.0070)
    s.flatten(center=fp(bm, 0.0, CHIN + 0.018), radius=0.016,
              normal=(0.0, -1.0, 0.25), amount=0.40, offset=0.0)


def brow_and_sockets(bm, s):
    """Надбровная полка и глазницы-вмятины под ней."""
    s.inflate(center=fp(bm, 0.026, BROW_Z), radius=0.026, amount=0.0060)
    s.inflate(center=fp(bm, 0.0, BROW_Z - 0.008), radius=0.014, amount=0.0030)
    # глазница: вмятина, а не глаз
    s.inflate(center=fp(bm, 0.030, EYE_Z), radius=0.024, amount=-0.0165)
    s.flatten(center=fp(bm, 0.030, EYE_Z + 0.004), radius=0.018,
              normal=(0.10, -1.0, 0.20), amount=0.35, offset=0.0)


def nose(bm, s):
    """Клин носа от брови: спинка, шарик, крылья, боковины, низ."""
    # Кисти складываются: три «уверенных» вытягивания дали клюв на 50 мм.
    # Поэтому спинку ведёт одна средняя кисть, крайние только поддерживают.
    s.grab(center=fp(bm, 0.0, BROW_Z - 0.020), radius=0.012,
           delta=(0.0, -0.002, 0.0))
    s.grab(center=fp(bm, 0.0, NOSE_BASE_Z + 0.034), radius=0.013,
           delta=(0.0, -0.013, 0.0))
    s.grab(center=fp(bm, 0.0, NOSE_BASE_Z + 0.016), radius=0.015,
           delta=(0.0, -0.014, 0.0))
    s.inflate(center=fp(bm, 0.0, NOSE_BASE_Z + 0.012), radius=0.009, amount=0.0060)
    # шарик носа
    s.inflate(center=fp(bm, 0.0, NOSE_BASE_Z + 0.011), radius=0.010, amount=0.0040)
    # крылья
    s.inflate(center=fp(bm, 0.010, NOSE_BASE_Z + 0.009), radius=0.008, amount=0.0060)
    # боковины носа — самая большая плоскость носа
    s.flatten(center=fp(bm, 0.014, NOSE_BASE_Z + 0.022), radius=0.020,
              normal=(0.62, -0.78, 0.0), amount=0.40, offset=0.0)
    s.flatten(center=fp(bm, -0.014, NOSE_BASE_Z + 0.022), radius=0.020,
              normal=(-0.62, -0.78, 0.0), amount=0.40, offset=0.0)
    # нижняя плоскость: ноздри смотрят вниз
    s.flatten(center=fp(bm, 0.0, NOSE_BASE_Z - 0.002), radius=0.010,
              normal=(0.0, -0.30, -0.95), amount=0.30, offset=0.0)


def muzzle(bm, s):
    """Музл-цилиндр вокруг зубов, линия губ одной кривой, две губы."""
    s.inflate(center=fp(bm, 0.0, MOUTH_Z + 0.012), radius=0.026, amount=0.0050)
    s.flatten(center=fp(bm, 0.0, MOUTH_Z + 0.010), radius=0.020,
              normal=(0.0, -1.0, 0.12), amount=0.30, offset=0.0)
    s.crease(center=fp(bm, 0.0, MOUTH_Z + 0.002), radius=0.019, depth=-0.0022,
             sharpness=2.6)
    s.inflate(center=fp(bm, 0.0, MOUTH_Z + 0.007), radius=0.013, amount=0.0020)
    s.inflate(center=fp(bm, 0.0, MOUTH_Z - 0.006), radius=0.012, amount=0.0025)


# Контроль профиля: (z, целевой |y| на средней линии). Цели — из теории:
# нос выступает за плоскость лица на ~14 мм, подбородок почти на одной с бровью.
LANDMARKS = (
    ("лоб", BROW_Z + 0.030, BASE_F - 0.001),
    ("бровь", BROW_Z, BASE_F + 0.001),
    ("нос-спинка", NOSE_BASE_Z + 0.026, BASE_F + 0.008),
    ("нос-кончик", NOSE_BASE_Z + 0.010, BASE_F + 0.014),
    ("губы", MOUTH_Z, BASE_F + 0.006),
    ("подбородок", CHIN + 0.020, BASE_F + 0.002),
)


def probe(bm, tol=0.004):
    """Замер профиля по средней линии: числа вместо «на глаз».

    Возвращает список (имя, факт, цель, разница) и печатает таблицу.
    Радиус окна — 5 мм по z и 8 мм по x, чтобы не ловить край носа или глазницу.
    """
    rows = []
    for name, z, target in LANDMARKS:
        ys = [v.co.y for v in bm.verts
              if abs(v.co.z - z) < 0.005 and abs(v.co.x) < 0.008]
        fact = -min(ys) if ys else 0.0
        rows.append((name, fact, target, fact - target))
        mark = "ok" if abs(fact - target) <= tol else "!!"
        print(f"  {name:12s} факт={fact:.3f} цель={target:.3f} "
              f"разница={fact - target:+.3f} {mark}")
    return rows


def build_study_head():
    bm = skl.quad_sphere(32)   # плотность сетки = разрешение кистей
    s = skl.Sculpt(bm)
    import math
    for v in bm.verts:
        # сфера → череп по профилю: ширина/глубина заданы на каждой высоте,
        # угол даёт «щека вперёд — затылок назад», а не эллипсоид
        t = max(0.0, min(1.0, (v.co.z + 1.0) * 0.5))
        ang = math.atan2(v.co.x, -v.co.y)
        w, f, b = profile_at(t)
        c = math.cos(ang)
        v.co = Vector3((w * W_SCALE * math.sin(ang),
                        -f * c if c > 0 else b * (-c),
                        t * H))
    bm.normal_update()
    s.smooth(center=(0.0, 0.0, CZ), radius=1.0, iterations=3, amount=0.45)
    skull(bm, s)
    jaw(bm, s)
    brow_and_sockets(bm, s)
    nose(bm, s)
    muzzle(bm, s)
    # только снять ступеньки от кистей; сильное сглаживание сносит плоскости
    s.smooth(center=(0.0, 0.0, CZ), radius=0.45, iterations=1, amount=0.06)
    bm.normal_update()
    return skl.to_object(bpy, bm, "study_head", subsurf=1, smooth=True)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="preview/portfolio/study01")
    ap.add_argument("--views", default="0,35,90")
    ap.add_argument("--res", type=int, default=440)
    ap.add_argument("--samples", type=int, default=14)
    ap.add_argument("--passes", default="clay,silhouette")
    ap.add_argument("--probe", action="store_true",
                    help="только замерить профиль, без рендера")
    args = ap.parse_args()

    clean_scene(bpy)
    ob = build_study_head()
    if args.probe:
        import bmesh
        bm = bmesh.new()
        bm.from_mesh(ob.data)
        probe(bm)
        return 0
    views = tuple(int(v) for v in args.views.split(","))
    passes = [p.strip() for p in args.passes.split(",") if p.strip()]
    os.makedirs(args.out, exist_ok=True)

    subjects = sk.subject_meshes(bpy)
    studio = sk.build_studio(bpy, center=(0.0, 0.0, 0.125), scale=1.0,
                             subject_objects=subjects, bloom=False)
    for p in passes:
        samples = 4 if p == "silhouette" else args.samples
        fc.render_pass(studio, args.out, "study01", views, p, args.res, samples, subjects)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
