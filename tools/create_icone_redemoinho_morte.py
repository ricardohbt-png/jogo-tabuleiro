"""Ícone da técnica Redemoinho da Morte. Passo 1 (machados e caveira, fundo transparente):
  blender --background --python tools/create_icone_redemoinho_morte.py -- <pasta>
Passo 2 (rastros do giro e moldura dos outros ícones):
  python -X utf8 tools/create_icone_redemoinho_morte.py <pasta>
"""
import math, os, random, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESTINO = os.path.join(RAIZ, "assets", "habilidades", "redemoinho_da_morte.png")


def render(pasta):
    import bpy
    from mathutils import Vector
    bpy.ops.wm.read_factory_settings(use_empty=True)
    cena = bpy.context.scene

    def material(nome, cor, metal=1.0, rug=0.4, emissao=0.0, relevo=0.3):
        m = bpy.data.materials.new(nome); m.use_nodes = True
        nos, liga = m.node_tree.nodes, m.node_tree.links
        b = nos["Principled BSDF"]
        b.inputs["Base Color"].default_value = (*cor, 1)
        b.inputs["Metallic"].default_value = metal
        b.inputs["Roughness"].default_value = rug
        if emissao:
            b.inputs["Emission Color"].default_value = (*cor, 1)
            b.inputs["Emission Strength"].default_value = emissao
        ruido = nos.new("ShaderNodeTexNoise"); ruido.inputs["Scale"].default_value = 11
        bump = nos.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = relevo
        liga.new(ruido.outputs["Fac"], bump.inputs["Height"])
        liga.new(bump.outputs["Normal"], b.inputs["Normal"])
        return m

    aco = material("aco", (0.15, 0.13, 0.13), rug=0.30, relevo=0.7)
    fio = material("fio", (0.62, 0.50, 0.40), rug=0.24, relevo=0.5)
    bronze = material("bronze", (0.45, 0.25, 0.05), rug=0.34, relevo=0.6)
    couro = material("couro", (0.07, 0.03, 0.015), metal=0.0, rug=0.8, relevo=0.7)
    osso = material("osso", (0.36, 0.25, 0.13), metal=0.0, rug=0.55, relevo=0.8)
    breu = material("breu", (0.004, 0.002, 0.001), metal=0.0, rug=1.0, relevo=0)
    brasa = material("brasa", (1.0, 0.16, 0.02), metal=0.0, rug=0.5, emissao=9, relevo=0)

    def malha(nome, pts, esp, mat, y=0.0, bisel=0.015):
        n = len(pts)
        verts = [(x, y - esp / 2, z) for x, z in pts] + [(x, y + esp / 2, z) for x, z in pts]
        faces = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
        faces += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
        me = bpy.data.meshes.new(nome); me.from_pydata(verts, [], faces)
        ob = bpy.data.objects.new(nome, me); cena.collection.objects.link(ob)
        me.materials.append(mat)
        mod = ob.modifiers.new("b", "BEVEL"); mod.width = bisel * 2.4; mod.segments = 3
        return ob

    def arco(cx, cz, r, a0, a1, n=20):
        return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cz + r * math.sin(a0 + (a1 - a0) * i / n))
                for i in range(n + 1)]

    def machado(angulo):
        partes = [malha("cabo", [(-0.05, 0.25), (0.05, 0.25), (0.055, 1.50), (-0.055, 1.50)], 0.10, couro, y=0.45)]
        for lado in (-1, 1):
            lamina = [(0.06 * lado, 1.04)] + arco(0, 1.20, 0.60, -0.62, 0.62) + [(0.06 * lado, 1.36)]
            if lado < 0:
                lamina = [(-x, z) if i not in (0, len(lamina) - 1) else (x, z) for i, (x, z) in enumerate(lamina)]
            partes.append(malha("lamina", lamina, 0.09, aco, y=0.45))
            gume = arco(0, 1.20, 0.61, -0.62, 0.62) + arco(0, 1.20, 0.52, 0.55, -0.55)
            gume = [(x * lado, z) for x, z in gume]
            partes.append(malha("gume", gume, 0.11, fio, y=0.45, bisel=0.025))
        partes.append(malha("cubo", [(-0.11, 1.02), (0.11, 1.02), (0.11, 1.38), (-0.11, 1.38)], 0.16, bronze, y=0.45))
        partes.append(malha("ponta", [(-0.07, 1.48), (0.07, 1.48), (0.0, 1.72)], 0.09, fio, y=0.45))
        # nervura da lâmina e friso no cubo dão volume
        for lado in (-1, 1):
            partes.append(malha("nervura", [(0.08 * lado, 1.15), (0.46 * lado, 1.20), (0.08 * lado, 1.25)], 0.17, fio, y=0.45))
        partes.append(malha("friso", [(-0.14, 1.16), (0.14, 1.16), (0.14, 1.24), (-0.14, 1.24)], 0.20, fio, y=0.45))
        for ob in partes:
            ob.rotation_euler = (0, angulo, 0)

    for i in range(3):
        machado(math.radians(60 + 120 * i))

    def bola(nome, pos, escala, mat):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, location=pos)
        ob = bpy.context.object; ob.name = nome; ob.scale = escala
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        ob.data.materials.append(mat)
        return ob

    def bloco(pos, dim):
        bpy.ops.mesh.primitive_cube_add(size=1, location=pos)
        ob = bpy.context.object; ob.scale = dim
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        return ob

    # caveira: crânio, maçãs e maxilar fundidos, com os buracos recortados
    pecas = [bola("cranio", (0, 0, 0.14), (0.50, 0.46, 0.46), osso),
             bola("face", (0, -0.14, -0.12), (0.36, 0.30, 0.30), osso),
             bola("macaE", (-0.27, -0.20, -0.10), (0.15, 0.17, 0.13), osso),
             bola("macaD", (0.27, -0.20, -0.10), (0.15, 0.17, 0.13), osso),
             bola("sobrE", (-0.20, -0.37, 0.17), (0.22, 0.13, 0.085), osso),
             bola("sobrD", (0.20, -0.37, 0.17), (0.22, 0.13, 0.085), osso),
             bloco((0, -0.20, -0.38), (0.42, 0.30, 0.24))]
    pecas[-1].data.materials.append(osso)
    bpy.ops.object.select_all(action="DESELECT")
    for ob in pecas:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = pecas[0]
    bpy.ops.object.join()
    cranio = bpy.context.object
    mod = cranio.modifiers.new("r", "REMESH"); mod.mode = "VOXEL"; mod.voxel_size = 0.022; mod.use_smooth_shade = True
    bpy.ops.object.modifier_apply(modifier="r")

    def furo(ob):
        m = cranio.modifiers.new("f", "BOOLEAN"); m.operation = "DIFFERENCE"; m.object = ob; m.solver = "EXACT"
        bpy.context.view_layer.objects.active = cranio
        bpy.ops.object.modifier_apply(modifier=m.name)
        bpy.data.objects.remove(ob)

    for x in (-0.19, 0.19):
        furo(bola("olho", (x, -0.47, 0.01), (0.15, 0.24, 0.12), breu))
    nariz = bola("nariz", (0, -0.47, -0.17), (0.055, 0.17, 0.085), breu); furo(nariz)
    furo(bloco((0, -0.40, -0.345), (0.34, 0.20, 0.022)))
    for i in range(-3, 4):
        furo(bloco((i * 0.055, -0.40, -0.345), (0.014, 0.20, 0.13)))
    for x in (-0.19, 0.19):
        bola("fundo", (x, -0.24, 0.04), (0.13, 0.05, 0.11), breu)
        bola("fogo", (x, -0.31, 0.035), (0.065, 0.03, 0.055), brasa)

    cam = bpy.data.cameras.new("cam"); cam.type = "ORTHO"; cam.ortho_scale = 3.8
    ob = bpy.data.objects.new("cam", cam); cena.collection.objects.link(ob)
    ob.location = (0, -6, 0.0); ob.rotation_euler = (math.radians(90), 0, 0); cena.camera = ob

    def area(pos, cor, forca, tam):
        l = bpy.data.lights.new("l", "AREA"); l.color = cor; l.energy = forca; l.size = tam
        o = bpy.data.objects.new("l", l); cena.collection.objects.link(o)
        o.location = pos; o.rotation_euler = (-Vector(pos)).to_track_quat("-Z", "Y").to_euler()

    area((-2.4, -3, 2.4), (1.0, 0.82, 0.60), 120, 1.0)
    area((0.6, -4, 0.4), (1.0, 0.70, 0.45), 14, 3.0)
    area((2.6, -2.0, -1.8), (1.0, 0.25, 0.06), 90, 1.6)
    area((2.4, 0.8, 2.2), (1.0, 0.45, 0.15), 220, 1.0)
    area((-2.6, 0.9, -1.6), (1.0, 0.25, 0.08), 220, 1.0)
    mundo = bpy.data.worlds.new("w"); cena.world = mundo; mundo.use_nodes = True
    fundo = mundo.node_tree.nodes["Background"]
    fundo.inputs["Color"].default_value = (0.17, 0.09, 0.05, 1)

    cena.render.engine = "CYCLES"; cena.cycles.samples = 96
    cena.render.film_transparent = True
    cena.render.resolution_x = cena.render.resolution_y = 768
    cena.render.image_settings.file_format = "PNG"
    cena.render.image_settings.color_mode = "RGBA"
    # machados e caveira em separado, para o rastro passar por cima só dos machados
    caveira = [o for o in cena.collection.objects if o.name.startswith(("cranio", "fundo", "fogo"))]
    armas = [o for o in cena.collection.objects if o.type == "MESH" and o not in caveira]
    for nome, escondidos in (("machados", caveira), ("caveira", armas)):
        for o in armas + caveira:
            o.hide_render = o in escondidos
        cena.render.filepath = os.path.join(pasta, nome + ".png")
        bpy.ops.render.render(write_still=True)


