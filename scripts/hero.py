"""Собирает фон первого экрана: витрину из мобильных экранов Академии (public/media/hero-screens.webp).

Запуск: python scripts/hero.py  (нужен Pillow). Берёт public/media/m-*.webp, раскладывает их колонками со сдвигом
на светлом фоне с мягким голубым свечением. Над этой картинкой на сайте плавает стеклянный шар (LensImage).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / "public" / "media"
OUT = MEDIA / "hero-screens.webp"

W, H = 3000, 1875
CANVAS = (245, 245, 247)
CARD_W = 440
GAP = 40
RADIUS = 52

# Колонки слева направо: экран и сдвиг колонки по вертикали.
COLUMNS = [
    (["m-learning", "m-sim-reply", "m-exam"], -180),
    (["m-deck", "m-match", "m-lesson"], -560),
    (["m-profile", "m-practice", "m-vacancy"], -300),
]
LEFT = W - len(COLUMNS) * (CARD_W + GAP) + GAP - 10


def card(name: str) -> Image.Image:
    im = Image.open(MEDIA / f"{name}.webp").convert("RGB")
    h = round(im.height * CARD_W / im.width)
    im = im.resize((CARD_W, h), Image.LANCZOS)
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, im.width - 1, im.height - 1], RADIUS, fill=255)
    out = Image.new("RGBA", im.size)
    out.paste(im, (0, 0), mask)
    return out


def main() -> None:
    bg = Image.new("RGB", (W, H), CANVAS)
    # мягкое ледяное свечение за витриной
    glow = Image.new("L", (W, H), 0)
    ImageDraw.Draw(glow).ellipse([LEFT - 200, 200, W + 300, H + 400], fill=255)
    glow = glow.filter(ImageFilter.GaussianBlur(420))
    bg = Image.composite(Image.new("RGB", (W, H), (222, 241, 252)), bg, glow.point(lambda v: int(v * 0.55)))

    shadow = Image.new("L", (W, H), 0)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    for c, (names, offset) in enumerate(COLUMNS):
        x = LEFT + c * (CARD_W + GAP)
        y = offset
        for name in names:
            im = card(name)
            sd.rounded_rectangle([x, y + 34, x + CARD_W, y + im.height + 34], RADIUS, fill=70)
            layer.alpha_composite(im, (x, y)) if y >= 0 else layer.paste(im, (x, y), im)
            y += im.height + GAP
    shadow = shadow.filter(ImageFilter.GaussianBlur(36))
    bg = Image.composite(Image.new("RGB", (W, H), (30, 50, 70)), bg, shadow.point(lambda v: int(v * 0.5)))
    bg.paste(layer, (0, 0), layer)
    bg.save(OUT, "WEBP", quality=84, method=6)
    print(OUT, OUT.stat().st_size // 1024, "KB")


if __name__ == "__main__":
    main()
