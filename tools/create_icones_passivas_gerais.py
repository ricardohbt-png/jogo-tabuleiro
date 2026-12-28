"""Ícones de Sorrateiro, Arremesso Rápido e Atirador Ambidestro. Passo 1 (objetos, fundo transparente):
  blender --background --python tools/create_icones_passivas_gerais.py -- <pasta>
Passo 2 (fundo, brilhos e a moldura dos outros ícones):
  python -X utf8 tools/create_icones_passivas_gerais.py <pasta>
"""
import math, os, random, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PASTA = os.path.join(RAIZ, "assets", "habilidades")
NOMES = ("sorrateiro", "arremesso_rapido", "atirador_ambidestro")


def render(pasta):
    import bpy
    from mathutils import Vector

    def arco(cx, cz, r, a0, a1, n=24):
        return [(cx + r * math.cos(a0 + (a1 - a0) * i / n), cz + r * math.sin(a0 + (a1 - a0) * i / n))
                for i in range(n + 1)]

    def cena_nova():
        bpy.ops.wm.read_factory_settings(use_empty=True)
        cena = bpy.context.scene
        cache = {}

        def material(nome, cor, metal=1.0, rug=0.4, emissao=0.0, relevo=0.3, vidro=False):
            if nome in cache:
                return cache[nome]
            m = bpy.data.materials.new(nome); m.use_nodes = True
            nos, liga = m.node_tree.nodes, m.node_tree.links
            b = nos["Principled BSDF"]
            b.inputs["Base Color"].default_value = (*cor, 1)
            b.inputs["Metallic"].default_value = metal
            b.inputs["Roughness"].default_value = rug
            if vidro:
                b.inputs["Transmission Weight"].default_value = 1.0
            if emissao:
                b.inputs["Emission Color"].default_value = (*cor, 1)
                b.inputs["Emission Strength"].default_value = emissao
            if relevo:
                ruido = nos.new("ShaderNodeTexNoise"); ruido.inputs["Scale"].default_value = 11
                bump = nos.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = relevo
                liga.new(ruido.outputs["Fac"], bump.inputs["Height"])
                liga.new(bump.outputs["Normal"], b.inputs["Normal"])
            cache[nome] = m
            return m

        def malha(pts, esp, mat, y=0.0, bisel=0.015):
            n = len(pts)
            verts = [(x, y - esp / 2, z) for x, z in pts] + [(x, y + esp / 2, z) for x, z in pts]
            faces = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
            faces += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
            me = bpy.data.meshes.new("m"); me.from_pydata(verts, [], faces)
            ob = bpy.data.objects.new("m", me); cena.collection.objects.link(ob)
            me.materials.append(mat)
            mod = ob.modifiers.new("b", "BEVEL"); mod.width = bisel * 3.4; mod.segments = 4
            return ob

        def bola(pos, escala, mat):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, location=pos)
            ob = bpy.context.object; ob.scale = escala
            bpy.ops.object.shade_smooth()
            ob.data.materials.append(mat)
            return ob

        def torno(perfil, mat, n=48):
            """Sólido de revolução em torno do eixo Z: perfil = [(raio, z)]."""
            def cr(a, b, c, d, t):
                return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
            if len(perfil) > 4:
                suave = []
                for k in range(len(perfil) - 1):
                    q = [perfil[max(k - 1, 0)], perfil[k], perfil[k + 1], perfil[min(k + 2, len(perfil) - 1)]]
                    suave += [(cr(*[p[0] for p in q], j / 6), cr(*[p[1] for p in q], j / 6)) for j in range(6)]
                perfil = suave + [perfil[-1]]
            verts = [(r * math.cos(math.tau * i / n), r * math.sin(math.tau * i / n), z)
                     for r, z in perfil for i in range(n)]
            faces = [(k * n + i, k * n + (i + 1) % n, (k + 1) * n + (i + 1) % n, (k + 1) * n + i)
                     for k in range(len(perfil) - 1) for i in range(n)]
            faces += [tuple(range(n - 1, -1, -1)), tuple((len(perfil) - 1) * n + i for i in range(n))]
            me = bpy.data.meshes.new("t"); me.from_pydata(verts, [], faces)
            for f in me.polygons:
                f.use_smooth = True
            ob = bpy.data.objects.new("t", me); cena.collection.objects.link(ob)
            me.materials.append(mat)
            return ob

        return cena, material, malha, bola, torno

    def fotografar(cena, nome, escala, samples=96):
        cam = bpy.data.cameras.new("cam"); cam.type = "ORTHO"; cam.ortho_scale = escala
        ob = bpy.data.objects.new("cam", cam); cena.collection.objects.link(ob)
        ob.location = (0, -6, 0); ob.rotation_euler = (math.radians(90), 0, 0); cena.camera = ob

        def area(pos, cor, forca, tam):
            l = bpy.data.lights.new("l", "AREA"); l.color = cor; l.energy = forca; l.size = tam
            o = bpy.data.objects.new("l", l); cena.collection.objects.link(o)
            o.location = pos; o.rotation_euler = (-Vector(pos)).to_track_quat("-Z", "Y").to_euler()

        area((-2.6, -2.4, 2.4), (1.0, 0.80, 0.55), 190, 0.7)
        area((0.8, -4, -0.2), (1.0, 0.66, 0.40), 6, 3.0)
        area((2.6, -2.0, -1.8), (1.0, 0.30, 0.08), 90, 1.6)
        area((2.4, 0.5, 2.0), (1.0, 0.55, 0.18), 320, 0.6)
        area((-2.6, 0.6, -1.6), (1.0, 0.33, 0.08), 260, 0.6)
        mundo = bpy.data.worlds.new("w"); cena.world = mundo; mundo.use_nodes = True
        mundo.node_tree.nodes["Background"].inputs["Color"].default_value = (0.055, 0.030, 0.018, 1)
        cena.render.engine = "CYCLES"; cena.cycles.samples = samples
        cena.render.film_transparent = True
        cena.render.resolution_x = cena.render.resolution_y = 768
        cena.render.image_settings.file_format = "PNG"
        cena.render.image_settings.color_mode = "RGBA"
        cena.render.filepath = os.path.join(pasta, nome + ".png")
        bpy.ops.render.render(write_still=True)

    # ── Sorrateiro: um olho vigilante sob um capuz ──────────────────────────
    cena, material, malha, bola, torno = cena_nova()
    pano = material("pano", (0.11, 0.065, 0.040), metal=0.0, rug=0.7, relevo=0.9)
    sombra = material("sombra", (0.002, 0.0015, 0.001), metal=0.0, rug=1.0, relevo=0)
    pele = material("pele", (0.11, 0.045, 0.022), metal=0.0, rug=0.6, relevo=0.7)
    branco = material("branco", (0.30, 0.22, 0.15), metal=0.0, rug=0.25, relevo=0.2)
    iris = material("iris", (1.0, 0.42, 0.03), metal=0.0, rug=0.3, emissao=1.4, relevo=1.0)
    preto = material("preto", (0.002, 0.001, 0.0), metal=0.0, rug=0.2, relevo=0)
    luz = material("luz", (1.0, 0.92, 0.7), metal=0.0, emissao=6, relevo=0)
    ouro = material("ouro", (0.62, 0.38, 0.07), rug=0.30, relevo=0.6)
    def amassar(ob, forca, tam, voxel=0.035):
        bpy.context.view_layer.objects.active = ob
        m = ob.modifiers.new("r", "REMESH"); m.mode = "VOXEL"; m.voxel_size = voxel; m.use_smooth_shade = True
        bpy.ops.object.modifier_apply(modifier="r")
        tex = bpy.data.textures.new("n", "CLOUDS"); tex.noise_scale = tam
        d = ob.modifiers.new("d", "DISPLACE"); d.texture = tex; d.strength = forca; d.mid_level = 0.5

    capuz = bola((0, 0.25, -0.12), (1.38, 0.85, 1.55), pano)
    ombros = bola((0, 0.30, -1.55), (1.75, 0.80, 0.80), pano)
    bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=0.62, depth=0.85, location=(0, 0.3, 1.28))
    bico = bpy.context.object; bico.data.materials.append(pano)
    bpy.ops.object.select_all(action="DESELECT")
    for o in (capuz, ombros, bico):
        o.select_set(True)
    bpy.context.view_layer.objects.active = capuz
    bpy.ops.object.join()
    m = capuz.modifiers.new("r", "REMESH"); m.mode = "VOXEL"; m.voxel_size = 0.035
    bpy.ops.object.modifier_apply(modifier="r")
    buraco = bola((0, -0.75, -0.18), (0.95, 0.95, 0.98), sombra)
    m = capuz.modifiers.new("f", "BOOLEAN"); m.operation = "DIFFERENCE"; m.object = buraco; m.solver = "EXACT"
    bpy.context.view_layer.objects.active = capuz
    bpy.ops.object.modifier_apply(modifier="f")
    bpy.data.objects.remove(buraco)
    amassar(capuz, 0.16, 0.55)
    bola((0, 0.40, -0.18), (0.92, 0.30, 0.95), sombra)
    malha(arco(0, -0.72, 0.98, math.radians(52), math.radians(128))
          + arco(0, 0.62, 0.98, math.radians(232), math.radians(308)), 0.14, branco, y=-0.05)
    palpebra = arco(0, -0.72, 1.04, math.radians(52), math.radians(128))
    malha(palpebra + arco(0, -0.72, 0.93, math.radians(128), math.radians(52)), 0.30, pele, y=-0.14, bisel=0.03)
    baixo = arco(0, 0.62, 1.03, math.radians(232), math.radians(308))
    malha(baixo + arco(0, 0.62, 0.95, math.radians(308), math.radians(232)), 0.24, pele, y=-0.12, bisel=0.025)
    bola((0, -0.14, -0.05), (0.285, 0.06, 0.285), iris)
    bola((0, -0.21, -0.05), (0.085, 0.03, 0.235), preto)
    bola((-0.10, -0.25, 0.06), (0.042, 0.02, 0.042), luz)
    fotografar(cena, "sorrateiro", 3.9)

    # ── Arremesso Rápido: dois frascos em voo ──────────────────────────────
    cena, material, malha, bola, torno = cena_nova()
    vidro = material("vidro", (0.85, 0.95, 0.9), metal=0.0, rug=0.05, relevo=0, vidro=True)
    verde = material("verde", (0.06, 0.45, 0.02), metal=0.0, rug=0.3, emissao=0.55, relevo=0.9)
    fogo = material("fogo", (0.75, 0.12, 0.01), metal=0.0, rug=0.3, emissao=0.7, relevo=0.9)
    rolha = material("rolha", (0.20, 0.10, 0.04), metal=0.0, rug=0.8, relevo=0.8)
    ouro = material("ouro", (0.62, 0.38, 0.07), rug=0.28, relevo=0.6)

    def frasco(pos, angulo, s, liquido):
        partes = []
        ventre = [(0.02, -0.55), (0.30, -0.52), (0.46, -0.36), (0.52, -0.12), (0.47, 0.14), (0.30, 0.32),
                  (0.17, 0.42), (0.16, 0.74), (0.22, 0.80)]
        partes.append(torno([(r * s, z * s) for r, z in ventre], vidro))
        conteudo = [(0.02, -0.49), (0.27, -0.46), (0.41, -0.32), (0.46, -0.12), (0.41, 0.10), (0.28, 0.20), (0.02, 0.21)]
        partes.append(torno([(r * s * 0.96, z * s) for r, z in conteudo], liquido))
        partes.append(torno([(0.20 * s, 0.70 * s), (0.20 * s, 0.82 * s)], ouro))
        partes.append(torno([(0.13 * s, 0.80 * s), (0.155 * s, 1.02 * s)], rolha))
        partes.append(torno([(0.175 * s, 0.38 * s), (0.20 * s, 0.45 * s), (0.175 * s, 0.52 * s)], ouro))
        for p in partes:
            p.location = pos; p.rotation_euler = (0, angulo, 0)

    frasco((-0.55, 0.45, -0.50), math.radians(48), 0.92, fogo)
    frasco((0.45, -0.30, 0.25), math.radians(52), 1.22, verde)
    for _ in range(26):
        x, z = random.uniform(-1.3, 1.3), random.uniform(-1.3, 1.3)
        t = random.uniform(0.012, 0.034)
        bola((x, -0.4, z), (t, t, t), fogo if x + z < 0 else verde)
    fotografar(cena, "arremesso_rapido", 3.2, samples=160)

    # ── Atirador Ambidestro: duas bestas de mão cruzadas ───────────────────
    cena, material, malha, bola, torno = cena_nova()
    madeira = material("madeira", (0.30, 0.12, 0.035), metal=0.0, rug=0.45, relevo=0.8)
    aco = material("aco", (0.80, 0.82, 0.86), rug=0.30, emissao=0.22, relevo=0.5)
    ouro = material("ouro", (0.62, 0.38, 0.07), rug=0.28, relevo=0.6)
    couro = material("couro", (0.06, 0.028, 0.014), metal=0.0, rug=0.8, relevo=0.8)
    corda = material("corda", (0.75, 0.62, 0.38), metal=0.0, rug=0.6, emissao=0.5, relevo=0)
    penas = material("penas", (0.55, 0.06, 0.03), metal=0.0, rug=0.7, relevo=0.8)

    def besta(angulo, x0, z0, s=0.82):
        partes, y = [], 0.0
        partes.append(malha([(-0.10, -0.70), (0.10, -0.70), (0.09, 0.95), (-0.09, 0.95)], 0.20, madeira, y=y, bisel=0.03))
        partes.append(malha([(0.08, -0.62), (0.10, -0.28), (0.36, -0.86), (0.30, -1.18), (0.10, -1.14), (0.14, -0.88)],
                            0.18, couro, y=y, bisel=0.03))
        partes.append(malha([(0.10, -0.16), (0.24, -0.34), (0.19, -0.56), (0.15, -0.34), (0.10, -0.30)],
                            0.07, aco, y=y))
        for lado in (-1, 1):
            curva = [(0.06, 0.86), (0.34, 0.90), (0.62, 0.80), (0.86, 0.55), (0.98, 0.30)]
            dentro = [(0.90, 0.30), (0.78, 0.50), (0.56, 0.68), (0.32, 0.76), (0.06, 0.72)]
            partes.append(malha([(x * lado, z) for x, z in curva + dentro], 0.11, aco, y=y - 0.02, bisel=0.02))
            partes.append(malha([(0.93 * lado, 0.34), (0.96 * lado, 0.31), (0.02 * lado, -0.02), (0.02 * lado, 0.04)],
                                0.03, corda, y=y - 0.14, bisel=0.004))
            partes.append(malha([(0.88 * lado, 0.22), (1.05 * lado, 0.28), (0.98 * lado, 0.42)], 0.13, ouro, y=y - 0.03))
        for z in (0.80, -0.40):
            partes.append(malha([(-0.14, z), (0.14, z), (0.14, z + 0.11), (-0.14, z + 0.11)], 0.25, ouro, y=y, bisel=0.02))
        partes.append(malha([(-0.028, -0.05), (0.028, -0.05), (0.028, 1.28), (-0.028, 1.28)], 0.06, madeira, y=y - 0.15))
        partes.append(malha([(-0.10, 1.24), (0.0, 1.54), (0.10, 1.24), (0.0, 1.30)], 0.07, aco, y=y - 0.15))
        for lado in (-1, 1):
            partes.append(malha([(0.02 * lado, -0.02), (0.13 * lado, -0.14), (0.13 * lado, 0.10), (0.02 * lado, 0.22)],
                                0.04, penas, y=y - 0.15))
        for p in partes:
            p.scale = (s, 1, s); p.location = (x0, 0, z0); p.rotation_euler = (0, angulo, 0)

    besta(math.radians(-24), -0.76, -0.20, 0.77)
    besta(math.radians(24), 0.76, -0.20, 0.77)
    fotografar(cena, "atirador_ambidestro", 3.25)


