"""Full-body human model for the Rebound cast (headless Blender + Cycles CPU).

Usage (from rebound-src):
    python3 scripts/blender/body.py --list
    python3 scripts/blender/body.py --char kai --render preview/body
    python3 scripts/blender/body.py --all --render preview/body --glb public/assets/models

Why metaballs: the in-game body is a stack of cylinders, so every joint shows a
hard seam and every limb is a straight tube. Here the flesh is a field — pelvis,
ribs, deltoids, biceps, calves, glutes — converted to one continuous surface, so
shoulders blend into arms the way they do on a person. The mesh is then relaxed,
decimated and given the head sculpted by head.py.

Units are metres, +Z up, the character faces -Y (Blender's front view).
"""

from __future__ import annotations

import argparse
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()
from mathutils import Vector  # noqa: E402

import head as headmod  # noqa: E402  (imports bpy itself; boot() is idempotent)

# --------------------------------------------------------------------------- #
# cast proportions — heights and builds from the webtoon line-up
# --------------------------------------------------------------------------- #
BODY = {
    # height m, shoulder span m, hip width m, limb thickness, muscle, chest depth
    "kai":   dict(height=1.74, shoulders=0.425, hips=0.315, limb=1.00, muscle=0.95, depth=1.00),
    "noah":  dict(height=1.80, shoulders=0.445, hips=0.325, limb=1.03, muscle=1.05, depth=1.02),
    "chips": dict(height=1.78, shoulders=0.455, hips=0.340, limb=1.08, muscle=1.05, depth=1.03),
    "mimi":  dict(height=1.63, shoulders=0.365, hips=0.320, limb=0.92, muscle=0.82, depth=0.97),
    "van":   dict(height=1.92, shoulders=0.475, hips=0.340, limb=1.10, muscle=1.15, depth=1.05),
    "dawn":  dict(height=1.70, shoulders=0.395, hips=0.320, limb=0.98, muscle=0.92, depth=1.00),
}

# hair colour per character, mirrors src/entities/cast.ts
HAIR = {
    "kai": "#e2c184", "noah": "#eef0f5", "chips": "#4a332a", "mimi": "#f4a6c2",
    "van": "#e8d9b4", "dawn": "#2a2129",
}

# one anatomy, scaled by the per-character numbers above
# every entry: (x, y, z, rx, ry, rz) with x mirrored for limbs
TORSO = [
    (0.000, 0.010, 0.930, 0.135, 0.098, 0.105),   # pelvis bowl
    (0.000, 0.000, 1.045, 0.112, 0.085, 0.100),   # waist
    (0.000, 0.008, 1.175, 0.132, 0.096, 0.105),   # lower ribs
    (0.000, 0.012, 1.285, 0.150, 0.103, 0.105),   # rib cage
    (0.000, 0.010, 1.360, 0.145, 0.092, 0.070),   # upper chest / clavicle shelf
    (0.000, 0.004, 1.430, 0.075, 0.062, 0.045),   # trapezius bridge
]
GLUTES = [
    (0.062, 0.055, 0.915, 0.085, 0.075, 0.085, 0.10),
]
SHOULDER = (0.148, 0.002, 1.398, 0.066, 0.070, 0.078)
UPPER_ARM = [
    (0.170, 0.000, 1.355, 0.049),
    (0.184, 0.008, 1.245, 0.052),   # biceps belly
    (0.196, 0.012, 1.150, 0.040),
]
FOREARM = [
    (0.202, 0.008, 1.108, 0.042),   # brachioradialis swell
    (0.208, 0.000, 1.000, 0.034),
    (0.212, -0.012, 0.905, 0.025),  # wrist
]
THERMAL = (0.222, -0.020, 0.868, 0.026, 0.040, 0.048)   # palm
THIGH = [
    (0.082, 0.005, 0.880, 0.092),
    (0.090, 0.004, 0.740, 0.083),
    (0.094, 0.010, 0.560, 0.063),
]
CALF = [
    (0.094, 0.008, 0.520, 0.056),
    (0.092, -0.004, 0.400, 0.055),  # calf belly
    (0.090, 0.006, 0.120, 0.031),
]
FOOT = (0.092, -0.055, 0.050, 0.040, 0.098, 0.038)
NECK = (0.000, 0.012, 1.478, 0.054, 0.050, 0.062)


