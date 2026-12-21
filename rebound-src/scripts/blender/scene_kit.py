"""Студия для рендеров персонажей: фон, свет, камера, рендер, композ.

Зачем отдельный модуль. В `anime_head.py` сцена собиралась «на глазок»: три лампы
с произвольными координатами, `Standard` view transform, мир-заливка и никакого
фона. По конспекту `docs/BLENDER-SCENE.md` портрет держится на пяти вещах —
направление ключа, размер ламп, контровой, блик в глазу и отдельная подсветка
фона, — поэтому сцена собрана один раз здесь и переиспользуется.

Что умеет:
  * `make_cyc_wall` — бесшовная циклорама (пол → скругление → стена) как единая
    сетка, без линии стыка и без модификаторов;
  * `studio_lights` — key / fill / rim (+ опционально eye light), ставятся по
    сферическим координатам вокруг цели, каждая лампа с `TRACK_TO`;
  * `world_gradient` — вертикальный градиент мира, отдельно «что видит камера»
    (через Light Path → Is Camera Ray) и «что освещает сцену»;
  * `setup_camera` — 85 мм, DOF на объекте, уровень глаз;
  * `setup_cycles` — адаптивные сэмплы, денойз, лимит отскоков, AgX;
  * `add_bloom` — композ в 5.0 через `scene.compositing_node_group` (Glare +
    виньетка + зерно), с молчаливым пропуском, если узлов нет;
  * `orbit` — постановка камеры по дуге для листов 0/35/90.

Единицы — метры и ватты, как в реальности: параметры подобраны под объект
размером с голову (0.25 м). Для другой высоты передавайте `scale`.
"""

from __future__ import annotations

import math
import os

# --- настройки по умолчанию ------------------------------------------------- #
# Азимут/элевация в градусах: 0° — прямо перед моделью (со стороны камеры),
# положительный азимут — вправо от камеры, элевация — вверх.
STUDIO = {
    "key": dict(energy=6.5, size=0.50, azimuth=-46.0, elevation=30.0, distance=1.10,
                color=(1.0, 0.955, 0.900), shape="RECTANGLE", ratio=1.30, shadow=True),
    "fill": dict(energy=2.5, size=1.10, azimuth=55.0, elevation=4.0, distance=1.85,
                 color=(0.88, 0.935, 1.0), shape="RECTANGLE", ratio=1.0, shadow=False),
    "rim": dict(energy=8.0, size=0.30, azimuth=150.0, elevation=30.0, distance=0.80,
                color=(0.84, 0.92, 1.0), shape="DISK", ratio=1.0, shadow=True),
    "eye": dict(energy=0.05, size=0.05, azimuth=-8.0, elevation=9.0, distance=0.55,
                color=(1.0, 1.0, 1.0), shape="DISK", ratio=1.0, shadow=False),
}

BACKDROP = dict(color=(0.52, 0.525, 0.545), roughness=0.62, width=3.2, depth=3.2,
                fillet=1.15, wall_height=2.4, behind=1.60)


# --------------------------------------------------------------------------- #
# вспомогательное
# --------------------------------------------------------------------------- #
STUDIO_COLLECTION = "STUDIO"


def studio_collection(bpy):
    """Отдельная коллекция под весь свет/фон/камеру.

    Нужна, чтобы `build_studio` можно было вызывать повторно: старую студию
    сносим целиком, а сетку персонажа не трогаем.
    """
    col = bpy.data.collections.get(STUDIO_COLLECTION)
    if col is None:
        col = bpy.data.collections.new(STUDIO_COLLECTION)
        bpy.context.scene.collection.children.link(col)
    return col


