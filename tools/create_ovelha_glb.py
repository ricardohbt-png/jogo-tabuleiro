"""Gera a miniatura da ovelha (assets/models3d/monstros/ovelha.glb).
Rodar: blender --background --python tools/create_ovelha_glb.py -- assets/models3d/monstros/ovelha.glb"""
import bpy, sys, math, random, mathutils
from mathutils import Vector
out = sys.argv[sys.argv.index('--')+1]
random.seed(7)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def lin(h):
    def c(v):
        v/=255; return v/12.92 if v<=0.04045 else ((v+0.055)/1.055)**2.4
    return (c(int(h[0:2],16)), c(int(h[2:4],16)), c(int(h[4:6],16)), 1.0)
LA, PELE, PELE_CLARA, ROSA, FOCINHO, OLHO, BRILHO, CASCO = (lin(x) for x in
    ('8A7249','6E4930','806046','8A3B38','3A201C','0C0502','E8E8E8','140D09'))

partes = []
def fim(o, cor, smooth=True):
    bpy.context.view_layer.objects.active = o
    me = o.data
    attr = me.color_attributes.get('Col') or me.color_attributes.new('Col','FLOAT_COLOR','POINT')
    for d in attr.data: d.color = cor
    for p in me.polygons: p.use_smooth = smooth
    partes.append(o); return o

def esfera(loc, esc, cor=None, rot=(0,0,0), sub=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=1, location=loc)
    o = bpy.context.object; o.scale = esc; o.rotation_euler = [math.radians(a) for a in rot]
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    return fim(o, cor) if cor else o

def la(nome, centro, raios, n, rbola, voxel, alvo_faces):
    """Massa de lã: miolo + cachos espalhados, fundidos e reduzidos."""
    objs = [esfera(centro, [r*0.96 for r in raios])]
    C, R = Vector(centro), Vector(raios)
    for i in range(n):
        z = 1 - 2*(i+0.5)/n; a = i*2.399963
        d = Vector((math.cos(a)*math.sqrt(1-z*z), math.sin(a)*math.sqrt(1-z*z), z))
        p = C + Vector((d.x*R.x, d.y*R.y, d.z*R.z))
        r = rbola*random.uniform(0.8,1.18)
        objs.append(esfera(p, (r,r,r), sub=2))
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join()
    o = bpy.context.object; o.name = nome
    m = o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=voxel
    bpy.ops.object.modifier_apply(modifier='r')
    m = o.modifiers.new('d','DECIMATE'); m.ratio = min(1.0, alvo_faces/max(1,len(o.data.polygons)*2))
    bpy.ops.object.modifier_apply(modifier='d')
    return fim(o, LA)

# corpo, peito, topete e cauda (cabeça em -Y)
la('corpo',  (0, 0.045, 0.285), (0.180, 0.232, 0.165), 150, 0.047, 0.0075, 9000)
la('peito',  (0,-0.165, 0.285), (0.118, 0.095, 0.125), 55, 0.033, 0.0065, 2600)
la('topete', (0,-0.268, 0.442), (0.070, 0.058, 0.040), 28, 0.022, 0.005, 1400)
la('cauda',  (0, 0.292, 0.285), (0.038, 0.030, 0.052), 16, 0.021, 0.005, 700)

# cabeça: crânio + focinho afilado, fundidos
def cabeca():
    a = esfera((0,-0.278,0.372), (0.082,0.082,0.082))
    b = esfera((0,-0.338,0.338), (0.058,0.078,0.056), rot=(28,0,0))
    bpy.ops.object.select_all(action='DESELECT'); a.select_set(True); b.select_set(True)
    bpy.context.view_layer.objects.active = a; bpy.ops.object.join()
    o = bpy.context.object
    m = o.modifiers.new('r','REMESH'); m.mode='VOXEL'; m.voxel_size=0.006
    bpy.ops.object.modifier_apply(modifier='r')
    s = o.modifiers.new('s','SMOOTH'); s.iterations=8; s.factor=0.6
    bpy.ops.object.modifier_apply(modifier='s')
    m = o.modifiers.new('d','DECIMATE'); m.ratio = min(1.0, 2400/(len(o.data.polygons)*2))
    bpy.ops.object.modifier_apply(modifier='d')
    fim(o, PELE)
    cols = o.data.color_attributes['Col']
    for v, d in zip(o.data.vertices, cols.data):   # focinho mais claro
        t = max(0.0, min(1.0, (-(o.matrix_world@v.co).y - 0.30)/0.08))
        d.color = [PELE[i]*(1-t)+PELE_CLARA[i]*t for i in range(4)]