def _rgb(hexstr: str):
    h = hexstr.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


def _mat(name: str, rgba, rough: float = 0.55, sss: float = 0.08):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgba, 1)
    bsdf.inputs["Roughness"].default_value = rough
    if sss and "Subsurface Weight" in bsdf.inputs:
        bsdf.inputs["Subsurface Weight"].default_value = sss
        bsdf.inputs["Subsurface Radius"].default_value = (0.12, 0.05, 0.03)
    return mat


# --------------------------------------------------------------------------- #
# geometry primitives: lofted profiles + spheres, unioned by a voxel remesh
# --------------------------------------------------------------------------- #
TORSO_PROFILE = [
    # z, rx, ry, (optional) y offset — the silhouette from hips to neck base
    (0.855, 0.112, 0.086, 0.004),
    (0.900, 0.136, 0.096, 0.006),
    (0.955, 0.140, 0.098, 0.004),
    (1.005, 0.132, 0.092, 0.000),
    (1.060, 0.127, 0.090, 0.000),
    (1.120, 0.127, 0.092, 0.002),
    (1.185, 0.140, 0.099, 0.004),
    (1.255, 0.154, 0.106, 0.006),
    (1.320, 0.159, 0.104, 0.004),
    (1.375, 0.150, 0.092, 0.000),
    (1.398, 0.120, 0.076, -0.004),
    (1.424, 0.082, 0.062, -0.004),
    (1.446, 0.062, 0.054, -0.004),
]

PEVIC_GLUTES = [
    # x, y, z, rx, ry, rz
    (0.070, -0.040, 0.905, 0.082, 0.072, 0.080),
]


def _join(objs, name: str):
    for ob in bpy.data.objects:
        ob.select_set(False)
    for ob in objs:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1:
        bpy.ops.object.join()
    body = bpy.context.object
    body.name = name
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return body


def loft(name: str, sections, n: int = 24):
    """Closed tube through elliptical rings; sections are (z, cx, cy, rx, ry)."""
    import bmesh

    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = []
    for (z, cx, cy, rx, ry) in sections:
        ring = []
        for i in range(n):
            a = math.tau * i / n
            ring.append(bm.verts.new((cx + math.cos(a) * rx, cy + math.sin(a) * ry, z)))
        rings.append(ring)
    for r0, r1 in zip(rings, rings[1:]):
        for i in range(n):
            bm.faces.new((r0[i], r0[(i + 1) % n], r1[(i + 1) % n], r1[i]))
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    return ob


def ellipsoid(name: str, loc, radii, rotation=None, segments: int = 24, rings: int = 16):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segments, ring_count=rings, radius=1.0, location=loc)
    ob = bpy.context.object
    ob.name = name
    ob.scale = radii
    if rotation:
        ob.rotation_euler = rotation
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return ob


def limb(name: str, a, b, r0: float, r1: float, bulge: float = 0.0, bulge_at: float = 0.35,
         flat: float = 1.0, n: int = 20, steps: int = 9):
    """Tapered tube from a to b, optionally with a muscle belly.

    `flat` squashes the section along the body's Y so a thigh is not a pipe.
    """
    a = Vector(a)
    b = Vector(b)
    axis = b - a
    length = axis.length
    sections = []
    for i in range(steps + 1):
        t = i / steps
        # smooth taper, plus a gaussian belly for biceps / calves / quads
        r = r0 + (r1 - r0) * (t ** 0.85)
        if bulge:
            r += bulge * math.exp(-((t - bulge_at) ** 2) / 0.035)
        sections.append((t * length, 0.0, 0.0, r, r * flat))
    ob = loft(name, sections, n=n)
    ob.rotation_mode = "QUATERNION"
    ob.rotation_quaternion = axis.to_track_quat("Z", "Y")
    ob.location = a
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    return ob


