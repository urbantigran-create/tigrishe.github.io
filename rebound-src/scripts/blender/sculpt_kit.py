#!/usr/bin/env python3
"""Скульптинг без GUI: кисти как функции над bmesh.

Зачем это вообще нужно. Настоящие кисти Blender (`bpy.ops.sculpt.brush_stroke`)
требуют 3D-вьюпорта и жеста мыши, а песочница — headless. Но скульптинг — это не
жесты, а **смещение вершин с радиусом и спадом**: grab, inflate, pinch, crease,
flatten, smooth. Всё это считается на bmesh, повторяемо и без картинки.

Модуль даёт:

  Sculpt(bm)                     — обёртка с кистями и симметрией по X;
  Sculpt.grab / inflate / pinch / crease / flatten / smooth / scale / taper;
  quad_sphere(cuts)              — базовая сетка из куба: только квады, без полюсов
                                   (у UV-сферы полюс на темени и подбородке «щипает»
                                   ровно там, где у головы самое важное);
  to_object(...)                  — bmesh → объект с Subdivision и smooth shading.

Соглашения (как во всём нашем Blender-пайплайне): Z — вверх, лицо смотрит в −Y,
метры. Радиусы кистей и координаты — в метрах сцены.

Пример:

    from sculpt_kit import Sculpt, quad_sphere, to_object
    bm = quad_sphere(20)
    s = Sculpt(bm)
    s.scale_all((0.075, 0.093, 0.118))          # черепная коробка
    s.flatten(center=(0, -0.075, 0.12), radius=0.09, normal=(0, -1, 0), amount=0.55)
    s.smooth(center=(0, 0, 0.12), radius=0.5, iterations=2, amount=0.2)
"""

from __future__ import annotations

import math

import bmesh
from mathutils import Vector

# --------------------------------------------------------------------------- #
# базовая сетка
# --------------------------------------------------------------------------- #


