"""Prepare a compact, CDN-ready copy of the game's runtime assets for Render."""
from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image, ImageOps


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets"
OUTPUT = ROOT / "static-public" / "assets"
RASTER_EXTS = {".png", ".jpg", ".jpeg", ".webp"}

def _responsive_widths(relative: Path) -> tuple[int, ...]:
    parts = [part.lower() for part in relative.parts]
    if parts[0] == "pawns":
        return (64, 128, 384, 512)
    if parts[0] == "objetos":
        return (768,)
    if parts[0] == "habilidades":
        return (128,)
    if parts[0] in {"itens", "itens magicos"}:
        return (192,)
    if parts[0] == "portraits":
        return (64, 128, 384)
    return ()


def _skip_dir(relative: Path) -> bool:
    parts = {part.lower() for part in relative.parts}
    return "story" in parts or "_fontes" in parts or "_tripo_tmp" in parts


def _save_webp(image: Image.Image, destination: Path) -> None:
    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination, "WEBP", quality=90, method=5, exact=True)


def _convert_image(source: Path, relative: Path) -> None:
    with Image.open(source) as opened:
        has_alpha = "A" in opened.getbands() or "transparency" in opened.info
        image = ImageOps.exif_transpose(opened).convert("RGBA" if has_alpha else "RGB")
        _save_webp(image, OUTPUT / relative.parent / (relative.name + ".webp"))

        for target_width in _responsive_widths(relative):
            if target_width >= image.width:
                resized = image
            else:
                target_height = max(1, round(image.height * target_width / image.width))
                resized = image.resize((target_width, target_height), Image.Resampling.LANCZOS)
            suffix = f".w{target_width}.webp"
            _save_webp(resized, OUTPUT / relative.parent / (relative.name + suffix))


def build() -> None:
    if not SOURCE.is_dir():
        raise SystemExit(f"Pasta de assets não encontrada: {SOURCE}")
    if OUTPUT.resolve().parent != (ROOT / "static-public").resolve():
        raise SystemExit("Destino de publicação fora da pasta esperada")
    if OUTPUT.exists():
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir(parents=True)

    for source in SOURCE.rglob("*"):
        relative = source.relative_to(SOURCE)
        if _skip_dir(relative) or source.is_dir():
            continue
        if source.suffix.lower() in {".blend", ".blend1", ".md", ".html", ".psd", ".xcf"}:
            continue
        if source.suffix.lower() in RASTER_EXTS:
            _convert_image(source, relative)
            continue
        destination = OUTPUT / relative
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, destination)

    image_count = sum(1 for path in SOURCE.rglob("*")
                      if path.is_file() and path.suffix.lower() in RASTER_EXTS
                      and not _skip_dir(path.relative_to(SOURCE)))
    output_bytes = sum(path.stat().st_size for path in OUTPUT.rglob("*") if path.is_file())
    print(f"CDN assets prontos: {image_count} imagens convertidas; {output_bytes / (1024 ** 2):.1f} MiB publicados.")


if __name__ == "__main__":
    build()