def build_flesh(name: str, p: dict):
    """One union of primitives; the remesh in refine() fuses it into skin."""
    limb_s = p["limb"]
    depth = p["depth"]
    shoulder_scale = p["shoulders"] / 0.425
    hip_scale = p["hips"] / 0.315

    torso_sections = []
    for (z, rx, ry, cy) in TORSO_PROFILE:
        wide = hip_scale if z < 1.02 else 1.0
        torso_sections.append((z, 0.0, cy, rx * wide, ry * depth))
    parts = [loft(f"torso_{name}", torso_sections, n=32)]

    for (x, y, z, rx, ry, rz) in PEVIC_GLUTES:
        for sx in (-1.0, 1.0):
            parts.append(ellipsoid(f"glute_{name}_{sx}", (sx * x * hip_scale, y * depth, z),
                                   (rx * limb_s, ry * depth, rz * limb_s)))

    # deltoids: the shape that separates a person from a mannequin
    for sx in (-1.0, 1.0):
        parts.append(ellipsoid(f"delt_{name}_{sx}", (sx * 0.148 * shoulder_scale, 0.002, 1.328),
                               (0.062 * limb_s, 0.062 * limb_s, 0.078 * limb_s),
                               rotation=(0.0, math.radians(14 * sx), 0.0)))
        # deltoid cap: the round top that reads as a shoulder from every angle
        parts.append(ellipsoid(f"deltcap_{name}_{sx}", (sx * 0.128 * shoulder_scale, -0.002, 1.392),
                               (0.040 * limb_s, 0.052 * limb_s, 0.036 * limb_s)))

    # clavicle shelf, so shoulders do not start abruptly
    for sx in (-1.0, 1.0):
        parts.append(ellipsoid(f"clav_{name}_{sx}", (sx * 0.088 * shoulder_scale, 0.010, 1.388),
                               (0.075, 0.050, 0.030), rotation=(0.0, math.radians(7 * sx), 0.0)))

    for sx in (-1.0, 1.0):
        shoulder = (sx * 0.150 * shoulder_scale, 0.0, 1.326)
        elbow = (sx * 0.186 * shoulder_scale, 0.014, 1.128)
        wrist = (sx * 0.206 * shoulder_scale, 0.022, 0.898)
        parts.append(limb(f"uparm_{name}_{sx}", shoulder, elbow,
                          0.053 * limb_s, 0.041 * limb_s, bulge=0.008 * limb_s, bulge_at=0.42, flat=0.94))
        parts.append(ellipsoid(f"elbow_{name}_{sx}", elbow, (0.043 * limb_s,) * 3))
        parts.append(limb(f"forearm_{name}_{sx}", elbow, wrist,
                          0.045 * limb_s, 0.026 * limb_s, bulge=0.007 * limb_s, bulge_at=0.28, flat=0.92))
        parts.append(_hand(name, sx, wrist, limb_s))

    for sx in (-1.0, 1.0):
        hip = (sx * 0.086 * hip_scale, 0.004, 0.905)
        knee = (sx * 0.094 * hip_scale, 0.006, 0.505)
        ankle = (sx * 0.090 * hip_scale, 0.004, 0.092)
        parts.append(limb(f"thigh_{name}_{sx}", hip, knee,
                          0.098 * limb_s, 0.059 * limb_s, bulge=0.010 * limb_s, bulge_at=0.30, flat=0.93))
        parts.append(ellipsoid(f"knee_{name}_{sx}", knee, (0.058 * limb_s, 0.055 * limb_s, 0.050 * limb_s)))
        parts.append(limb(f"calf_{name}_{sx}", knee, ankle,
                          0.057 * limb_s, 0.032 * limb_s, bulge=0.012 * limb_s, bulge_at=0.26, flat=0.88))
        parts.append(ellipsoid(f"ankle_{name}_{sx}", ankle, (0.033 * limb_s,) * 3))
        parts.append(_foot(name, sx, ankle, limb_s))

    # neck: from the ribcage up into the skull
    parts.append(limb(f"neck_{name}", (0.0, 0.002, 1.372), (0.0, 0.008, 1.500),
                      0.052 * limb_s, 0.046 * limb_s, flat=0.95, steps=4))

    return _join(parts, f"body_{name}")