def clear_studio(bpy):
    """Удалить предыдущую студию (объекты и мир)."""
    col = bpy.data.collections.get(STUDIO_COLLECTION)
    if col is not None:
        for ob in list(col.objects):
            data = ob.data
            bpy.data.objects.remove(ob, do_unlink=True)
            if data is not None and getattr(data, "users", 0) == 0:
                if isinstance(data, bpy.types.Light):
                    bpy.data.lights.remove(data)
                elif isinstance(data, bpy.types.Camera):
                    bpy.data.cameras.remove(data)
                elif isinstance(data, bpy.types.Mesh):
                    bpy.data.meshes.remove(data)
        bpy.data.collections.remove(col)
    for world in list(bpy.data.worlds):
        if world.name.startswith("studio_world"):
            bpy.data.worlds.remove(world)
    group = bpy.data.node_groups.get("comp")
    if group is not None:
        bpy.data.node_groups.remove(group)
    subject_col = bpy.data.collections.get("SUBJECT")
    if subject_col is not None:
        for ob in list(subject_col.objects):
            for expo in list(ob.users_collection):
                expo.objects.unlink(ob)
            bpy.context.scene.collection.objects.link(ob)
        bpy.data.collections.remove(subject_col)


def subject_meshes(bpy):
    """Все меши сцены, кроме студии (фон/лампы/камера).

    Список нужен для light linking и для экспорта. Фон исключаем обязательно:
    иначе после `clear_studio` в списке остаются «мёртвые» ссылки на циклораму.
    """
    studio = bpy.data.collections.get(STUDIO_COLLECTION)
    skip = set(studio.objects) if studio is not None else set()
    out = []
    for ob in bpy.context.scene.objects:
        if ob.type != "MESH" or ob in skip:
            continue
        out.append(ob)
    return out


def _link(bpy, ob, collection=None):
    (collection or studio_collection(bpy)).objects.link(ob)
    return ob


