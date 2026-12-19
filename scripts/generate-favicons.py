#!/usr/bin/env python3
"""Generate square favicon assets from the official Coffee Machines Hub logo."""
from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "images" / "logo.png"
OUT = ROOT / "public"
BG = (255, 255, 255, 255)
# Keep the circular mark inside Google/browser circular crops.
PAD_RATIO = 0.03


def load_logo() -> Image.Image:
    logo = Image.open(SRC).convert("RGBA")
    bbox = logo.getbbox()
    if bbox:
        logo = logo.crop(bbox)
    return logo


def render(logo: Image.Image, size: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), BG)
    inner = max(1, int(round(size * (1 - 2 * PAD_RATIO))))
    mark = logo.resize((inner, inner), Image.Resampling.LANCZOS)
    if size <= 48:
        mark = ImageEnhance.Contrast(mark).enhance(1.18)
        mark = ImageEnhance.Color(mark).enhance(1.08)
        mark = mark.filter(ImageFilter.UnsharpMask(radius=0.8, percent=140, threshold=2))
    elif size <= 96:
        mark = ImageEnhance.Contrast(mark).enhance(1.08)
        mark = mark.filter(ImageFilter.UnsharpMask(radius=1.0, percent=110, threshold=2))
    offset = ((size - inner) // 2, (size - inner) // 2)
    canvas.alpha_composite(mark, offset)
    return canvas.convert("RGB")


def main() -> None:
    logo = load_logo()
    sizes = {
        "favicon-16x16.png": 16,
        "favicon-32x32.png": 32,
        "favicon-48x48.png": 48,
        "favicon-96x96.png": 96,
        "favicon-192x192.png": 192,
        "apple-touch-icon.png": 180,
        "icon-192.png": 192,
        "icon-512.png": 512,
    }
    rendered = {}
    for name, size in sizes.items():
        img = render(logo, size)
        img.save(OUT / name, format="PNG", optimize=True)
        rendered[size] = img
        print(f"wrote {name} ({size}x{size})")

    ico_images = [render(logo, s) for s in (16, 32, 48)]
    ico_images[-1].save(
        OUT / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
        append_images=ico_images[:-1],
    )
    print("wrote favicon.ico (16/32/48)")


if __name__ == "__main__":
    main()
