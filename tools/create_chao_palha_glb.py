"""Create the low, dry-straw floor decoration and its transparent catalog sprite."""
from pathlib import Path
import math
import random

import bpy
from mathutils import Vector

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "objetos"
OUT.mkdir(parents=True, exist_ok=True)
random.seed(20261130)

bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for data in bpy.data.materials:
    bpy.data.materials.remove(data)

palette = [
    ("Palha seca | ocre", (0.42, 0.285, 0.105)),
    ("Palha seca | mel", (0.58, 0.405, 0.165)),
    ("Palha seca | dourado claro", (0.72, 0.545, 0.255)),
    ("Palha seca | palida", (0.78, 0.665, 0.405)),
    ("Palha seca | sombra", (0.31, 0.205, 0.075)),
]
materials = []
for name, color in palette:
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*color, 1.0)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1.0)
    shader.inputs["Metallic"].default_value = 0.0
    shader.inputs["Roughness"].default_value = 0.88
    materials.append(mat)

verts_by_mat = [[] for _ in materials]
faces_by_mat = [[] for _ in materials]

def add_blade(center, angle, length, width, height, mat_idx, bend):
    dx, dy = math.cos(angle), math.sin(angle)
    px, py = -dy, dx
    segments = 7
    base = len(verts_by_mat[mat_idx])
    for i in range(segments + 1):
        t = i / segments
        along = (t - 0.5) * length
        curve = math.sin(t * math.pi) * bend
        x = center[0] + dx * along + px * curve
        y = center[1] + dy * along + py * curve
        z = height + 0.018 * math.sin(math.pi * t) + 0.004 * math.sin(t * math.pi * 2.0 + angle)
        taper = 0.18 + 0.82 * (math.sin(math.pi * t) ** 0.55)
        w = width * taper * 0.5
        verts_by_mat[mat_idx].append((x + px * w, y + py * w, z))
        verts_by_mat[mat_idx].append((x - px * w, y - py * w, z + 0.002))
    for i in range(segments):
        a = base + i * 2
        faces_by_mat[mat_idx].append((a, a + 1, a + 3, a + 2))

# A loose, flat carpet of separate stalks, with enough overlap to read as straw
# while leaving individual fibers visible at the small tabletop scale.
for i in range(620):
    cx = random.uniform(-0.27, 0.27)
    cy = random.uniform(-0.27, 0.27)
    angle = random.uniform(0, math.tau)
    length = random.uniform(0.12, 0.42)
    width = random.uniform(0.007, 0.018)
    height = random.uniform(0.006, 0.034)
    mat_idx = random.choices(range(len(materials)), weights=(23, 30, 23, 12, 12), k=1)[0]
    add_blade((cx, cy), angle, length, width, height, mat_idx,
              random.uniform(-0.045, 0.045))

# Short broken pieces and crossed tufts create a ragged, natural border.
for i in range(110):
    cx = random.uniform(-0.36, 0.36)
    cy = random.uniform(-0.36, 0.36)
    add_blade((cx, cy), random.uniform(0, math.tau),
              random.uniform(0.035, 0.12), random.uniform(0.012, 0.024),
              random.uniform(0.014, 0.048),
              random.choices(range(len(materials)), weights=(20, 28, 22, 10, 20), k=1)[0],
              random.uniform(-0.018, 0.018))

mesh_objects = []
for idx, mat in enumerate(materials):
    mesh = bpy.data.meshes.new("Chao de Palha Mesh %02d" % idx)
    mesh.from_pydata(verts_by_mat[idx], [], faces_by_mat[idx])
    mesh.materials.append(mat)
    mesh.update()
    obj = bpy.data.objects.new("Chao de Palha | " + mat.name, mesh)
    bpy.context.collection.objects.link(obj)
    mesh_objects.append(obj)

scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE"
scene.render.resolution_x = 1200
scene.render.resolution_y = 1000
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.film_transparent = True
scene.view_settings.view_transform = "Standard"
scene.render.filepath = str(OUT / "chao_palha.png")

def point_at(obj, target):
    obj.rotation_euler = (Vector(target) - obj.location).to_track_quat("-Z", "Y").to_euler()

bpy.ops.object.camera_add(location=(1.25, -1.65, 1.25))
camera = bpy.context.object
camera.name = "Camera | catalogo"
camera.data.type = "ORTHO"
camera.data.ortho_scale = 1.30
point_at(camera, (0, 0, 0.035))
scene.camera = camera

def area_light(name, location, power, size, color):
    bpy.ops.object.light_add(type="AREA", location=location)
    light = bpy.context.object
    light.name = name
    light.data.energy = power
    light.data.shape = "DISK"
    light.data.size = size
    light.data.color = color
    point_at(light, (0, 0, 0.02))
    return light

area_light("Luz principal", (1.0, -1.3, 2.1), 38, 1.25, (1.0, 0.88, 0.69))
area_light("Luz de preenchimento", (-1.4, -0.2, 1.5), 18, 1.4, (1.0, 0.96, 0.85))
area_light("Luz de recorte", (0.4, 1.3, 1.3), 26, 0.9, (1.0, 0.80, 0.53))

bpy.ops.wm.save_as_mainfile(filepath=str(OUT / "chao_palha.blend"))
bpy.ops.render.render(write_still=True)

bpy.ops.object.select_all(action="DESELECT")
for obj in mesh_objects:
    obj.select_set(True)
bpy.context.view_layer.objects.active = mesh_objects[0]
bpy.ops.export_scene.gltf(
    filepath=str(OUT / "chao_palha.glb"),
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_yup=True,
    export_materials="EXPORT",
)
print("CHAO_PALHA_EXPORT", OUT / "chao_palha.glb", "meshes=", len(mesh_objects))