def _mesh_from_grid(bpy, name, verts, faces, material=None, smooth=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.validate()
    if material is not None:
        me.materials.append(material)
    if smooth:
        me.shade_smooth()
    ob = bpy.data.objects.new(name, me)
    return _link(bpy, ob)


def _principled(bpy, name, rgb, roughness=0.6, metallic=0.0):
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    return mat


def light_link(light_obj, receiver=None, blocker=None):
    """Light Linking: ограничить, кого лампа освещает и чей силуэт она «видит».

    Живёт на объекте лампы (`object.light_linking`), а не на данных света.
    Нужен ровно для контрового: он должен обводить персонажа, но не заливать фон
    (иначе светлая циклорама переотражает свет на всё лицо).
    """
    try:
        ll = light_obj.light_linking
    except AttributeError:
        return False
    if receiver is not None:
        ll.receiver_collection = receiver
    if blocker is not None:
        ll.blocker_collection = blocker
    return True


def _track(ob, target):
    con = ob.constraints.new("TRACK_TO")
    con.target = target
    con.track_axis = "TRACK_NEGATIVE_Z"
    con.up_axis = "UP_Y"
    return con


# --------------------------------------------------------------------------- #
# фон
# --------------------------------------------------------------------------- #
def make_cyc_wall(bpy, center=(0.0, 0.0, 0.0), ground_z=0.0, cfg=None):
    """Бесшовная циклорама: пол, скругление радиусом `fillet`, стена.

    Строим профиль в плоскости (y, z) и тянем его по x — так получается одна
    сетка без модификаторов и без шва «пол/стена», который видно на рендере.

    `ground_z` — высота пола. Для портрета головы это НЕ центр головы, а уровень
    ниже бюста: иначе пол проходит через лицо (проверено на рендере).
    """
    c = dict(BACKDROP)
    c.update(cfg or {})
    w = c["width"] * 0.5
    near = -c["depth"] * 0.62
    floor_front = center[1] + near
    corner_y = center[1] + c["behind"]
    fillet = c["fillet"]
    floor_z = ground_z
    wall_top = ground_z + c["wall_height"]

    profile = []
    steps_floor = 4
    for i in range(steps_floor):
        profile.append((floor_front + (corner_y - floor_front) * i / steps_floor, floor_z))
    steps_arc = 14
    for i in range(steps_arc + 1):
        a = math.radians(90.0 * i / steps_arc)
        profile.append((corner_y + fillet * math.sin(a), floor_z + fillet * (1.0 - math.cos(a))))
    steps_wall = 5
    for i in range(1, steps_wall + 1):
        profile.append((corner_y + fillet, floor_z + fillet + (wall_top - floor_z - fillet) * i / steps_wall))

    xs = [-w, -w * 0.5, 0.0, w * 0.5, w]
    verts = []
    for x in xs:
        for (y, z) in profile:
            verts.append((center[0] + x, y, z))
    n = len(profile)
    faces = []
    for i in range(len(xs) - 1):
        for j in range(n - 1):
            a = i * n + j
            faces.append((a, a + 1, a + n + 1, a + n))
    mat = _principled(bpy, "backdrop", c["color"], roughness=c["roughness"])
    return _mesh_from_grid(bpy, "cyclorama", verts, faces, mat)


# --------------------------------------------------------------------------- #
# свет
# --------------------------------------------------------------------------- #
def _place(obj, center, azimuth, elevation, distance):
    az = math.radians(azimuth)
    el = math.radians(elevation)
    obj.location = (
        center[0] + distance * math.cos(el) * math.sin(az),
        center[1] - distance * math.cos(el) * math.cos(az),
        center[2] + distance * math.sin(el),
    )
    return obj


def studio_lights(bpy, target, center=(0.0, 0.0, 0.0), scale=1.0, preset=None,
                  eye_light=False, rim_only=False, subject=None):
    """Key / fill / rim (+ eye light) вокруг цели.

    Eye light по умолчанию выключен: у наших персонажей блики нарисованы в карте
    глаза, и лампа-блик их только дублирует. Включайте, когда глаза «стеклянные».

    `scale` — отношение размера сцены к голове (0.235 м). Все расстояния и
    размеры ламп умножаются на него, мощности — на квадрат: освещённость падает
    как 1/d², поэтому при увеличении сцены в k раз мощность надо умножить на k².
    """
    lights = {}
    specs = dict(STUDIO)
    for name, over in (preset or {}).items():
        specs[name].update(over)

    dims = ["key", "fill", "rim"] if not rim_only else ["rim"]
    if eye_light:
        dims = dims + ["eye"]

    for name in dims:
        spec = specs[name]
        if "energy" not in spec:
            continue
        data = bpy.data.lights.new(name, "AREA")
        data.energy = spec["energy"] * (scale ** 2)
        data.color = spec["color"]
        data.shape = spec["shape"]
        if spec["shape"] == "RECTANGLE":
            data.size = spec["size"] * scale
            data.size_y = spec["size"] * spec["ratio"] * scale
        else:
            data.size = spec["size"] * scale
        data.use_shadow = spec["shadow"]
        ob = _link(bpy, bpy.data.objects.new(name, data))
        _place(ob, center, spec["azimuth"], spec["elevation"], spec["distance"] * scale)
        _track(ob, target)
        if subject is not None and name in ("rim", "fill"):
            # фил и контровой работают только по персонажу: фон светит key + фоновая
            light_link(ob, receiver=subject, blocker=subject)
        lights[name] = ob
    return lights


def world_gradient(bpy, top=(0.20, 0.23, 0.30), bottom=(0.045, 0.05, 0.06),
                   strength=0.30, camera_strength=2.0):
    """Мир: вертикальный градиент для освещения + отдельная яркость для камеры.

    Через Light Path → Is Camera Ray: то, что видит камера, не обязано совпадать
    с тем, что освещает сцену (приём из конспекта: «экспонируем по фону, светим
    по лицу»).
    """
    world = bpy.data.worlds.new("studio_world")
    world.use_nodes = True
    nt = world.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputWorld")

    tex = nt.nodes.new("ShaderNodeTexCoord")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    ramp = nt.nodes.new("ShaderNodeValToRGB")
    bg = nt.nodes.new("ShaderNodeBackground")
    bg_cam = nt.nodes.new("ShaderNodeBackground")
    lp = nt.nodes.new("ShaderNodeLightPath")
    mix = nt.nodes.new("ShaderNodeMixShader")

    ramp.color_ramp.elements[0].position = 0.30
    ramp.color_ramp.elements[0].color = (*bottom, 1.0)
    ramp.color_ramp.elements[1].position = 0.85
    ramp.color_ramp.elements[1].color = (*top, 1.0)
    bg.inputs["Strength"].default_value = strength
    bg_cam.inputs["Strength"].default_value = camera_strength * strength

    nt.links.new(tex.outputs["Generated"], sep.inputs["Vector"])
    nt.links.new(sep.outputs["Z"], ramp.inputs["Fac"])
    nt.links.new(ramp.outputs["Color"], bg.inputs["Color"])
    nt.links.new(ramp.outputs["Color"], bg_cam.inputs["Color"])
    nt.links.new(lp.outputs["Is Camera Ray"], mix.inputs["Fac"])
    nt.links.new(bg.outputs["Background"], mix.inputs[1])
    nt.links.new(bg_cam.outputs["Background"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    bpy.context.scene.world = world
    return world


# --------------------------------------------------------------------------- #
# камера
# --------------------------------------------------------------------------- #
def setup_camera(bpy, target, lens=85.0, fstop=2.8, dof=True, sensor=36.0):
    """Портретная камера: длинный объектив, `TRACK_TO` на цель, DOF по объекту."""
    data = bpy.data.cameras.new("cam")
    data.lens = lens
    data.sensor_width = sensor
    data.dof.use_dof = dof
    data.dof.aperture_fstop = fstop
    data.dof.focus_object = target
    cam = _link(bpy, bpy.data.objects.new("cam", data))
    _track(cam, target)
    bpy.context.scene.camera = cam
    return cam


def orbit(bpy, cam, yaw_deg, dist, height, center=(0.0, 0.0, 0.0)):
    """Поставить камеру на дугу вокруг центра (0° — фронт, 90° — профиль)."""
    yaw = math.radians(yaw_deg)
    cam.location = (center[0] + math.sin(yaw) * dist,
                    center[1] - math.cos(yaw) * dist,
                    center[2] + height)
    bpy.context.view_layer.update()
    return cam


# --------------------------------------------------------------------------- #
# рендер и композ
# --------------------------------------------------------------------------- #
def setup_cycles(bpy, samples=64, res=640, denoise=True, transparent=False,
                 view_transform="AgX", exposure=0.0, noise_threshold=0.02,
                 min_samples=24, bounces=6):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = samples
    scene.cycles.use_adaptive_sampling = True
    scene.cycles.adaptive_threshold = noise_threshold
    scene.cycles.adaptive_min_samples = min_samples
    scene.cycles.use_denoising = denoise
    try:
        scene.cycles.denoiser = "OPENIMAGEDENOISE"
    except Exception:
        pass
    scene.cycles.max_bounces = bounces
    scene.cycles.diffuse_bounces = min(3, bounces)
    scene.cycles.glossy_bounces = min(3, bounces)
    scene.cycles.transmission_bounces = min(4, bounces)
    scene.cycles.transparent_max_bounces = 8
    scene.cycles.sample_clamp_indirect = 8.0
    scene.cycles.use_light_tree = True
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False

    scene.render.resolution_x = res
    scene.render.resolution_y = res
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = transparent
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGBA" if transparent else "RGB"

    scene.view_settings.view_transform = view_transform
    scene.view_settings.exposure = exposure
    scene.view_settings.gamma = 1.0
    return scene


def add_bloom(bpy, threshold=0.90, strength=0.40, size=0.45, vignette=0.30,
              enabled=True):
    """Композ: Glare (Bloom) → мягкая виньетка.

    В Blender 5.0 композитное дерево живёт в `scene.compositing_node_group`,
    заканчивается `NodeGroupOutput`, а тип Glare и качество — это MENU-сокеты
    (строки вида `"Bloom"`), а не свойства узла как в 4.x. Поэтому всё пишется
    «мягко»: если сокет не нашёлся, шаг пропускается и рендер идёт дальше.
    """
    if not enabled:
        return None
    scene = bpy.context.scene
    try:
        tree = bpy.data.node_groups.new("comp", "CompositorNodeTree")
        scene.compositing_node_group = tree
    except Exception:
        return None
    try:
        tree.interface.new_socket("Image", in_out="OUTPUT", socket_type="NodeSocketColor")
    except Exception:
        pass

    nodes, links = tree.nodes, tree.links
    rl = nodes.new("CompositorNodeRLayers")
    out = nodes.new("NodeGroupOutput")

    glare = nodes.new("CompositorNodeGlare")
    _set_menu(glare, "Type", "Bloom")
    _set_menu(glare, "Quality", "Medium")
    _set_socket(glare, ("Threshold",), threshold)
    _set_socket(glare, ("Smoothness",), 0.4)
    _set_socket(glare, ("Strength",), strength)
    _set_socket(glare, ("Saturation",), 1.0)
    _set_socket(glare, ("Size",), size)

    links.new(rl.outputs["Image"], glare.inputs["Image"])
    last = glare.outputs["Image"]

    if vignette > 0:
        try:
            mask = nodes.new("CompositorNodeEllipseMask")
            mask.width, mask.height = 1.02, 1.02
            blur = nodes.new("CompositorNodeBlur")
            if "Size" in blur.inputs:
                blur.inputs["Size"].default_value = (240.0, 240.0)
            _set_menu(blur, "Type", "Gaussian")
            ramp = nodes.new("ShaderNodeValToRGB")
            ramp.color_ramp.elements[0].position = 0.30
            ramp.color_ramp.elements[0].color = (0.0, 0.0, 0.0, 1.0)
            ramp.color_ramp.elements[1].position = 0.92
            ramp.color_ramp.elements[1].color = (1.0, 1.0, 1.0, 1.0)
            mix = nodes.new("ShaderNodeMix")
            mix.data_type = "RGBA"
            mix.blend_type = "MULTIPLY"
            mix.inputs[0].default_value = vignette
            links.new(mask.outputs["Mask"], blur.inputs["Image"])
            links.new(blur.outputs["Image"], ramp.inputs["Fac"])
            links.new(last, mix.inputs[6])
            links.new(ramp.outputs["Color"], mix.inputs[7])
            last = mix.outputs[2]
        except Exception:
            pass

    links.new(last, out.inputs[0])
    return tree


def _set_menu(node, name, value):
    """MENU-сокеты Blender 5.0 принимают строку; в 4.x это были свойства узла."""
    sock = node.inputs.get(name) if hasattr(node.inputs, "get") else None
    if sock is not None:
        try:
            sock.default_value = value
            return True
        except Exception:
            pass
    try:
        setattr(node, name.lower().replace(" ", "_"), value)
        return True
    except Exception:
        return False


def _set_socket(node, names, value):
    for n in names:
        if n in node.inputs:
            try:
                node.inputs[n].default_value = value
                return True
            except Exception:
                return False
    return False


def build_studio(bpy, center=(0.0, 0.0, 0.12), scale=1.0, camera_distance=None,
                 ground_z=0.0, backdrop=True, eye_light=False, bloom=True, preset=None,
                 world=None, view_transform="AgX", exposure=0.0, subject_objects=None):
    """Собрать всю сцену: цель, фон, мир, свет, камеру, композ.

    Возвращает dict с объектами — дальше `orbit()` и рендер.
    """
    clear_studio(bpy)
    target = _link(bpy, bpy.data.objects.new("target", None))
    target.location = center
    target.empty_display_size = 0.05

    if backdrop:
        make_cyc_wall(bpy, center=center, ground_z=ground_z)
    if world is not False:
        world_gradient(bpy, **(world or {}))

    subject = None
    if subject_objects:
        subject = bpy.data.collections.get("SUBJECT")
        if subject is None:
            subject = bpy.data.collections.new("SUBJECT")
            bpy.context.scene.collection.children.link(subject)
        for ob in subject_objects:
            try:
                collections = list(ob.users_collection)
            except ReferenceError:
                continue          # объект удалён предыдущей студией
            for col in collections:
                col.objects.unlink(ob)
            subject.objects.link(ob)

    lights = studio_lights(bpy, target, center=center, scale=scale, preset=preset,
                           eye_light=eye_light, subject=subject)
    cam = setup_camera(bpy, target)
    add_bloom(bpy, enabled=bloom)
    bpy.context.scene.view_settings.view_transform = view_transform
    bpy.context.scene.view_settings.exposure = exposure
    return dict(target=target, lights=lights, camera=cam,
                distance=camera_distance or 0.62 * scale)