def quad_sphere(cuts: int = 20):
    """Куб, разбитый на cuts×cuts и «сферизованный»: только квады, без полюсов."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2.0)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=cuts, use_grid_fill=True)
    for v in bm.verts:
        v.co = v.co.normalized()
    bm.normal_update()
    return bm


def falloff(kind: str, t: float) -> float:
    """Спад кисти: t = 0 в центре, 1 на краю радиуса."""
    t = max(0.0, min(1.0, t))
    if kind == "smooth":
        return (1.0 - t * t) ** 3
    if kind == "sharp":
        return (1.0 - t) ** 2
    if kind == "linear":
        return 1.0 - t
    if kind == "constant":
        return 1.0
    if kind == "sphere":
        return math.sqrt(max(0.0, 1.0 - t * t))
    return (1.0 - t * t) ** 3


# --------------------------------------------------------------------------- #
# кисти
# --------------------------------------------------------------------------- #


class Sculpt:
    """Набор кистей над одним bmesh. Все координаты — в метрах."""

    def __init__(self, bm, mirror_x: bool = True):
        self.bm = bm
        self.mirror_x = mirror_x

    # -- служебное -----------------------------------------------------------
    def _sites(self, center):
        """Центр и его зеркало по X (симметрия — половина работы скульптора)."""
        c = Vector(center)
        yield c
        if self.mirror_x and abs(c.x) > 1e-6:
            yield Vector((-c.x, c.y, c.z))

    def _verts_in(self, center, radius):
        c = Vector(center)
        r2 = radius * radius
        for v in self.bm.verts:
            d2 = (v.co - c).length_squared
            if d2 <= r2:
                yield v, math.sqrt(d2) / radius

    def _each(self, center, radius, fn):
        for c in self._sites(center):
            for v, t in self._verts_in(c, radius):
                fn(v, t)
        self.bm.normal_update()

    # -- кисти ---------------------------------------------------------------
    def grab(self, center, radius, delta, kind: str = "smooth"):
        """Grab: тянем область в сторону (нос, подбородок, скулы)."""
        d = Vector(delta)
        self._each(center, radius, lambda v, t: setattr(v, "co", v.co + d * falloff(kind, t)))

    def inflate(self, center, radius, amount, kind: str = "smooth"):
        """Inflate: раздуваем по нормали (щёки, затылок, надбровье)."""
        def fn(v, t):
            v.co += v.normal * (amount * falloff(kind, t))
        self._each(center, radius, fn)

    def pinch(self, center, radius, factor, axis: str = "x", kind: str = "smooth"):
        """Pinch: стягиваем к плоскости (крылья носа, уголки губ, подбородок)."""
        idx = {"x": 0, "y": 1, "z": 2}[axis]
        for c in self._sites(center):
            pivot = c[idx]
            for v, t in self._verts_in(c, radius):
                w = falloff(kind, t) * factor
                v.co[idx] = v.co[idx] + (pivot - v.co[idx]) * w
        self.bm.normal_update()

    def crease(self, center, radius, depth, sharpness: float = 2.0):
        """Crease: узкая впадина с валиками (складка века, носогубка, линия губ).

        Сначала вдавливаем по нормали, потом слегка стягиваем — так получается
        «шов», а не ямка.
        """
        c0 = Vector(center)
        for c in self._sites(center):
            for v, t in self._verts_in(c, radius):
                w = (1.0 - t) ** sharpness
                v.co -= v.normal * (depth * w)
                pull = (c - v.co) * 0.10 * w
                v.co += Vector((pull.x, pull.y, pull.z))
        self.bm.normal_update()

    def flatten(self, center, radius, normal, amount=0.5, kind: str = "smooth", offset=0.0):
        """Flatten: подтягиваем к плоскости. Так делают «плоскости лица» (Asaro)."""
        n = Vector(normal).normalized()
        c0 = Vector(center)
        for c in self._sites(center):
            for v, t in self._verts_in(c, radius):
                dist = (v.co - c0).dot(n) - offset
                v.co -= n * (dist * amount * falloff(kind, t))
        self.bm.normal_update()

    def smooth(self, center, radius, iterations: int = 1, amount: float = 0.5,
               kind: str = "smooth"):
        """Smooth: лапласиан по соседям внутри области (успокоить скульпт)."""
        for _ in range(iterations):
            moves = []
            for c in self._sites(center):
                for v, t in self._verts_in(c, radius):
                    if not v.link_edges:
                        continue
                    avg = Vector((0.0, 0.0, 0.0))
                    for e in v.link_edges:
                        avg += e.other_vert(v).co
                    avg /= len(v.link_edges)
                    moves.append((v, (avg - v.co) * amount * falloff(kind, t)))
            for v, d in moves:
                v.co += d
            self.bm.normal_update()

    def scale(self, center, radius, factors, pivot=None, kind: str = "smooth"):
        """Scale: локальное масштабирование (сузить челюсть, расширить висок)."""
        f = Vector(factors)
        for c in self._sites(center):
            p = Vector(pivot) if pivot else c
            for v, t in self._verts_in(c, radius):
                w = falloff(kind, t)
                target = p + Vector((
                    (v.co.x - p.x) * f.x,
                    (v.co.y - p.y) * f.y,
                    (v.co.z - p.z) * f.z,
                ))
                v.co += (target - v.co) * w
        self.bm.normal_update()

    def taper_z(self, z0: float, z1: float, factor_x: float, factor_y: float = 1.0):
        """Сужаем весь объём между двумя высотами (челюсть, темя)."""
        for v in self.bm.verts:
            if z1 == z0:
                continue
            t = max(0.0, min(1.0, (v.co.z - z0) / (z1 - z0)))
            k = (t * t * (3.0 - 2.0 * t))
            v.co.x *= 1.0 + (factor_x - 1.0) * k
            v.co.y *= 1.0 + (factor_y - 1.0) * k
        self.bm.normal_update()

    # -- сервис --------------------------------------------------------------
    def stats(self):
        return dict(verts=len(self.bm.verts), faces=len(self.bm.faces),
                    quads=sum(1 for f in self.bm.faces if len(f.verts) == 4))


# --------------------------------------------------------------------------- #
# bmesh → объект
# --------------------------------------------------------------------------- #


def to_object(bpy, bm, name: str, material=None, subsurf: int | None = 1, smooth=True):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    me.update()
    if smooth:
        for poly in me.polygons:
            poly.use_smooth = True
    ob = bpy.data.objects.new(name, me)
    if material:
        me.materials.append(material)
    bpy.context.scene.collection.objects.link(ob)
    if subsurf:
        mod = ob.modifiers.new("subsurf", "SUBSURF")
        mod.levels = subsurf
        mod.render_levels = subsurf
    return ob


def apply_modifiers(bpy, ob):
    """Применить модификаторы (Subdivision) — для GLB и для дальнейшего скульпта."""
    dg = bpy.context.evaluated_depsgraph_get()
    ev = ob.evaluated_get(dg)
    me = bpy.data.meshes.new_from_object(ev)
    old = ob.data
    ob.modifiers.clear()
    ob.data = me
    if old.users == 0:
        bpy.data.meshes.remove(old)
    return ob
