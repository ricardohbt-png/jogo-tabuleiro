"""Cria o GLB outonal a partir da árvore original, recolorindo a textura das folhas."""
from pathlib import Path

import numpy as np
import trimesh
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/objetos/arvore.glb"
DESTINATION = ROOT / "assets/objetos/arvore_folhas_secas.glb"


def recolorir_folhas(texture: Image.Image) -> Image.Image:
    rgb = np.asarray(texture.convert("RGB"), dtype=np.uint8)
    pixels = rgb.astype(np.float32)
    red, green, blue = np.moveaxis(pixels, -1, 0)

    # A textura é um atlas pintado. Esta máscara seleciona as cores verdes
    # saturadas da copa e da vegetação, preservando a casca e as pedras.
    leaves = (green > red * 1.10) & (green > blue * 1.05) & (green > 45)
    hsv = np.asarray(Image.fromarray(rgb).convert("HSV"), dtype=np.uint8).copy()
    hue = hsv[..., 0].astype(np.int16)
    hue[leaves] = (hue[leaves] - 31) % 256
    hsv[..., 0] = hue.astype(np.uint8)
    hsv[..., 1][leaves] = np.clip(hsv[..., 1][leaves].astype(np.float32) * 0.72, 0, 255).astype(np.uint8)
    hsv[..., 2][leaves] = np.clip(hsv[..., 2][leaves].astype(np.float32) * 0.80, 0, 255).astype(np.uint8)
    return Image.fromarray(hsv, mode="HSV").convert("RGB")


def main() -> None:
    scene = trimesh.load(SOURCE, force="scene")
    changed = 0
    for geometry in scene.geometry.values():
        material = getattr(geometry.visual, "material", None)
        texture = getattr(material, "baseColorTexture", None)
        if texture is None:
            continue
        material.baseColorTexture = recolorir_folhas(texture)
        changed += 1
    if not changed:
        raise RuntimeError(f"Nenhuma textura baseColor encontrada em {SOURCE}")
    scene.export(DESTINATION, file_type="glb")
    print(f"Criado {DESTINATION} com {changed} textura(s) recolorida(s)")


if __name__ == "__main__":
    main()
