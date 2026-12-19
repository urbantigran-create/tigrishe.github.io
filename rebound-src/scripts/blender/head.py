"""Parametric head sculpting for the Rebound cast (headless Blender + Cycles CPU).

Usage (from rebound-src):
    python3 scripts/blender/head.py --list
    python3 scripts/blender/head.py --char noah --render preview/blender
    python3 scripts/blender/head.py --all --render preview/blender --glb public/assets/models

Why this file exists: in-game faces are assembled from spheres in TypeScript,
which is why they read as capsules with painted eyes. Here the skull is a real
mesh — cranium, brow ridge, eye sockets, cheekbones, nose bridge, lips, jaw and
chin are sculpted by displacing a sphere surface, then smoothed. Eyes are sunk
into the sockets behind eyelid shells, so the opening is an almond, not a circle.
"""

from __future__ import annotations

import argparse
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from blender_env import boot, clean_scene  # noqa: E402

bpy = boot()
from mathutils import Vector  # noqa: E402  (needs bpy first)


# --------------------------------------------------------------------------- #
# cast parameters (canon skin tones / eye colours from the webtoon)
# --------------------------------------------------------------------------- #
CAST = {
    "noah": dict(  # class president: even features, medium-light skin
        skin="#e8b79a", width=0.840, depth=0.975, height=1.070, jaw=0.30, chin=0.072,
        brow=0.036, socket=0.086, nose=0.190, cheek=0.024, lips=0.040,
        eye_rgb="#71838f", eye=0.176, ear=1.0,
    ),
    "kai": dict(  # flirty photographer, lighter and a touch narrower
        skin="#f0c6a8", width=0.850, depth=0.975, height=1.105, jaw=0.44, chin=0.058,
        brow=0.028, socket=0.088, nose=0.150, cheek=0.018, lips=0.026,
        eye_rgb="#2d3f57", eye=0.156, ear=1.0,
    ),
    "chips": dict(  # rounder skull, broader nose, full mouth
        skin="#a9714f", width=0.885, depth=1.00, height=1.085, jaw=0.38, chin=0.058,
        brow=0.038, socket=0.092, nose=0.175, cheek=0.024, lips=0.036,
        eye_rgb="#8a5a1e", eye=0.158, ear=1.0,
    ),
    "mimi": dict(  # smallest jaw, high cheekbones
        skin="#f3d3bd", width=0.835, depth=0.955, height=1.085, jaw=0.47, chin=0.050,
        brow=0.024, socket=0.088, nose=0.140, cheek=0.022, lips=0.030,
        eye_rgb="#3f6b45", eye=0.160, ear=1.0,
    ),
    "van": dict(  # basketball player: broad, square
        skin="#e9c0a3", width=0.905, depth=1.005, height=1.105, jaw=0.34, chin=0.080,
        brow=0.044, socket=0.086, nose=0.165, cheek=0.020, lips=0.026,
        eye_rgb="#4a6f93", eye=0.152, ear=1.0,
    ),
    "dawn": dict(  # newspaper club: dark skin, strong nose
        skin="#6f4630", width=0.870, depth=0.995, height=1.09, jaw=0.40, chin=0.070,
        brow=0.036, socket=0.090, nose=0.180, cheek=0.024, lips=0.038,
        eye_rgb="#3a2a20", eye=0.156, ear=1.0,
    ),
    "bon": dict(  # chips' sister: same skull, softened
        skin="#b27c58", width=0.850, depth=0.975, height=1.085, jaw=0.45, chin=0.055,
        brow=0.028, socket=0.088, nose=0.155, cheek=0.022, lips=0.032,
        eye_rgb="#7a4a20", eye=0.158, ear=1.0,
    ),
}

EYE_U = Vector((0.330, 0.932, 0.135))   # unit-sphere direction of the eye centre
BROW_U = Vector((0.305, 0.895, 0.325))


# --------------------------------------------------------------------------- #
# math helpers
# --------------------------------------------------------------------------- #
def _sstep(a: float, b: float, x: float) -> float:
    t = (x - a) / (b - a)
    t = 0.0 if t < 0 else (1.0 if t > 1 else t)
    return t * t * (3.0 - 2.0 * t)


