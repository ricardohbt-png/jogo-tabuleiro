"""Ícone da técnica Guarda Máxima. Passo 1 (escudo 3D, fundo transparente):
  blender --background --python tools/create_icone_guarda_maxima.py -- <escudo.png>
Passo 2 (fundo, brilho e moldura dos outros ícones):
  python -X utf8 tools/create_icone_guarda_maxima.py <escudo.png>
"""
import math, os, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTINO = os.path.join(RAIZ, "assets", "habilidades", "guarda_maxima.png")


def contorno(escala=1.0, n=28):
    """Escudo de cavaleiro (plano XZ): topo levemente arqueado, ponta embaixo."""
    topo = [(-1 + 2 * i / n, 1.08 + 0.10 * math.sin(math.pi * i / n)) for i in range(n + 1)]
    direita = []
    for i in range(1, n + 1):
        t = i / n
        direita.append(((1 - t * t) * 1.0 + 0.0, 1.08 - 2.38 * (t ** 1.15)))
    esquerda = [(-x, z) for x, z in reversed(direita[:-1])]
    return [(x * escala, z * escala) for x, z in topo + direita + esquerda]


def curva_y(x, z):
    return 0.42 * x * x + 0.06 * z * z   # abaulado: as bordas recuam


def render(saida):
    import bpy
    from mathutils import Vector
    bpy.ops.wm.read_factory_settings(use_empty=True)
    cena = bpy.context.scene

    def material(nome, cor, metal=1.0, rug=0.35, emissao=0.0):
        m = bpy.data.materials.new(nome)
        m.use_nodes = True
        b = m.node_tree.nodes["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*cor, 1)
        b.inputs["Metallic"].default_value = metal
        b.inputs["Roughness"].default_value = rug
        if emissao:
            b.inputs["Emission Color"].default_value = (*cor, 1)
            b.inputs["Emission Strength"].default_value = emissao
        ruido = m.node_tree.nodes.new("ShaderNodeTexNoise")
        ruido.inputs["Scale"].default_value = 14
        relevo = m.node_tree.nodes.new("ShaderNodeBump")
        relevo.inputs["Strength"].default_value = 0.45
        m.node_tree.links.new(ruido.outputs["Fac"], relevo.inputs["Height"])
        m.node_tree.links.new(relevo.outputs["Normal"], b.inputs["Normal"])
        return m

    aco = material("aco", (0.085, 0.085, 0.10), rug=0.30)
    aco2 = material("aco_claro", (0.13, 0.125, 0.13), rug=0.42)
    ouro = material("ouro", (0.52, 0.31, 0.07), rug=0.36)
    luz = material("gema", (1.0, 0.70, 0.22), metal=0.2, rug=0.15, emissao=3.2)

    def objeto(nome, verts, faces, mat, bisel=0.0):
        me = bpy.data.meshes.new(nome)
        me.from_pydata(verts, [], faces)
        ob = bpy.data.objects.new(nome, me)
        cena.collection.objects.link(ob)
        me.materials.append(mat)
        if bisel:
            mod = ob.modifiers.new("b", "BEVEL"); mod.width = bisel; mod.segments = 2
        return ob

    def placa(nome, escala, frente, mat, aneis=14):
        pts = contorno(escala)
        n = len(pts)
        verts, faces = [], []
        for k in range(aneis, 0, -1):
            f = k / aneis
            for x, z in pts:
                verts.append((x * f, curva_y(x * f, z * f) - frente, z * f))
        verts.append((0, -frente, 0))
        for a in range(aneis - 1):
            for i in range(n):
                j = (i + 1) % n
                faces.append((a * n + i, a * n + j, (a + 1) * n + j, (a + 1) * n + i))
        base = (aneis - 1) * n
        for i in range(n):
            faces.append((base + i, base + (i + 1) % n, len(verts) - 1))
        return objeto(nome, verts, faces, mat)

    def aro(nome, escala, frente, grossura, mat):
        c = bpy.data.curves.new(nome, "CURVE")
        c.dimensions = "3D"; c.bevel_depth = grossura; c.bevel_resolution = 6
        s = c.splines.new("POLY")
        pts = contorno(escala)
        s.points.add(len(pts) - 1)
        for p, (x, z) in zip(s.points, pts):
            p.co = (x, curva_y(x, z) - frente, z, 1)
        s.use_cyclic_u = True
        ob = bpy.data.objects.new(nome, c)
        cena.collection.objects.link(ob)
        c.materials.append(mat)
        return ob

    def poligono(nome, pts, frente, mat, esp=0.07):
        n = len(pts)
        verts = [(x, curva_y(x, z) - frente - esp, z) for x, z in pts]
        verts += [(x, curva_y(x, z) - frente + 0.02, z) for x, z in pts]
        faces = [tuple(range(n))] + [(i, n + i, n + (i + 1) % n, (i + 1) % n) for i in range(n)]
        return objeto(nome, verts, faces, mat, bisel=0.02)

    def esfera(x, z, r, frente, mat):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, curva_y(x, z) - frente, z))
        ob = bpy.context.object
        bpy.ops.object.shade_smooth()
        ob.data.materials.append(mat)

    placa("corpo", 1.0, 0.0, aco)
    aro("borda", 1.0, 0.02, 0.105, ouro)
    aro("filete", 0.82, 0.04, 0.028, ouro)
    placa("campo", 0.62, 0.075, aco2)
    aro("moldura_campo", 0.62, 0.09, 0.035, ouro)
    # sol-cruz do paladino: raios, cruz e gema
    cz = 0.08
    for i in range(16):
        a = i * math.tau / 16
        comp = 0.50 if i % 2 == 0 else 0.34
        larg = 0.052
        dx, dz = math.sin(a), math.cos(a)
        poligono("raio%d" % i, [(dz * larg * 0.9 + dx * 0.16, cz - dx * larg * 0.9 + dz * 0.16),
                                 (dx * comp, cz + dz * comp),
                                 (-dz * larg * 0.9 + dx * 0.16, cz + dx * larg * 0.9 + dz * 0.16)],
                 0.10, ouro, 0.03)
    poligono("vertical", [(-0.085, 0.78), (0, 0.90), (0.085, 0.78), (0.055, 0.10), (0.085, -0.78), (0, -0.94),
                          (-0.085, -0.78), (-0.055, 0.10)], 0.13, ouro)
    poligono("horizontal", [(-0.56, 0.01), (-0.64, cz), (-0.56, 0.15), (0.56, 0.15), (0.64, cz), (0.56, 0.01)],
             0.14, ouro)
    esfera(0, cz, 0.17, 0.20, ouro)
    esfera(0, cz, 0.12, 0.30, luz)
    pts = contorno(0.91, 8)
    for x, z in pts[::2]:
        esfera(x, z, 0.04, 0.07, ouro)

    cam = bpy.data.cameras.new("cam"); cam.type = "ORTHO"; cam.ortho_scale = 2.75
    ob = bpy.data.objects.new("cam", cam); cena.collection.objects.link(ob)
    ob.location = (0.9, -6, 0.5)
    alvo = Vector((0, 0, -0.02))
    ob.rotation_euler = (alvo - ob.location).to_track_quat("-Z", "Y").to_euler()
    cena.camera = ob

    def area(pos, cor, forca, tam):
        l = bpy.data.lights.new("l", "AREA"); l.color = cor; l.energy = forca * 0.75; l.size = tam
        o = bpy.data.objects.new("l", l); cena.collection.objects.link(o)
        o.location = pos
        o.rotation_euler = (-Vector(pos)).to_track_quat("-Z", "Y").to_euler()

    area((-3, -3, 2.6), (1.0, 0.82, 0.55), 260, 1.6)
    area((3.2, -2.2, -0.6), (1.0, 0.45, 0.12), 110, 2.2)
    area((2.4, 0.8, 2.4), (1.0, 0.75, 0.35), 320, 1.0)
    area((-2.6, 0.9, -1.2), (1.0, 0.55, 0.20), 200, 1.0)
    mundo = bpy.data.worlds.new("w"); cena.world = mundo
    mundo.use_nodes = True
    fundo = mundo.node_tree.nodes["Background"]
    fundo.inputs["Color"].default_value = (0.11, 0.07, 0.035, 1)
    fundo.inputs["Strength"].default_value = 1.0

    cena.render.engine = "CYCLES"
    cena.cycles.samples = 96
    cena.render.film_transparent = True
    cena.render.resolution_x = cena.render.resolution_y = 768
    cena.render.image_settings.file_format = "PNG"
    cena.render.image_settings.color_mode = "RGBA"
    cena.render.filepath = saida
    bpy.ops.render.render(write_still=True)