def _hand(name: str, sx: float, wrist, limb_s: float):
    import bmesh

    parts = []
    palm_c = (wrist[0] + sx * 0.004, wrist[1] + 0.006, wrist[2] - 0.042)
    parts.append(ellipsoid(f"palm_{name}_{sx}", palm_c,
                           (0.022 * limb_s, 0.040 * limb_s, 0.047 * limb_s),
                           rotation=(math.radians(6), 0.0, math.radians(-4 * sx))))
    # four fingers, slightly splayed and curled
    for i in range(4):
        fx = palm_c[0] + sx * (i - 1.5) * 0.010
        fy = palm_c[1] - abs(i - 1.5) * 0.0035 + 0.004
        top = (fx, fy, palm_c[2] - 0.030)
        mid = (fx, fy + 0.007, palm_c[2] - 0.070)
        tip = (fx, fy + 0.020, palm_c[2] - 0.101 + abs(i - 1.5) * 0.004)
        length_scale = (1.0, 1.06, 1.04, 0.92)[i]
        parts.append(limb(f"f{i}_{name}_{sx}", top, mid, 0.0095 * limb_s, 0.0085 * limb_s, n=10, steps=3))
        parts.append(limb(f"f{i}b_{name}_{sx}", mid, tip, 0.0085 * limb_s, 0.0065 * limb_s, n=10, steps=3))
        del length_scale
    # thumb
    base = (palm_c[0] - sx * 0.020, palm_c[1] + 0.024, palm_c[2] + 0.006)
    thumb_tip = (palm_c[0] - sx * 0.030, palm_c[1] + 0.046, palm_c[2] - 0.030)
    parts.append(limb(f"thumb_{name}_{sx}", base, thumb_tip, 0.0115 * limb_s, 0.0085 * limb_s, n=10, steps=4))
    return _join(parts, f"hand_{name}_{sx}")


def _foot(name: str, sx: float, ankle, limb_s: float):
    heel = ellipsoid(f"heel_{name}_{sx}", (ankle[0], ankle[1] - 0.032, 0.042),
                     (0.034 * limb_s, 0.040 * limb_s, 0.042 * limb_s))
    # toes: a tapered wedge, so the foot is not a flipper
    ball = limb(f"ball_{name}_{sx}", (ankle[0], ankle[1] + 0.020, 0.040),
                (ankle[0], ankle[1] + 0.140, 0.026), 0.042 * limb_s, 0.017 * limb_s,
                flat=0.72, n=16, steps=5)
    instep = limb(f"instep_{name}_{sx}", (ankle[0], ankle[1] - 0.005, 0.095),
                  (ankle[0], ankle[1] + 0.060, 0.038), 0.036 * limb_s, 0.031 * limb_s, flat=1.2, n=14, steps=4)
    return _join([heel, ball, instep], f"foot_{name}_{sx}")


def refine(body, voxel: float = 0.008, target_faces: int = 15000):
    """Voxel remesh for even topology, relax the primitive seams, decimate.

    The decimation ratio is computed from the real face count so the GLB stays
    a web-sized asset instead of 3.5 MB of skin.
    """
    rem = body.modifiers.new("remesh", "REMESH")
    rem.mode = "VOXEL"
    rem.voxel_size = voxel
    rem.use_smooth_shade = True

    smooth = body.modifiers.new("relax", "SMOOTH")
    smooth.factor = 0.55
    smooth.iterations = 8

    bpy.ops.object.select_all(action="DESELECT")
    body.select_set(True)
    bpy.context.view_layer.objects.active = body
    bpy.ops.object.modifier_apply(modifier=rem.name)
    bpy.ops.object.modifier_apply(modifier=smooth.name)

    faces = len(body.data.polygons)
    dec = body.modifiers.new("decimate", "DECIMATE")
    dec.ratio = min(1.0, target_faces / max(1, faces))
    dec.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=dec.name)
    bpy.ops.object.shade_smooth()
    return body


def normalise(body, height: float):
    """The sculpt is authored in metres; stretch it to the cast height, soles on 0."""
    bpy.context.view_layer.update()
    zs = [(body.matrix_world @ Vector(c)).z for c in body.bound_box]
    lo, hi = min(zs), max(zs)
    span = max(1e-6, hi - lo)
    k = height / span
    body.scale = (k, k, k)
    bpy.ops.object.select_all(action="DESELECT")
    body.select_set(True)
    bpy.context.view_layer.objects.active = body
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bpy.context.view_layer.update()
    zs = [(body.matrix_world @ Vector(c)).z for c in body.bound_box]
    body.location.z -= min(zs)
    bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    return body