def _gauss(x: float, s: float) -> float:
    return math.exp(-(x * x) / (2.0 * s * s))


def _hex_rgb(value: str) -> tuple[float, float, float]:
    value = value.lstrip("#")
    srgb = [int(value[i : i + 2], 16) / 255.0 for i in (0, 2, 4)]
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in srgb)


# --------------------------------------------------------------------------- #
# skull
# --------------------------------------------------------------------------- #
def _deform(u: Vector, p: dict) -> Vector:
    """Unit sphere point -> head surface point. Front of the face is +Y."""
    x, y, z = u.x * p["width"], u.y * p["depth"], u.z * p["height"]
    front = _sstep(0.05, 0.72, u.y)

    # occiput is flatter than the forehead, temples pinch slightly
    if y < 0:
        y *= 0.92
    # crown tapers in — a bare sphere reads as an egg
    crown = _sstep(0.35, 1.0, u.z)
    x *= 1.0 - 0.16 * crown ** 1.5
    y *= 1.0 - 0.10 * crown ** 1.5
    # the face is a plane-ish front, not a bulge
    face_flat = _sstep(0.30, 0.95, u.y) * (1.0 - _sstep(0.55, 1.0, u.z))
    y -= 0.045 * face_flat * (1.0 - _gauss(u.x, 0.30))
    x *= 1.0 - 0.05 * _gauss(u.z - 0.42, 0.22) * (1.0 - _sstep(-0.2, 0.5, u.y))

    # jaw: taper, but keep the gonial corner (no cone chin)
    down = _sstep(0.00, 1.0, -u.z)
    corner = _gauss(u.x, 0.60) * _gauss(u.z + 0.42, 0.16)
    x *= 1.0 - p["jaw"] * 0.78 * down ** 1.7 + 0.085 * corner
    # jawline swings forward under the mouth
    y += 0.050 * down * _sstep(-0.1, 0.55, u.y)

    # chin
    chin = _gauss(u.z + 0.64, 0.16) * _gauss(u.x, 0.30) * front
    y += p["chin"] * chin
    z -= 0.015 * chin

    # brow ridge, then the forehead falling away above it
    y += p["brow"] * _gauss(u.z - 0.14, 0.085) * _gauss(u.x, 0.52) * front
    y -= 0.035 * _gauss(u.z - 0.58, 0.17) * front

    # eye sockets: two recesses with a soft lower rim
    for sx in (-1.0, 1.0):
        f = (
            _gauss(u.x - sx * EYE_U.x, 0.150)
            * _gauss(u.y - EYE_U.y, 0.40)
            * _gauss(u.z - EYE_U.z, 0.125)
        )
        y -= p["socket"] * f

    # nose: bridge, tip, wings — and the philtrum under it
    bridge = _gauss(u.x, 0.085) * _gauss(u.z - 0.055, 0.19) * _sstep(0.25, 0.85, u.y)
    tip = _gauss(u.x, 0.120) * _gauss(u.z + 0.115, 0.058) * _sstep(0.45, 0.95, u.y)
    nose = p["nose"] * bridge + p["nose"] * 0.45 * tip
    for sx in (-1.0, 1.0):
        nose += p["nose"] * 0.22 * (
            _gauss(u.x - sx * 0.100, 0.050)
            * _gauss(u.z + 0.170, 0.046)
            * _sstep(0.5, 0.95, u.y)
        )
    y += nose
    y -= 0.014 * _gauss(u.z + 0.262, 0.020) * _gauss(u.x, 0.042) * _sstep(0.5, 0.9, u.y)

    # jawline groove running from the ear to the chin
    for sx in (-1.0, 1.0):
        jaw_line = (
            _gauss(u.z + 0.47, 0.055)
            * _sstep(0.25, 0.75, abs(u.x))
            * _sstep(-0.35, 0.35, u.y)
        )
        y -= 0.018 * jaw_line
        z += 0.010 * jaw_line

    # hollow under the cheekbone, and a defined jaw angle behind it
    for sx in (-1.0, 1.0):
        hollow = (
            _gauss(u.x - sx * 0.55, 0.16)
            * _gauss(u.z + 0.26, 0.13)
            * _sstep(0.15, 0.75, u.y)
        )
        y -= 0.030 * hollow
        x -= sx * 0.020 * hollow

    # cheekbones, pushed out along the surface normal
    norm = Vector((x, y, z)).normalized()
    for sx in (-1.0, 1.0):
        f = (
            _gauss(u.x - sx * 0.50, 0.17)
            * _gauss(u.y - 0.50, 0.30)
            * _gauss(u.z + 0.05, 0.17)
        )
        d = p["cheek"] * f
        x += norm.x * d
        y += norm.y * d
        z += norm.z * d

    # mouth: upper and lower lip volumes with a groove between them
    lip_hi = _gauss(u.z + 0.300, 0.042) * _gauss(u.x, 0.185) * _sstep(0.25, 0.85, u.y)
    lip_lo = _gauss(u.z + 0.372, 0.045) * _gauss(u.x, 0.175) * _sstep(0.25, 0.85, u.y)
    y += p["lips"] * 1.30 * (lip_hi + 0.9 * lip_lo)
    y -= 0.034 * _gauss(u.z + 0.336, 0.016) * _gauss(u.x, 0.165) * _sstep(0.45, 0.90, u.y)

    return Vector((x, y, z))