def compor(pasta):
    from PIL import Image, ImageChops, ImageDraw, ImageFilter
    S, c = 768, 384
    random.seed(11)
    fundo = Image.new("RGB", (S, S), (10, 5, 4))
    d = ImageDraw.Draw(fundo)
    for r in range(370, 0, -4):
        k = (1 - r / 370) ** 1.5
        d.ellipse((c - r, c - r, c + r, c + r), fill=(int(10 + 160 * k), int(5 + 52 * k), int(4 + 12 * k)))

    def rastros(quantos, rmin, rmax, grossura, claro):
        cam = Image.new("RGB", (S, S), (0, 0, 0))
        d = ImageDraw.Draw(cam)
        for _ in range(quantos):
            r, a0 = random.uniform(rmin, rmax), random.uniform(0, math.tau)
            varre, g = random.uniform(0.9, 2.2), random.uniform(grossura * 0.4, grossura)
            cor = (255, random.randint(*claro), random.randint(8, 40))
            n = 40
            for i in range(n):
                t = i / n                                   # cauda fina e apagada, ponta acesa
                a = a0 + varre * t
                rr = r + 34 * t
                d.line([(c + rr * math.cos(a), c + rr * math.sin(a)),
                        (c + rr * math.cos(a + varre / n), c + rr * math.sin(a + varre / n))],
                       fill=tuple(int(v * t ** 1.4) for v in cor), width=max(1, int(g * t)))
        return cam

    def esteira(raio, grossura, verde, alcance):
        cam = Image.new("RGB", (S, S), (0, 0, 0))
        d = ImageDraw.Draw(cam)
        for cabeca in (210, 330, 90):                  # onde cada lâmina está na tela
            fim = math.radians(cabeca - 14)
            n = 60
            for i in range(n):
                t = i / n
                a0 = fim - alcance * (1 - t)
                rr = raio * (0.86 + 0.14 * t)
                d.line([(c + rr * math.cos(a0), c + rr * math.sin(a0)),
                        (c + rr * math.cos(a0 + alcance / n), c + rr * math.sin(a0 + alcance / n))],
                       fill=(int(255 * t ** 1.3), int(verde * t ** 1.8), int(20 * t ** 2)),
                       width=max(1, int(grossura * t ** 1.2)))
        return cam

    tras = esteira(248, 86, 90, 2.0)
    fundo = ImageChops.screen(fundo, tras.filter(ImageFilter.GaussianBlur(14)))
    fundo = ImageChops.screen(fundo, tras.filter(ImageFilter.GaussianBlur(4)))
    fundo = ImageChops.screen(fundo, rastros(22, 130, 330, 9, (60, 150)).filter(ImageFilter.GaussianBlur(2)))
    cena = fundo.convert("RGBA")
    machados = Image.open(os.path.join(pasta, "machados.png")).convert("RGBA")
    contorno = machados.getchannel("A").filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(9))
    halo = Image.composite(Image.new("RGB", (S, S), (255, 110, 25)), Image.new("RGB", (S, S), (0, 0, 0)), contorno)
    cena = ImageChops.screen(cena.convert("RGB"), halo).convert("RGBA")
    cena.alpha_composite(machados)
    rgb = cena.convert("RGB")
    for raio, g in ((292, 10), (206, 8)):
        frente = esteira(raio, g, 205, 1.5)
        rgb = ImageChops.screen(rgb, frente.filter(ImageFilter.GaussianBlur(6)))
        rgb = ImageChops.screen(rgb, frente.filter(ImageFilter.GaussianBlur(1)))

    caveira = Image.open(os.path.join(pasta, "caveira.png")).convert("RGBA")
    sombra = caveira.getchannel("A").filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(20))
    rgb = Image.composite(Image.new("RGB", (S, S), (12, 3, 2)), rgb, sombra.point(lambda v: int(v * 0.85)))
    cena = rgb.convert("RGBA"); cena.alpha_composite(caveira); rgb = cena.convert("RGB")

    brilho = rgb.point(lambda v: max(0, v - 190) * 3).filter(ImageFilter.GaussianBlur(9))
    rgb = ImageChops.screen(rgb, brilho)
    faiscas = Image.new("RGB", (S, S), (0, 0, 0))
    d = ImageDraw.Draw(faiscas)
    for _ in range(170):
        a, r = random.uniform(0, math.tau), random.uniform(130, 355)
        x, y, t = c + r * math.cos(a), c + r * math.sin(a), random.uniform(1.0, 3.8)
        d.ellipse((x - t, y - t, x + t, y + t), fill=(255, random.randint(90, 190), 30))
    rgb = ImageChops.screen(rgb, faiscas.filter(ImageFilter.GaussianBlur(3)))
    rgb = ImageChops.screen(rgb, faiscas.filter(ImageFilter.GaussianBlur(0.8)))
    grao = Image.effect_noise((S // 3, S // 3), 55).resize((S, S), Image.BICUBIC).point(lambda v: min(255, v // 4 + 215))
    rgb = ImageChops.multiply(rgb, Image.merge("RGB", [grao] * 3))
    rgb = rgb.point(lambda v: int(255 * (v / 255) ** 1.18))
    final = rgb.resize((256, 256), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 90, 2)).convert("RGBA")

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
