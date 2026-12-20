"""Assemble rigged, morphed human bodies from the CC0 MakeHuman assets.

Pipeline (all headless, bpy only):

    base.obj  ──▶  macro + muscle + weight morphs  ──▶  metres, Z-up  ──▶  mesh
                                              │
    default.mhskel ──┐                        ├──▶ joint centres ──▶ armature (163 bones)
    default_weights ─┴────────────────────────┴──▶ vertex groups    ──▶ skinned mesh ──▶ GLB

    python3 scripts/blender/mh.py --char kai --rig --glb public/models/mh/kai.glb
    python3 scripts/blender/mh.py --all --rig --out public/models/mh
    python3 scripts/blender/mh.py --all --lineup preview/mh/lineup.png
    python3 scripts/blender/mh.py --char kai --rig --render preview/mh/pose --pose-test

Assets are fetched by scripts/blender/mh-fetch.py and cached in preview/mh.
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

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
CACHE = os.path.join(ROOT, "preview", "mh")


def _char(race, sex, age, height, muscle, weight, skin, **extra):
    return dict(race=race, sex=sex, age=age, height=height, muscle=muscle,
                weight=weight, skin=skin, **extra)


# ── the whole cast, straight off src/entities/cast.ts ───────────────────────
# race: caucasian | african | asian;  age: young | old | child
# muscle / weight: 0 = MakeHuman minimum, 0.5 = average, 1 = maximum
# height: final body height in metres (normalised after morphing)
# teen: 0 = взрослый, 1 = младший подросток (крупнее голова, уже плечи);
# shoulders/waist/hips — поправки силуэта поверх макроса (см. shape_proportions).
#
# Каст — школьники 15–17 лет, кроме учительницы, тренера и старшей сестры.
# Прежние высоты (1.74–1.88) делали из них взрослых мужчин: шестнадцатилетний
# ростом 1.88 — это редкость, а весь класс такими быть не может.
CAST = {
    "kai": _char("caucasian", "male", "young", 1.70, 0.45, 0.42, "#f2d3b8", teen=0.90, shoulders=1.03),
    "noah": _char("caucasian", "male", "young", 1.73, 0.50, 0.42, "#f1d3b4", teen=0.90, shoulders=1.02),
    "chips": _char("african", "male", "young", 1.80, 0.78, 0.52, "#8a5b41", teen=0.85, shoulders=1.12, hips=0.98, chest=1.04),
    "mimi": _char("caucasian", "female", "young", 1.57, 0.25, 0.35, "#f9ddc2", teen=0.95, shoulders=0.96, hips=1.0),
    "van": _char("caucasian", "male", "young", 1.82, 0.72, 0.52, "#f0cfae", teen=0.85, shoulders=1.08),
    "dawn": _char("african", "female", "young", 1.63, 0.30, 0.46, "#7b4b34", teen=0.95),
    "bon": _char("african", "female", "child", 1.24, 0.35, 0.42, "#8a5b41", teen=0.60),
    "kali": _char("african", "female", "young", 1.70, 0.42, 0.50, "#7d5039", teen=0.50),
    "msjackson": _char("african", "female", "old", 1.66, 0.35, 0.60, "#7a4d36"),
    "maki": _char("asian", "female", "young", 1.63, 0.25, 0.42, "#f0d2b6", teen=0.90),
    "coach": _char("asian", "male", "young", 1.78, 0.60, 0.55, "#e0b48c"),
    "studentA": _char("caucasian", "male", "young", 1.68, 0.40, 0.38, "#f3d6bd", teen=0.95),
    "studentB": _char("african", "female", "young", 1.58, 0.30, 0.42, "#c58f66", teen=0.95),
    "studentC": _char("asian", "male", "young", 1.71, 0.42, 0.42, "#eed3b4", teen=0.90),
}


def hex_rgb(value: str) -> tuple[float, float, float]:
    v = value.lstrip("#")
    srgb = [int(v[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(round(c ** 2.2, 4) for c in srgb)  # → linear for Blender


# --------------------------------------------------------------------------- #
# assets
# --------------------------------------------------------------------------- #
def read_target(path: str) -> dict[int, Vector]:
    deltas: dict[int, Vector] = {}
    with open(path, "r", encoding="utf-8", errors="ignore") as fh:
        for line in fh:
            if line.startswith("#") or not line.strip():
                continue
            parts = line.split()
            if len(parts) < 4:
                continue
            deltas[int(parts[0])] = Vector((float(parts[1]), float(parts[2]), float(parts[3])))
    return deltas


def find_target(name: str) -> str | None:
    candidate = os.path.join(CACHE, "targets", f"{name.replace('/', '-')}.target")
    return candidate if os.path.exists(candidate) else None


def morph_chain(spec: dict) -> list[tuple[str, float]]:
    """Macro (race/sex/age) + muscle + weight, as MakeHuman composes them."""
    tag = f"{spec['sex']}-{spec['age']}"
    chain: list[tuple[str, float]] = [
        (f"macrodetails/{spec['race']}-{spec['sex']}-{spec['age']}", 1.0),
    ]
    m, w = spec["muscle"], spec["weight"]
    if m > 0.5:                                     # average → max muscle
        chain.append((f"macrodetails/universal-{tag}-maxmuscle-averageweight", (m - 0.5) * 2))
    elif m < 0.5:
        chain.append((f"macrodetails/universal-{tag}-minmuscle-averageweight", (0.5 - m) * 2))
    if w > 0.5:
        chain.append((f"macrodetails/universal-{tag}-averagemuscle-maxweight", (w - 0.5) * 2))
    elif w < 0.5:
        chain.append((f"macrodetails/universal-{tag}-averagemuscle-minweight", (0.5 - w) * 2))
    return chain


def parse_obj(path: str, only_group: str = "body"):
    """Body faces of the base mesh, kept in file space (Y-up, decimetres)."""
    verts: list[Vector] = []
    uvs: list[Vector] = []
    faces: list[tuple[list[int], list[int]]] = []
    group = ""
    with open(path, "r", encoding="utf-8", errors="ignore") as fh:
        for line in fh:
            if not line.strip() or line.startswith("#"):
                continue
            tag, _, rest = line.partition(" ")
            if tag == "v":
                x, y, z = (float(t) for t in rest.split()[:3])
                verts.append(Vector((x, y, z)))
            elif tag == "vt":
                u, v = (float(t) for t in rest.split()[:2])
                uvs.append(Vector((u, v, 0.0)))
            elif tag in ("g", "o"):
                group = rest.strip()
            elif tag == "f":
                vi, ti = [], []
                for chunk in rest.split():
                    bits = chunk.split("/")
                    vi.append(int(bits[0]) - 1)
                    ti.append(int(bits[1]) - 1 if len(bits) > 1 and bits[1] else -1)
                if not only_group or group == only_group:
                    faces.append((vi, ti))
    return verts, uvs, faces


# --------------------------------------------------------------------------- #
# geometry
# --------------------------------------------------------------------------- #
def apply_targets(verts: list[Vector], targets, quiet: bool = False) -> int:
    applied = 0
    for name, weight in targets:
        if abs(weight) < 1e-4:
            continue
        path = find_target(name)
        if not path:
            print(f"  таргет не скачан, пропускаю: {name}")
            continue
        deltas = read_target(path)
        for index, delta in deltas.items():
            if index < len(verts):
                verts[index] = verts[index] + delta * weight
        applied += 1
        if not quiet:
            print(f"  таргет {name.split('/')[-1]} × {weight:+.2f} — {len(deltas)} вершин")
    return applied


def to_metres(verts: list[Vector], height: float, used: set[int] | None = None):
    """Y-up decimetres → Z-up metres, feet on the floor. Returns the scale.

    The span is measured on the *body* vertices only — the helper surfaces
    (hair, tights, teeth) stick out past the scalp and would shrink the result.
    """
    pool = [verts[i] for i in used] if used else verts
    ys = [p.y for p in pool]
    span = max(1e-6, max(ys) - min(ys))
    k = height / span
    out = [Vector((p.x * k, -p.z * k, p.y * k)) for p in verts]
    low = min(p.z for p in out)
    return [Vector((p.x, p.y, p.z - low)) for p in out], k


# --------------------------------------------------------------------------- #
# пропорции
# --------------------------------------------------------------------------- #
def _smoothstep(e0: float, e1: float, x: float) -> float:
    t = 0.0 if e1 == e0 else min(1.0, max(0.0, (x - e0) / (e1 - e0)))
    return t * t * (3 - 2 * t)


def _band(t: float, lo: float, hi: float, feather: float) -> float:
    """1 внутри полосы, 0 снаружи, плавно по краям — иначе на меше ступенька."""
    return min(_smoothstep(lo - feather, lo + feather, t),
               1.0 - _smoothstep(hi - feather, hi + feather, t))


def shape_proportions(verts: list[Vector], spec: dict, height: float, used: set[int] | None = None):
    """Подростковые и женские пропорции поверх макроса MakeHuman.

    MakeHuman умеет «взрослый» макрос с поправкой на рост, но не умеет
    шестнадцать лет: у него получается взрослый человек нужного роста —
    широкие плечи, прямая талия, маленькая относительно тела голова. Для
    каста это и было главной претензией: девочки выглядели как взрослые
    мужчины в париках.

    Здесь три вещи, которые дают «школьника» без новых ассетов:
      • голова: у подростка она заметно крупнее относительно тела (≈7 голов
        против 7.5–8 у взрослого) — масштабируем всё, что выше шеи, вокруг
        точки шеи, вместе с костями (скелет строится по вершинам — сам
        подтянется);
      • плечи: у девочек и младших подростков уже, у спортсменов шире;
      • талия и бёдра: талия сходится, бёдра расширяются — без этого силуэт
        читается как мужской независимо от макроса.

    Все поправки — плавные полосы по высоте (smoothstep по краям), поэтому
    на теле нет ступенек; после правок рост нормируется обратно, чтобы
    паспорт персонажа (и все расчёты камеры) остались прежними.
    """
    teen = float(spec.get("teen", 0.0))
    female = spec["sex"] == "female"
    head = 1.0 + 0.14 * teen
    shoulders = float(spec.get("shoulders", 1.0)) * (1.0 - (0.11 if female else 0.03) * teen)
    waist = float(spec.get("waist", 1.0)) * (0.91 if female else 1.0) * (0.985 if teen else 1.0)
    hips = float(spec.get("hips", 1.0)) * (1.05 if female else 1.0)
    chest = float(spec.get("chest", 1.0)) * (1.0 - 0.05 * teen)

    neck = 0.845 * height            # точка вращения головы
    head_top = max(p.z for p in verts) or height

    out: list[Vector] = []
    for p in verts:
        t = p.z / height
        x, y, z = p.x, p.y, p.z

        # плечи: полоса от подмышек до ключиц
        b = _band(t, 0.745, 0.845, 0.028)
        xs = 1.0 + (shoulders - 1.0) * b
        # грудная клетка — чуть уже у подростков, чтобы не читалась мужская «бочка»
        bc = _band(t, 0.655, 0.745, 0.03)
        xs *= 1.0 + (chest - 1.0) * bc
        # талия
        bw = _band(t, 0.565, 0.655, 0.03)
        xs *= 1.0 + (waist - 1.0) * bw
        zs = 1.0
        # бёдра
        bh = _band(t, 0.44, 0.565, 0.035)
        xs *= 1.0 + (hips - 1.0) * bh

        x *= xs
        z = height * t + (z - height * t) * zs if zs != 1.0 else z

        # грудь подростка: у MakeHuman female-young она взрослая — на светлой
        # блузке это читается как «без верха». Уменьшаем выступ по глубине,
        # не трогая силуэт в плечах.
        if female and teen > 0:
            bb = _band(t, 0.665, 0.775, 0.03)
            if bb > 0:
                y *= 1.0 - 0.22 * teen * bb

        # голова: масштаб вокруг шеи
        if z > neck - 1e-6 and head != 1.0:
            f = 1.0 + (head - 1.0) * _smoothstep(neck, neck + 0.02 * height, z)
            x *= f
            y *= f
            z = neck + (z - neck) * f

        out.append(Vector((x, y, z)))

    # рост должен остаться паспортным: после увеличения головы он подрос.
    # Меряем по тем же вершинам, что и to_metres — по телу, а не по волосам:
    # вспомогательные поверхности торчат выше макушки и иначе «съедают» рост.
    pool = [out[i] for i in used] if used else out
    total = max(p.z for p in pool) - min(p.z for p in pool)
    if total > 1e-6 and abs(total - height) > 1e-4:
        k = height / total
        out = [Vector((p.x * k, p.y * k, p.z * k)) for p in out]
    return out


def build_mesh(verts: list[Vector], uvs: list[Vector], faces):
    """Indexed mesh with one UV per face corner (glTF wants exactly that)."""
    index_map: dict[int, int] = {}
    out_v: list[tuple[float, float, float]] = []
    out_f: list[tuple[int, ...]] = []
    corner_uv: list[tuple[float, float]] = []
    for vi, ti in faces:
        poly = []
        for k, index in enumerate(vi):
            if index not in index_map:
                index_map[index] = len(out_v)
                p = verts[index]
                out_v.append((p.x, p.y, p.z))
            poly.append(index_map[index])
            uvi = ti[k]
            uv = uvs[uvi] if 0 <= uvi < len(uvs) else Vector((0.0, 0.0, 0.0))
            corner_uv.append((uv.x, uv.y))
        out_f.append(tuple(poly))

    me = bpy.data.meshes.new("body")
    me.from_pydata(out_v, [], out_f)
    me.update()
    ob = bpy.data.objects.new("body", me)
    bpy.context.scene.collection.objects.link(ob)
    uv_layer = me.uv_layers.new(name="UVMap")
    li = 0
    for poly in me.polygons:
        for loop in poly.loop_indices:
            uv_layer.data[loop].uv = corner_uv[li]
            li += 1
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.shade_smooth()
    print(f"  меш: {len(out_v)} вершин, {len(me.polygons)} граней, UV на всех углах")
    return ob, index_map


def build_skin(ob, index_map: dict[int, int]):
    """Vertex groups, clamped to four influences — what glTF actually supports."""
    path = os.path.join(CACHE, "default_weights.mhw")
    weights = json.load(open(path, encoding="utf-8"))["weights"]
    per_vertex: dict[int, list[tuple[str, float]]] = {}
    for bone, pairs in weights.items():
        for vidx, w in pairs:
            new = index_map.get(vidx)
            if new is None or w <= 0.0005:
                continue
            per_vertex.setdefault(new, []).append((bone, float(w)))

    groups: dict[str, object] = {}
    for vidx, pairs in per_vertex.items():
        pairs.sort(key=lambda p: -p[1])
        top = pairs[:4]
        total = sum(w for _, w in top) or 1.0
        for bone, w in top:
            vg = groups.get(bone)
            if vg is None:
                vg = ob.vertex_groups.new(name=bone)
                groups[bone] = vg
            vg.add([vidx], w / total, "REPLACE")
    print(f"  веса: {len(per_vertex)} вершин, {len(groups)} групп, максимум 4 влияния")
    return groups


def build_armature(verts: list[Vector]):
    skel = json.load(open(os.path.join(CACHE, "default.mhskel"), encoding="utf-8"))
    joints, bones = skel["joints"], skel["bones"]

    centre: dict[str, Vector] = {}
    for name, vidx in joints.items():
        pts = [verts[i] for i in vidx if i < len(verts)]
        if pts:
            centre[name] = sum(pts, Vector()) / len(pts)

    arm_data = bpy.data.armatures.new("mh_rig")
    arm = bpy.data.objects.new("mh_rig", arm_data)
    bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode="EDIT")

    made: dict[str, object] = {}
    for name, spec in bones.items():          # pass 1: every bone
        head = centre.get(spec.get("head", ""))
        tail = centre.get(spec.get("tail", ""))
        if head is None or tail is None or (tail - head).length < 1e-5:
            continue
        eb = arm_data.edit_bones.new(name)
        eb.head = head
        eb.tail = tail
        eb.use_deform = True
        made[name] = eb
    for name, spec in bones.items():          # pass 2: hierarchy
        eb = made.get(name)
        parent = made.get(spec.get("parent") or "")
        if eb and parent and parent is not eb:
            eb.parent = parent
    bpy.ops.object.mode_set(mode="OBJECT")
    print(f"  скелет: {len(made)} костей")
    return arm


def bind(ob, arm):
    ob.parent = arm
    mod = ob.modifiers.new("Armature", "ARMATURE")
    mod.object = arm
    mod.use_vertex_groups = True
    return mod


# --------------------------------------------------------------------------- #
# render
# --------------------------------------------------------------------------- #
def stage(samples: int = 20, res: int = 460, wide: float = 0.75):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = res
    scene.render.resolution_y = int(res * wide) if wide < 1 else res
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.exposure = -0.3

    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.16, 0.18, 0.22, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
    scene.world = world

    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 50
    cam = bpy.data.objects.new("cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    target = bpy.data.objects.new("target", None)
    target.location = (0.0, 0.0, 0.95)
    scene.collection.objects.link(target)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"

    for lname, energy, size, loc, rot in (
        ("key", 26, 1.9, (2.1, -2.6, 2.9), (56, 0, 36)),
        ("fill", 11, 2.6, (-2.6, -1.9, 1.6), (74, 0, -34)),
        ("rim", 19, 1.4, (-1.4, 2.9, 2.4), (118, 0, 205)),
    ):
        light = bpy.data.lights.new(lname, "AREA")
        light.energy = energy
        light.size = size
        lo = bpy.data.objects.new(lname, light)
        lo.location = loc
        lo.rotation_euler = tuple(math.radians(a) for a in rot)
        scene.collection.objects.link(lo)
    return cam


def skin_material(hex_skin: str):
    mat = bpy.data.materials.new(f"skin-{hex_skin}")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*hex_rgb(hex_skin), 1.0)
    bsdf.inputs["Roughness"].default_value = 0.55
    bsdf.inputs["Specular IOR Level"].default_value = 0.35
    return mat


# Мировые оси позы. В three.js тело стоит Y-вверх и смотрит в +Z, а в Blender
# (до экспорта) оно Z-вверх и смотрит в −Y — поэтому оси переводятся:
#   three X → Blender X,  three Y (вверх) → Blender Z,  three Z (вперёд) → Blender −Y
AX_X = Vector((1.0, 0.0, 0.0))    # наклон вперёд/назад
AX_Y = Vector((0.0, 0.0, 1.0))    # вертикаль: скрутка вокруг оси тела
AX_Z = Vector((0.0, -1.0, 0.0))   # вперёд: разведение рук и ног в стороны


def pose_axis(arm, name: str, axis: Vector, angle: float):
    """Повернуть кость вокруг МИРОВОЙ оси.

    MakeHuman кладёт локальные оси каждой кости как попало, поэтому поза
    задаётся в мировых осях и переводится в локальную: q_local = q_rest⁻¹ · R · q_rest.
    Формула та же, что в mhBody.ts, — рендер и игра стоят одинаково.
    """
    from mathutils import Quaternion

    bone = arm.data.bones.get(name)
    pb = arm.pose.bones.get(name)
    if not bone or not pb or abs(angle) < 1e-6:
        return
    rest = bone.matrix_local.to_quaternion()
    world = Quaternion(axis, angle)
    pb.rotation_mode = "QUATERNION"
    delta = rest.inverted() @ world @ rest
    pb.rotation_quaternion = pb.rotation_quaternion @ delta


def apply_walk_pose(arm, phase: float, moving: bool = True, speed: float = 2.4, down_override: float | None = None):
    """Контактная поза шага — тот же расчёт, что HumanBody.pose() в игре."""
    import math as _m

    run = min(1.0, speed / 5.2)
    walk = min(1.0, 0.35 + speed * 0.2) if moving else 0.0
    s = _m.sin(phase)
    down = down_override if down_override is not None else 0.78 + walk * 0.03
    pose_axis(arm, "upperarm01.L", AX_Z, -down)
    pose_axis(arm, "upperarm01.R", AX_Z, down)
    elbow = 0.1 - walk * 0.35
    swing = (0.30 + run * 0.16) * walk
    pose_axis(arm, "upperleg01.L", AX_X, -s * swing)
    pose_axis(arm, "upperleg01.R", AX_X, s * swing)
    pose_axis(arm, "upperleg01.L", AX_Z, 0.02)
    pose_axis(arm, "upperleg01.R", AX_Z, -0.02)
    pose_axis(arm, "lowerleg01.L", AX_X, max(0.0, _m.sin(phase - 1.1)) * (0.85 + run * 0.55) * walk)
    pose_axis(arm, "lowerleg01.R", AX_X, max(0.0, _m.sin(phase - 1.1 + _m.pi)) * (0.85 + run * 0.55) * walk)
    arm_swing = s * (0.42 + run * 0.3) * walk
    pose_axis(arm, "upperarm01.L", AX_X, arm_swing)
    pose_axis(arm, "upperarm01.R", AX_X, -arm_swing)
    pose_axis(arm, "lowerarm01.L", AX_X, elbow - max(0.0, -arm_swing) * 0.7)
    pose_axis(arm, "lowerarm01.R", AX_X, elbow - max(0.0, arm_swing) * 0.7)
    pose_axis(arm, "spine01", AX_X, walk * (0.05 + run * 0.12))
    pose_axis(arm, "spine03", AX_Y, s * 0.05 * walk)
    pose_axis(arm, "neck01", AX_X, -walk * (0.03 + run * 0.1))
    bpy.context.view_layer.update()


def clear_set():
    for name in ("cam", "key", "fill", "rim", "target"):
        found = bpy.data.objects.get(name)
        if found:
            bpy.data.objects.remove(found, do_unlink=True)


def export_glb(path: str):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        export_apply=False,          # applying modifiers would destroy the armature
        export_yup=True,
        export_skins=True,
        export_animations=False,
    )
    return path


# --------------------------------------------------------------------------- #
# per character
# --------------------------------------------------------------------------- #
def build_character(name: str, spec: dict, *, rig: bool = False, quiet: bool = True, clean: bool = True):
    base = os.path.join(CACHE, "base.obj")
    if not os.path.exists(base):
        raise SystemExit("нет base.obj — python3 scripts/blender/mh-fetch.py --base --rig")
    if clean:
        clean_scene(bpy)

    verts, uvs, faces = parse_obj(base)
    print(f"[{name}] база {len(verts)} в, тело {len(faces)} граней")
    chain = morph_chain(spec)
    apply_targets(verts, chain, quiet=quiet)
    body_ids = {i for vi, _ti in faces for i in vi}
    verts, k = to_metres(verts, spec["height"], body_ids)
    verts = shape_proportions(verts, spec, spec["height"], body_ids)
    ob, index_map = build_mesh(verts, uvs, faces)
    ob.data.materials.append(skin_material(spec["skin"]))

    arm = None
    if rig:
        build_skin(ob, index_map)
        arm = build_armature(verts)
        bind(ob, arm)
    return ob, arm


def lineup(names: list[str], out: str, samples: int, res: int):
    """All bodies in one row, A-pose, for a printable cast sheet."""
    clean_scene(bpy)
    xs = []
    for i, name in enumerate(names):
        ob, arm = build_character(name, CAST[name], rig=True, clean=(i == 0))
        if arm:
            apply_walk_pose(arm, 0.0, moving=False)   # поза игры: руки опущены
        x = (i - (len(names) - 1) / 2) * 0.74
        # меш — ребёнок арматуры, двигать надо только родителя
        (arm or ob).location.x = x
        xs.append(x)
    # сцена ставится после тел: build_character сам чистит файл
    cam = stage(samples=samples, res=res, wide=0.42)
    span = (max(xs) - min(xs)) + 1.5
    bpy.data.objects["target"].location = (0.0, 0.0, 0.95)
    cam.data.lens = 52
    # 36 mm sensor: distance that fits `span` metres across the frame
    dist = (span / 2) / math.tan(math.atan(18.0 / cam.data.lens))
    cam.location = (0.0, -dist, 0.98)
    bpy.context.view_layer.update()
    os.makedirs(os.path.dirname(out) or ".", exist_ok=True)
    bpy.context.scene.render.filepath = out
    bpy.ops.render.render(write_still=True)
    print(f"lineup -> {out}")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--rig", action="store_true")
    ap.add_argument("--pose", default="", help="stand | walk — поза для рендера")
    ap.add_argument("--phase", type=float, default=1.2)
    ap.add_argument("--head", action="store_true", help="крупный план головы")
    ap.add_argument("--render", default="")
    ap.add_argument("--lineup", default="")
    ap.add_argument("--glb", default="")
    ap.add_argument("--out", default="")
    ap.add_argument("--views", default="0,180,215")
    ap.add_argument("--samples", type=int, default=20)
    ap.add_argument("--res", type=int, default=460)
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    names = list(CAST) if args.all else [args.char]

    if args.lineup:
        lineup(names, args.lineup, args.samples, max(args.res, 480))
        return 0

    summary = []
    for name in names:
        ob, arm = build_character(name, CAST[name], rig=args.rig)
        dims = tuple(round(v, 2) for v in ob.dimensions)
        print(f"[{name}] тело {dims} м, костей {len(arm.data.bones) if arm else 0}")

        if args.render:
            cam = stage(samples=args.samples, res=args.res)
            if arm and args.pose == "walk":
                apply_walk_pose(arm, args.phase)
            elif arm and args.pose == "stand":
                apply_walk_pose(arm, args.phase, moving=False)
            os.makedirs(args.render, exist_ok=True)
            if args.head:
                bpy.data.objects["target"].location = (0.0, 0.0, CAST[name]["height"] - 0.13)
                cam.data.lens = 85
            for v in (int(x) for x in args.views.split(",") if x.strip()):
                yaw = math.radians(v)
                dist = 0.85 if args.head else 4.4
                cam.location = (math.sin(yaw) * dist, math.cos(yaw) * dist, CAST[name]["height"] - 0.13 if args.head else 1.1)
                bpy.context.view_layer.update()
                out = os.path.join(args.render, f"{name}-{v:03d}.png")
                bpy.context.scene.render.filepath = out
                bpy.ops.render.render(write_still=True)
                print(f"[{name}] render -> {out}")

        if args.glb or args.out:
            dest = args.glb or os.path.join(args.out, f"{name}.glb")
            if "{char}" in dest:
                dest = dest.replace("{char}", name)
            if args.all and not dest.endswith(f"{name}.glb"):
                dest = os.path.join(dest, f"{name}.glb")
            clear_set()
            path = export_glb(dest)
            size = os.path.getsize(path)
            summary.append((name, dims, len(arm.data.bones) if arm else 0, size))
            print(f"[{name}] glb {size // 1024} KB -> {path}")

    if summary:
        print("\n| персонаж | рост | костей | GLB |\n| --- | --- | --- | --- |")
        for name, dims, bones, size in summary:
            print(f"| {name} | {dims[2]} м | {bones} | {size // 1024} KB |")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