def surface(p: dict, u: Vector) -> Vector:
    return _deform(Vector(u).normalized(), p)


def build_head(name: str, p: dict):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128, ring_count=96, radius=1.0)
    head = bpy.context.object
    head.name = f"head_{name}"
    for vert in head.data.vertices:
        vert.co = _deform(vert.co.copy(), p)

    sub = head.modifiers.new("smooth", "SUBSURF")
    sub.levels = 1
    sub.render_levels = 1
    relax = head.modifiers.new("relax", "SMOOTH")
    relax.factor = 0.30
    relax.iterations = 1
    bpy.ops.object.shade_smooth()
    return head


# --------------------------------------------------------------------------- #
# eyes: ball + iris + two eyelid shells that leave an almond opening
# --------------------------------------------------------------------------- #
def _mat(name: str, rgba, rough: float = 0.5, sss: float = 0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgba, 1)
    bsdf.inputs["Roughness"].default_value = rough
    if sss and "Subsurface Weight" in bsdf.inputs:
        bsdf.inputs["Subsurface Weight"].default_value = sss
        bsdf.inputs["Subsurface Radius"].default_value = (0.12, 0.05, 0.03)
    return mat


def _band(name: str, centre: Vector, radius: float, phi_max: float,
          theta_from, theta_to, mat, thick: float = 0.008, seg: int = 48, rings: int = 6):
    """Spherical band around the eyeball: the building block of eyelids.

    theta_from/theta_to are callables of the normalised horizontal position
    t in [-1, 1], so the opening can have an almond (pointed) shape.
    """
    import bmesh

    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    grid = []
    for i in range(seg + 1):
        t = -1.0 + 2.0 * i / seg
        phi = t * phi_max
        a, b = theta_from(t), theta_to(t)
        row = []
        for j in range(rings + 1):
            k = j / rings
            th = a + (b - a) * k
            d = Vector((math.sin(phi) * math.cos(th), math.cos(phi) * math.cos(th), math.sin(th)))
            row.append(bm.verts.new(centre + d * radius))
        grid.append(row)
    for i in range(seg):
        for j in range(rings):
            bm.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]))
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    sol = ob.modifiers.new("thick", "SOLIDIFY")
    sol.thickness = thick
    sol.offset = 0.0
    me.materials.append(mat)
    for poly in me.polygons:
        poly.use_smooth = True
    return ob


