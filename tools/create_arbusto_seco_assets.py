"""Remove a base de areia do Arbusto Seco e exporta o modelo e os PNGs.

Roda com o Blender em modo background:
    blender --background assets/objetos/arbusto_seco.blend --python tools/create_arbusto_seco_assets.py
"""
from pathlib import Path

import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets" / "objetos"
BLEND = ASSETS / "arbusto_seco.blend"
GLB = ASSETS / "arbusto_seco.glb"
ICON = ASSETS / "arbusto_seco.png"
PREVIEW = ASSETS / "arbusto_seco_preview.png"

if Path(bpy.data.filepath).resolve() != BLEND.resolve():
    raise RuntimeError(f"Abra o arquivo fonte antes de rodar: {BLEND}")

# Os seixos fazem parte da base de terreno, então saem junto com o monte de areia.
for name in ("Pequeno monte de areia", "Vegetação do deserto | Seixos áridos"):
    obj = bpy.data.objects.get(name)
    if obj is not None:
        bpy.data.objects.remove(obj, do_unlink=True)

# Antes, as pontas das raízes ficavam parcialmente enterradas na areia. Agora
# encostam no piso neutro depois que a base de terreno foi removida.
meshes = [obj for obj in bpy.data.objects if obj.type == "MESH"]
min_z = min((obj.matrix_world @ Vector(corner)).z for obj in meshes for corner in obj.bound_box)
for obj in meshes:
    obj.location.z -= min_z

scene = bpy.context.scene
scene.render.engine = "BLENDER_EEVEE"
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.resolution_percentage = 100

for path, size in ((PREVIEW, 1100), (ICON, 512)):
    scene.render.resolution_x = size
    scene.render.resolution_y = size
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)

bpy.ops.object.select_all(action="DESELECT")
for obj in meshes:
    obj.select_set(True)
if meshes:
    bpy.context.view_layer.objects.active = meshes[0]
bpy.ops.export_scene.gltf(
    filepath=str(GLB), export_format="GLB", use_selection=True,
    export_apply=True, export_materials="EXPORT", export_normals=True,
    export_texcoords=True, export_cameras=False, export_lights=False,
)

bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(BLEND))
print(f"Arbusto Seco sem base exportado: {GLB}, {ICON}, {PREVIEW}")