def compor(pasta):
    from PIL import Image, ImageChops, ImageDraw, ImageFilter
    S, c = 768, 384
    preto = lambda: Image.new("RGB", (S, S), (0, 0, 0))

    def fundo_radial(cor, borda=(10, 6, 4)):
        im = Image.new("RGB", (S, S), borda)
        d = ImageDraw.Draw(im)
        for r in range(380, 0, -4):
            k = (1 - r / 380) ** 1.4
            d.ellipse((c - r, c - r, c + r, c + r), fill=tuple(int(b + v * k) for b, v in zip(borda, cor)))
        return im

    def somar(base, camada, *raios):
        for r in raios:
            base = ImageChops.screen(base, camada.filter(ImageFilter.GaussianBlur(r)))
        return base

    def riscos(linhas, cor, grossura):
        cam = preto(); d = ImageDraw.Draw(cam)
        for (x0, y0), (x1, y1) in linhas:
            n = 40
            for i in range(n):
                t = (i + 1) / n                                     # cauda apagada, ponta acesa
                d.line([(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n),
                        (x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)],
                       fill=tuple(int(v * t ** 1.5) for v in cor), width=max(1, int(grossura * t)))
        return cam

    def faiscas(quantas, rmin, rmax, cor):
        cam = preto(); d = ImageDraw.Draw(cam)
        for _ in range(quantas):
            a, r = random.uniform(0, math.tau), random.uniform(rmin, rmax)
            x, y, t = c + r * math.cos(a), c + r * math.sin(a), random.uniform(1.0, 3.6)
            d.ellipse((x - t, y - t, x + t, y + t),
                      fill=(cor[0], random.randint(cor[1] - 50, cor[1] + 30), cor[2]))
        return cam

    def objeto(base, nome, halo_cor):
        ob = Image.open(os.path.join(pasta, nome + ".png")).convert("RGBA")
        alfa = ob.getchannel("A")
        halo = alfa.filter(ImageFilter.MaxFilter(11)).filter(ImageFilter.GaussianBlur(14))
        base = ImageChops.screen(base, Image.composite(Image.new("RGB", (S, S), halo_cor), preto(), halo))
        base = base.convert("RGBA"); base.alpha_composite(ob)
        return base.convert("RGB")

    def fechar(rgb, nome):
        brilho = rgb.point(lambda v: max(0, v - 190) * 3).filter(ImageFilter.GaussianBlur(9))
        rgb = ImageChops.screen(rgb, brilho)
        grao = Image.effect_noise((S // 3, S // 3), 55).resize((S, S), Image.BICUBIC).point(lambda v: min(255, v // 4 + 215))
        rgb = ImageChops.multiply(rgb, Image.merge("RGB", [grao] * 3))
        rgb = rgb.point(lambda v: int(255 * (v / 255) ** 1.32))
        luz = Image.new("L", (S, S), 0)
        ImageDraw.Draw(luz).ellipse((60, 40, S - 90, S - 90), fill=255)
        rgb = Image.composite(rgb, rgb.point(lambda v: v * 2 // 5), luz.filter(ImageFilter.GaussianBlur(90)))
        final = rgb.resize((256, 256), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2, 90, 2)).convert("RGBA")
        ref = Image.open(os.path.join(PASTA, "defensor.png")).convert("RGBA").resize((256, 256))
        anel = Image.new("L", (1024, 1024), 0)
        d = ImageDraw.Draw(anel)
        d.ellipse((0, 0, 1023, 1023), fill=255)
        d.ellipse((50, 50, 973, 973), fill=0)
        final.paste(ref, (0, 0), anel.resize((256, 256), Image.LANCZOS))
        fora = Image.new("L", (1024, 1024), 255)
        ImageDraw.Draw(fora).ellipse((0, 0, 1023, 1023), fill=0)
        final.paste((0, 0, 0, 255), (0, 0), fora.resize((256, 256), Image.LANCZOS))
        final.putalpha(ref.getchannel("A"))
        destino = os.path.join(PASTA, nome + ".png")
        final.save(destino)
        print(destino)

    # Sorrateiro: círculos de visão saindo do olho
    random.seed(5)
    rgb = fundo_radial((95, 52, 12))
    aneis = preto(); d = ImageDraw.Draw(aneis)
    for i, r in enumerate((190, 262, 328)):
        k = 1 - i * 0.22
        d.ellipse((c - r, c + 12 - r, c + r, c + 12 + r), outline=(int(230 * k), int(150 * k), int(40 * k)), width=6)
    rgb = somar(rgb, aneis, 9, 1.5)
    rgb = objeto(rgb, "sorrateiro", (105, 55, 12))
    olho = preto(); ImageDraw.Draw(olho).ellipse((c - 62, c - 50, c + 62, c + 74), fill=(150, 82, 10))
    rgb = somar(rgb, olho, 34)
    rgb = somar(rgb, faiscas(70, 200, 360, (255, 150, 40)), 2.5, 0.8)
    fechar(rgb, "sorrateiro")

    # Arremesso Rápido: rastros de velocidade atrás dos frascos
    random.seed(8)
    rgb = fundo_radial((120, 56, 12))
    rastro = []
    for _ in range(20):
        desvio = random.uniform(-190, 190)
        ax, ay = c - 290 + desvio * 0.62, c + 250 + desvio * 0.78
        comp = random.uniform(150, 390)
        rastro.append(((ax, ay), (ax + comp * 0.78, ay - comp * 0.62)))
    rgb = somar(rgb, riscos(rastro, (255, 160, 45), 13), 6, 1.2)
    rgb = objeto(rgb, "arremesso_rapido", (110, 80, 14))
    rgb = somar(rgb, faiscas(90, 90, 350, (255, 170, 40)), 3, 0.8)
    fechar(rgb, "arremesso_rapido")

    # Atirador Ambidestro: clarão no cruzamento e o rastro dos dois disparos
    random.seed(13)
    rgb = fundo_radial((78, 34, 8))
    raios = preto(); d = ImageDraw.Draw(raios)
    for i in range(24):
        a = math.tau * i / 24 + random.uniform(-0.08, 0.08)
        d.polygon([(c, c), (c + 380 * math.cos(a - 0.03), c + 380 * math.sin(a - 0.03)),
                   (c + 380 * math.cos(a + 0.03), c + 380 * math.sin(a + 0.03))], fill=(44, 23, 5))
    rgb = somar(rgb, raios, 8)
    tiros = [((c + 225, c - 165), (c + 300, c - 335)), ((c - 225, c - 165), (c - 300, c - 335))]
    rgb = somar(rgb, riscos(tiros, (255, 205, 90), 30), 10, 2)
    sombra = Image.open(os.path.join(pasta, "atirador_ambidestro.png")).getchannel("A")
    sombra = sombra.filter(ImageFilter.MaxFilter(17)).filter(ImageFilter.GaussianBlur(9))
    rgb = Image.composite(Image.new("RGB", (S, S), (6, 3, 2)), rgb, sombra)
    rgb = objeto(rgb, "atirador_ambidestro", (70, 35, 8))
    rgb = somar(rgb, faiscas(120, 140, 355, (255, 160, 35)), 3, 0.8)
    fechar(rgb, "atirador_ambidestro")


if "--" in sys.argv:
    random.seed(3)
    render(sys.argv[sys.argv.index("--") + 1])
else:
    compor(sys.argv[1])