def build_eyes(name: str, p: dict, head):
    r = p["eye"]
    skin = head.data.materials[0]
    white = _mat(f"eye_white_{name}", (0.90, 0.885, 0.87), rough=0.20)
    iris_mat = _mat(f"iris_{name}", _hex_rgb(p["eye_rgb"]), rough=0.14)
    lash = _mat(f"lash_{name}", (0.045, 0.035, 0.035), rough=0.55)

    eye_surf = surface(p, EYE_U)
    brow_surf = surface(p, BROW_U)
    phi_max = 1.24          # half-width of the eye in radians
    open_up, open_lo = 0.50, 0.36   # almond opening, radians at the centre

    def edge(t):           # pointed corners, round middle
        return max(0.0, 1.0 - abs(t) ** 1.7)

    for sx in (-1.0, 1.0):
        centre = Vector((sx * eye_surf.x, eye_surf.y - r * 0.92, eye_surf.z))

        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=32, radius=r)
        ball = bpy.context.object
        ball.name = f"eyeball_{name}_{int(sx)}"
        ball.scale = (1.0, 0.95, 1.0)
        ball.location = centre
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        ball.data.materials.append(white)
        bpy.ops.object.shade_smooth()

        # iris + pupil, sitting on the ball surface
        for label, rad, mat, push in (
            ("iris", r * 0.42, iris_mat, 0.90),
            ("pupil", r * 0.19, lash, 0.955),
        ):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=rad)
            disc = bpy.context.object
            disc.name = f"{label}_{name}_{int(sx)}"
            disc.scale = (1.0, 0.22, 1.0)
            disc.location = (centre.x, centre.y + r * push, centre.z)
            bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
            disc.data.materials.append(mat)
            bpy.ops.object.shade_smooth()

        # eyelids: two bands that meet the almond edge exactly
        _band(f"lid_up_{name}_{int(sx)}", centre, r * 1.035, phi_max,
              theta_from=lambda t: open_up * edge(t),
              theta_to=lambda t: 1.30,
              mat=skin, thick=0.010)
        _band(f"lid_lo_{name}_{int(sx)}", centre, r * 1.030, phi_max,
              theta_from=lambda t: -1.15,
              theta_to=lambda t: -open_lo * edge(t),
              mat=skin, thick=0.010)
        # lash line along the upper edge
        _band(f"lash_{name}_{int(sx)}", centre, r * 1.045, phi_max,
              theta_from=lambda t: open_up * edge(t),
              theta_to=lambda t: open_up * edge(t) + 0.055,
              mat=lash, thick=0.004, rings=2)

        # eyebrow on the brow ridge
        bpy.ops.mesh.primitive_cube_add(size=1.0)
        brow = bpy.context.object
        brow.name = f"brow_{name}_{int(sx)}"
        brow.scale = (r * 1.18, 0.022, 0.015)
        brow.location = (sx * brow_surf.x, brow_surf.y + 0.002, brow_surf.z)
        brow.rotation_euler = (0.0, math.radians(6 * sx), math.radians(-9 * sx))
        sub = brow.modifiers.new("smooth", "SUBSURF")
        sub.levels = 2
        brow.data.materials.append(lash)
        bpy.ops.object.shade_smooth()


def build_ears(name: str, p: dict, head):
    """Flattened ellipsoids + a rim, so the 3/4 view has a silhouette."""
    skin = head.data.materials[0]
    for sx in (-1.0, 1.0):
        side = surface(p, Vector((sx * 0.95, -0.15, 0.05)))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=28, radius=1.0)
        ear = bpy.context.object
        ear.name = f"ear_{name}_{int(sx)}"
        ear.scale = (0.050, 0.175, 0.285)
        ear.location = (side.x + sx * 0.020, side.y - 0.05, side.z - 0.03)
        ear.rotation_euler = (math.radians(6), 0.0, math.radians(-14 * sx))
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        ear.data.materials.append(skin)
        bpy.ops.object.shade_smooth()

        # helix: a thin torus arc along the outer rim
        bpy.ops.mesh.primitive_torus_add(
            major_radius=0.155, minor_radius=0.022,
            major_segments=36, minor_segments=8,
        )
        helix = bpy.context.object
        helix.name = f"helix_{name}_{int(sx)}"
        helix.scale = (1.0, 1.10, 1.45)
        helix.location = (side.x + sx * 0.042, side.y - 0.045, side.z - 0.02)
        helix.rotation_euler = (0.0, math.radians(90), 0.0)
        helix.data.materials.append(skin)
        bpy.ops.object.shade_smooth()