def compor(escudo_png):
    import random
    from PIL import Image, ImageChops, ImageDraw, ImageFilter
    S, c = 768, 384
    random.seed(7)
    fundo = Image.new("RGB", (S, S), (14, 9, 6))
    d = ImageDraw.Draw(fundo)
    for r in range(380, 0, -4):
        k = (1 - r / 380) ** 1.6
        d.ellipse((c - r, c - r - 30, c + r, c + r - 30),
                  fill=(int(14 + 190 * k), int(9 + 120 * k), int(6 + 35 * k)))
    raios = Image.new("RGB", (S, S), (0, 0, 0))
    d = ImageDraw.Draw(raios)
    for i in range(30):
        a = i * math.tau / 30 + random.uniform(-0.05, 0.05)
        comp, larg = random.uniform(260, 430), random.uniform(0.012, 0.045)
        forca = random.randint(70, 150)
        d.polygon([(c, c - 30), (c + comp * math.cos(a - larg), c - 30 + comp * math.sin(a - larg)),
                   (c + comp * math.cos(a + larg), c - 30 + comp * math.sin(a + larg))],
                  fill=(forca, int(forca * 0.68), int(forca * 0.22)))
    fundo = ImageChops.screen(fundo, raios.filter(ImageFilter.GaussianBlur(7)))
    fumaca = Image.effect_noise((S // 8, S // 8), 90).resize((S, S), Image.BICUBIC).filter(ImageFilter.GaussianBlur(9))
    fundo = ImageChops.multiply(fundo, Image.merge("RGB", [fumaca.point(lambda v: min(255, int(v * 0.9 + 140)))] * 3))

    escudo = Image.open(escudo_png).convert("RGBA").resize((640, 640), Image.LANCZOS)
    pos = (c - 320, c - 312)
    # halo dourado atrás do escudo
    halo = Image.new("L", (S, S), 0)
    halo.paste(escudo.getchannel("A"), pos)
    halo = halo.filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.GaussianBlur(22))
    fundo = ImageChops.screen(fundo, Image.composite(Image.new("RGB", (S, S), (190, 125, 40)),
                                                     Image.new("RGB", (S, S), (0, 0, 0)), halo))
    cena = fundo.convert("RGBA")
    cena.alpha_composite(escudo, pos)
    # brilho das partes claras (gema e reflexos) e fagulhas
    claro = cena.convert("RGB").point(lambda v: max(0, v - 185) * 3).filter(ImageFilter.GaussianBlur(9))
    rgb = ImageChops.screen(cena.convert("RGB"), claro)
    faiscas = Image.new("RGB", (S, S), (0, 0, 0))
    d = ImageDraw.Draw(faiscas)
    for _ in range(150):
        a, r = random.uniform(0, math.tau), random.uniform(150, 350)
        x, y, t = c + r * math.cos(a), c + r * math.sin(a), random.uniform(1.0, 3.6)
        d.ellipse((x - t, y - t, x + t, y + t), fill=(255, random.randint(150, 215), 70))
    rgb = ImageChops.screen(rgb, faiscas.filter(ImageFilter.GaussianBlur(3)))
    rgb = ImageChops.screen(rgb, faiscas.filter(ImageFilter.GaussianBlur(0.8)))
    # bordas na penumbra, como nos outros ícones
    luz = Image.new("L", (S, S), 60)
    ImageDraw.Draw(luz).ellipse((110, 70, S - 110, S - 90), fill=255)
    rgb = ImageChops.multiply(rgb, Image.merge("RGB", [luz.filter(ImageFilter.GaussianBlur(85))] * 3))
    grao = Image.effect_noise((S // 3, S // 3), 55).resize((S, S), Image.BICUBIC).point(lambda v: min(255, v + 122))
    rgb = ImageChops.multiply(rgb, Image.merge("RGB", [grao] * 3))
    # clarão na gema, como as estrelas de luz dos outros ícones
    esc = escudo.convert("L").point(lambda v: 255 if v > 225 else 0).crop((220, 180, 420, 420)).getbbox()
    gx = pos[0] + 220 + (esc[0] + esc[2]) // 2 if esc else c
    gy = pos[1] + 180 + (esc[1] + esc[3]) // 2 if esc else c
    brilho = Image.new("RGB", (S, S), (0, 0, 0))
    d = ImageDraw.Draw(brilho)
    d.ellipse((gx - 46, gy - 46, gx + 46, gy + 46), fill=(255, 190, 75))
    brilho = brilho.filter(ImageFilter.GaussianBlur(24))
    d = ImageDraw.Draw(brilho)
    for dx, dy in ((150, 0), (0, 190)):
        d.polygon([(gx - dx, gy - dy), (gx + 7, gy - 7), (gx + dx, gy + dy), (gx - 7, gy + 7)], fill=(255, 225, 140))
    d.ellipse((gx - 18, gy - 18, gx + 18, gy + 18), fill=(255, 250, 225))
    rgb = ImageChops.screen(rgb, brilho.filter(ImageFilter.GaussianBlur(3)))
    final = rgb.resize((256, 256), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 90, 2)).convert("RGBA")

    # moldura dourada e recorte redondo iguais aos dos outros ícones
    ref = Image.open(os.path.join(RAIZ, "assets", "habilidades", "defensor.png")).convert("RGBA").resize((256, 256))
    anel = Image.new("L", (1024, 1024), 0)
    d = ImageDraw.Draw(anel)
    d.ellipse((0, 0, 1023, 1023), fill=255)
    d.ellipse((50, 50, 973, 973), fill=0)
    final.paste(ref, (0, 0), anel.resize((256, 256), Image.LANCZOS))
    final.putalpha(ref.getchannel("A"))
    final.save(DESTINO)
    print(DESTINO)


if "--" in sys.argv:
    render(sys.argv[sys.argv.index("--") + 1])
else:
    compor(sys.argv[1])