# --------------------------------------------------------------------------- #
# head, eyes, ears, hair — authored in head.py's unit space, then scaled down
# --------------------------------------------------------------------------- #
def _decimate(ob, target_faces: int):
    """Keep the exported head light enough for the web build."""
    faces = len(ob.data.polygons)
    if faces <= target_faces:
        return ob
    dec = ob.modifiers.new("decimate", "DECIMATE")
    dec.ratio = target_faces / faces
    dec.use_collapse_triangulate = True
    bpy.ops.object.select_all(action="DESELECT")
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.modifier_apply(modifier=dec.name)
    bpy.ops.object.shade_smooth()
    return ob


def attach_head(name: str, p: dict, neck_top: float, unit_scale: float):
    before = set(bpy.data.objects)
    head = headmod.build_head(name, p)
    skin = _mat(f"skin_{name}", _rgb(p["skin"]), rough=0.58, sss=0.10)
    head.data.materials.append(skin)   # eyes/ears copy the head material
    headmod.build_eyes(name, p, head)
    headmod.build_ears(name, p, head)
    _decimate(head, 6000)
    # every object the head builder made, whatever it named them
    parts = [ob for ob in bpy.data.objects if ob not in before]

    for ob in parts:
        if ob.type == "MESH" and not ob.data.materials:
            ob.data.materials.append(skin)

    root = bpy.data.objects.new(f"headroot_{name}", None)
    bpy.context.scene.collection.objects.link(root)
    for ob in parts:
        if ob.parent is None:
            ob.parent = root
    root.scale = (unit_scale,) * 3
    # skull centre sits ~0.5 head-heights above the neck top
    root.location = (0.0, 0.008, neck_top + unit_scale * 1.05)
    bpy.context.view_layer.update()
    return root, skin


def build_hair(name: str, p: dict, root, unit_scale: float):
    """Skull cap plus five flat fringe locks, all in the head's unit space."""
    import bmesh

    mat = _mat(f"hair_{name}", _rgb(HAIR.get(name, "#3a2b22")), rough=0.45)

    bpy.ops.mesh.primitive_uv_sphere_add(segments=72, ring_count=48, radius=1.0)
    cap = bpy.context.object
    cap.name = f"hair_{name}"
    bm = bmesh.new()
    bm.from_mesh(cap.data)
    kill = []
    for v in bm.verts:
        u = v.co
        if u.y > 0.25:
            # wavy hairline: the fringe hangs in teeth instead of a flat visor
            edge = 0.20 + 0.14 * math.cos(u.x * 6.2) + 0.03 * math.cos(u.x * 13.0)
            if u.z < edge:
                kill.append(v)
        elif u.z < -0.70:                  # nothing below the nape
            kill.append(v)
    bmesh.ops.delete(bm, geom=kill, context="VERTS")
    bm.to_mesh(cap.data)
    bm.free()
    cap.scale = (1.045, 1.055, 1.06)

    solid = cap.modifiers.new("solid", "SOLIDIFY")
    solid.thickness = 0.045
    solid.offset = 0.0
    bpy.ops.object.select_all(action="DESELECT")
    cap.select_set(True)
    bpy.context.view_layer.objects.active = cap
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bpy.ops.object.modifier_apply(modifier=solid.name)

    hair = _join([cap], f"hair_{name}")
    bpy.ops.object.shade_smooth()
    hair.data.materials.append(mat)
    hair.parent = root
    return hair


# --------------------------------------------------------------------------- #
# scene / render
# --------------------------------------------------------------------------- #
def setup_stage(samples: int = 32, res: int = 720):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.render.resolution_x = res
    scene.render.resolution_y = int(res * 1.35)
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.exposure = -0.35
    scene.render.film_transparent = False

    world = bpy.data.worlds.new("w")
    world.use_nodes = True
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.16, 0.18, 0.22, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
    scene.world = world

    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 85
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
        ob = bpy.data.objects.new(lname, light)
        ob.location = loc
        ob.rotation_euler = tuple(math.radians(a) for a in rot)
        scene.collection.objects.link(ob)

    # floor so the model is not floating in the void
    bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, 0))
    floor = bpy.context.object
    floor.name = "floor"
    floor.data.materials.append(_mat("floor", (0.22, 0.24, 0.27), rough=0.9))
    return cam, target