def build_neck(name: str, p: dict, head):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=0.34, depth=0.70)
    neck = bpy.context.object
    neck.name = f"neck_{name}"
    neck.location = (0.0, -0.03, -1.02)
    neck.scale = (0.95, 0.92, 1.0)
    neck.data.materials.append(head.data.materials[0])
    sub = neck.modifiers.new("smooth", "SUBSURF")
    sub.levels = 2
    bpy.ops.object.shade_smooth()
    return neck


# --------------------------------------------------------------------------- #
# scene / render
# --------------------------------------------------------------------------- #
def stage_lights():
    for name, energy, size, loc, rot in (
        ("key", 190, 2.2, (1.7, 2.4, 2.2), (50, 0, 150)),
        ("fill", 55, 3.0, (-2.3, 1.6, 0.6), (75, 0, 235)),
        ("rim", 130, 1.6, (-1.0, -2.4, 2.0), (118, 0, 20)),
    ):
        light = bpy.data.lights.new(name, "AREA")
        light.energy = energy
        light.size = size
        ob = bpy.data.objects.new(name, light)
        ob.location = loc
        ob.rotation_euler = tuple(math.radians(a) for a in rot)
        bpy.context.scene.collection.objects.link(ob)


def setup_render(samples: int = 40, res: int = 640):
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
    world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.05, 0.06, 0.08, 1)
    world.node_tree.nodes["Background"].inputs["Strength"].default_value = 1.0
    scene.world = world

    cam_data = bpy.data.cameras.new("cam")
    cam_data.lens = 80
    cam = bpy.data.objects.new("cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam

    target = bpy.data.objects.new("target", None)
    target.location = (0.0, 0.0, 0.05)
    scene.collection.objects.link(target)
    track = cam.constraints.new("TRACK_TO")
    track.target = target
    track.track_axis = "TRACK_NEGATIVE_Z"
    track.up_axis = "UP_Y"
    return cam


def aim(cam, yaw_deg: float, dist: float = 5.2, height: float = 0.25):
    yaw = math.radians(yaw_deg)
    cam.location = (math.sin(yaw) * dist, math.cos(yaw) * dist, height)
    bpy.context.view_layer.update()


def render_views(cam, out_dir: str, name: str, views=(0, 35, 90)):
    os.makedirs(out_dir, exist_ok=True)
    paths = []
    for v in views:
        aim(cam, v)
        path = os.path.join(out_dir, f"head-{name}-{v:03d}.png")
        bpy.context.scene.render.filepath = path
        bpy.ops.render.render(write_still=True)
        paths.append(path)
    return paths


def export_glb(path: str, drop=("cam", "key", "fill", "rim", "target")):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    for name in drop:
        ob = bpy.data.objects.get(name)
        if ob:
            bpy.data.objects.remove(ob, do_unlink=True)
    bpy.ops.export_scene.gltf(
        filepath=path, export_format="GLB", export_apply=True, export_yup=True
    )
    return path


def make_character(name: str):
    p = CAST[name]
    clean_scene(bpy)
    head = build_head(name, p)
    head.data.materials.append(
        _mat(f"skin_{name}", _hex_rgb(p["skin"]), rough=0.58, sss=0.10)
    )
    build_eyes(name, p, head)
    build_ears(name, p, head)
    build_neck(name, p, head)
    return p


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--char", default="noah")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--render", default="")
    ap.add_argument("--glb", default="")
    ap.add_argument("--samples", type=int, default=40)
    ap.add_argument("--res", type=int, default=640)
    ap.add_argument("--views", default="0,35,90")
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else sys.argv[1:]
    args = ap.parse_args(argv)

    if args.list:
        print(" ".join(CAST))
        return 0

    names = list(CAST) if args.all else [args.char]
    views = tuple(int(v) for v in args.views.split(",") if v.strip())
    for name in names:
        make_character(name)
        print(f"[{name}] mesh built")
        if args.render:
            cam = setup_render(samples=args.samples, res=args.res)
            stage_lights()
            for path in render_views(cam, args.render, name, views):
                print(f"[{name}] render {os.path.getsize(path) // 1024} KB -> {path}")
        if args.glb:
            out = export_glb(os.path.join(args.glb, f"head-{name}.glb"))
            print(f"[{name}] glb {os.path.getsize(out) // 1024} KB -> {out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