cabeca()
# focinho, narinas e boca
esfera((0,-0.404,0.327), (0.026,0.013,0.016), FOCINHO, rot=(28,0,0))
for sx in (-1,1):
    esfera((sx*0.013,-0.415,0.331), (0.0058,0.004,0.0045), OLHO, sub=2)
    esfera((sx*0.011,-0.398,0.304), (0.014,0.005,0.0035), FOCINHO, rot=(25,sx*14,sx*16), sub=2)
    # olhos com brilho e pálpebra
    esfera((sx*0.058,-0.338,0.383), (0.0165,0.0165,0.0165), OLHO)
    esfera((sx*0.066,-0.352,0.390), (0.0048,0.0048,0.0048), BRILHO, sub=2)
    esfera((sx*0.056,-0.333,0.405), (0.019,0.014,0.006), PELE, rot=(14,sx*9,0), sub=2)
    # orelhas para o lado, rosadas por dentro
    esfera((sx*0.125,-0.262,0.388), (0.062,0.017,0.033), PELE, rot=(-8,sx*16,sx*12))
    esfera((sx*0.130,-0.277,0.385), (0.046,0.006,0.021), ROSA, rot=(-8,sx*16,sx*12), sub=2)

# pernas com casco
def perna(x, y):
    bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=0.024, radius2=0.036, depth=0.17, location=(x,y,0.118))
    fim(bpy.context.object, PELE)
    bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=0.036, radius2=0.028, depth=0.048, location=(x,y-0.004,0.024))
    fim(bpy.context.object, CASCO, smooth=False)
for x in (-0.096, 0.096):
    perna(x, -0.115); perna(x, 0.165)

bpy.ops.object.select_all(action='DESELECT')
for o in partes: o.select_set(True)
bpy.context.view_layer.objects.active = partes[0]; bpy.ops.object.join()
ob = bpy.context.object; ob.name = 'ovelha'
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
me = ob.data

# sombra de contato (AO) assada nas cores de vértice
base = [tuple(d.color) for d in me.color_attributes['Col'].data]
ao = me.color_attributes.new('AO','FLOAT_COLOR','POINT'); me.color_attributes.active_color = ao
mat = bpy.data.materials.new('ovelha'); mat.use_nodes=True
me.materials.clear(); me.materials.append(mat)
sc.render.engine='CYCLES'; sc.cycles.samples=64
w = bpy.data.worlds.new('w'); sc.world=w; w.light_settings.distance = 0.09
bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
ao = me.color_attributes['AO']; col = me.color_attributes['Col']
for i, v in enumerate(me.vertices):
    k = 0.28 + 0.72*ao.data[i].color[0]
    z = 0.86 + 0.14*min(1.0, v.co.z/0.42)          # barriga um pouco mais escura
    b = base[i]
    col.data[i].color = (b[0]*k*z, b[1]*(k**1.12)*z, b[2]*(k**1.3)*z, 1)
me.color_attributes.remove(me.color_attributes['AO'])
me.color_attributes.active_color = me.color_attributes['Col']

nt = mat.node_tree; bsdf = nt.nodes['Principled BSDF']
a = nt.nodes.new('ShaderNodeVertexColor'); a.layer_name='Col'
nt.links.new(a.outputs['Color'], bsdf.inputs['Base Color'])
bsdf.inputs['Roughness'].default_value = 0.85; bsdf.inputs['Metallic'].default_value = 0.0

pts=[v.co for v in me.vertices]
print('BOUNDS',[round(min(p[i] for p in pts),3) for i in range(3)],[round(max(p[i] for p in pts),3) for i in range(3)],
      'TRIS', sum(len(p.vertices)-2 for p in me.polygons))
bpy.ops.export_scene.gltf(filepath=out, export_format='GLB')