def render_figure(cam, out_dir: str, name: str, views=(0, 40, 90), dist: float = 4.6, aim_z: float = 1.02):
    os.makedirs(out_dir, exist_ok=True)
    out = []
    for v in views:
        yaw = math.radians(v)
        cam.location = (math.sin(yaw) * dist, math.cos(yaw) * dist, aim_z)
        bpy.context.view_layer.update()
        path = os.path.join(out_dir, f"body-{name}-{v:03d}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        out.append(path)
    return out


def export_glb(path: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    for name in ("cam", "key", "fill", "rim", "target", "floor"):
        ob = bpy.data.objects.get(name)
        if ob:
            bpy.data.objects.remove(ob, do_unlink=True)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", export_apply=True, export_yup=True)
    return path


def make_character(name: str, resolution: float = 0.0085, target_faces: int = 14000):
    p = BODY[name]
    clean_scene(bpy)
    body = build_flesh(name, p)
    refine(body, voxel=resolution, target_faces=target_faces)
    # the flesh sculpt ends at the neck (1.50 m of a 1.74 m figure), so that is
    # what has to be scaled — normalising to the full height used to stretch the
    # torso 16% and swallow the head
    neck_top = p["height"] * 0.862
    body = normalise(body, neck_top)
    body.data.materials.append(_mat(f"skin_{name}", _rgb(headmod.CAST[name]["skin"]), rough=0.58, sss=0.10))

    root, _ = attach_head(name, headmod.CAST[name], neck_top, unit_scale=p["height"] * 0.0612)
    build_hair(name, headmod.CAST[name], root, unit_scale=p["height"] * 0.0612)

    if os.environ.get("BODY_DEBUG"):
        bpy.context.view_layer.update()
        for ob in sorted(bpy.data.objects, key=lambda o: o.name):
            if ob.type != "MESH":
                continue
            pts = [ob.matrix_world @ Vector(c) for c in ob.bound_box]
            lo = Vector((min(v.x for v in pts), min(v.y for v in pts), min(v.z for v in pts)))
            hi = Vector((max(v.x for v in pts), max(v.y for v in pts), max(v.z for v in pts)))
            print(f"  {ob.name:22s} z {lo.z:5.2f}..{hi.z:5.2f}  x ±{hi.x:5.2f}  verts {len(ob.data.vertices)}")

    stats = {
        "verts": sum(len(o.data.vertices) for o in bpy.data.objects if o.type == "MESH"),
        "faces": sum(len(o.data.polygons) for o in bpy.data.objects if o.type == "MESH"),
    }
    return p, stats


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="kai")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--render", default="")
    ap.add_argument("--glb", default="")
    ap.add_argument("--samples", type=int, default=28)
    ap.add_argument("--res", type=int, default=560)
    ap.add_argument("--views", default="0,40,90")
    ap.add_argument("--voxel", type=float, default=0.0085)
    ap.add_argument("--faces", type=int, default=14000, help="decimation target")
    ap.add_argument("--closeup", action="store_true", help="frame the head and shoulders")
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    if args.list:
        print(" ".join(BODY))
        return 0

    names = list(BODY) if args.all else [args.char]
    views = tuple(int(v) for v in args.views.split(",") if v.strip())
    for name in names:
        p, stats = make_character(name, args.voxel, args.faces)
        print(f"[{name}] body {p['height']} m — {stats['verts']} verts / {stats['faces']} faces")
        if args.render:
            cam, target = setup_stage(samples=args.samples, res=args.res)
            dist = 4.6
            if args.closeup:
                target.location = (0.0, 0.0, 1.56)
                cam.data.lens = 110
                dist = 1.5
            for path in render_figure(cam, args.render, name, views, dist=dist, aim_z=1.56 if args.closeup else 1.02):
                print(f"[{name}] render {os.path.getsize(path) // 1024} KB -> {path}")
        if args.glb:
            out = export_glb(os.path.join(args.glb, f"body-{name}.glb"))
            print(f"[{name}] glb {os.path.getsize(out) // 1024} KB -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
