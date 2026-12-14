"""Генерирует превью для соцсетей (public/og/*.png) и иконки сайта с шаром «Лёд».

Запуск: python scripts/og.py  (нужен Pillow, шрифты Segoe UI из Windows). Заголовки берутся из списка PAGES ниже,
он повторяет src/routes.tsx. Результат коммитится в репозиторий.
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OG = PUBLIC / "og"
FONTS = Path("C:/Windows/Fonts")
PHOTO = PUBLIC / "media" / "hero-screens.webp"

ICE = (92, 200, 255)
INK = (29, 29, 31)
MUTE = (110, 110, 115)

PAGES = {
    "home": ("Guestra", "Обучение и работа в гостеприимстве"),
    "academy": ("Guestra Academy", "Академия для тех, кто работает с гостями"),
    "talent": ("Guestra · Работа", "Работа в отеле по подтверждённым навыкам"),
    "partners": ("Guestra · Партнёрам", "Для тех, кто обучает и нанимает"),
    "employers": ("Guestra · Компаниям", "Быстрее вводите новичков в работу"),
    "education": ("Guestra · Колледжам и вузам", "Тренажёр для студентов гостиничного дела"),
    "about": ("Guestra", "Зачем мы делаем Guestra"),
    "privacy": ("Guestra", "Политика конфиденциальности"),
}


def font(name: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / name), size)


def wrap(draw: ImageDraw.ImageDraw, text: str, fnt, width: int) -> list[str]:
    lines, line = [], ""
    words: list[str] = []
    for word in text.split():
        # короткие предлоги и союзы не оставляем в конце строки
        if words and len(words[-1]) <= 2:
            words[-1] = f"{words[-1]}\u00a0{word}"
        else:
            words.append(word)
    for word in words:
        test = f"{line} {word}".strip()
        if draw.textlength(test, font=fnt) <= width:
            line = test
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def orb(size: int) -> Image.Image:
    """Шар цвета маски: светлый центр, голубая кромка, блик и свечение снизу."""
    s = size * 4
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    px = img.load()
    r = s / 2
    for y in range(s):
        for x in range(s):
            dx, dy = (x - r + 0.5) / r, (y - r + 0.5) / r
            d2 = dx * dx + dy * dy
            if d2 > 1:
                continue
            z = math.sqrt(1 - d2)
            t = 1 - z
            k = min(1.0, t * 1.3) ** 1.7
            base = [244 + (ICE[i] - 244) * k for i in range(3)]
            glow = max(0.0, dy) ** 1.5 * z * 0.6
            col = [base[i] * (1 - glow) + ICE[i] * glow for i in range(3)]
            hx, hy = dx + 0.32, dy + 0.42
            spec = max(0.0, 1 - math.sqrt(hx * hx + hy * hy) / 0.28)
            col = [min(255, c + 255 * spec ** 2 * 0.9) for c in col]
            alpha = 255 if d2 < 0.985 else int(255 * (1 - d2) / 0.015)
            px[x, y] = (int(col[0]), int(col[1]), int(col[2]), alpha)
    return img.resize((size, size), Image.LANCZOS)


def render(slug: str, eyebrow: str, title: str, photo: Image.Image, mark: Image.Image) -> None:
    img = photo.copy()
    # светлая подложка слева под текст, витрина экранов справа
    fade = Image.new("L", img.size)
    d = ImageDraw.Draw(fade)
    for x in range(img.width):
        v = 1.0 if x < 600 else max(0.0, 1 - (x - 600) / 200)
        d.line([(x, 0), (x, img.height)], fill=int(255 * v))
    img = Image.composite(Image.new("RGB", img.size, (245, 245, 247)), img, fade)
    d = ImageDraw.Draw(img)
    img.paste(mark, (72, 64), mark)
    d.text((72 + 64, 68), eyebrow, font=font("segoeuib.ttf", 30), fill=INK)
    title_font = font("segoeuib.ttf", 60 if len(title) < 34 else 54)
    lines = wrap(d, title, title_font, 520)[:4]
    y = 630 - 92 - len(lines) * (title_font.size + 8)
    for line in lines:
        d.text((72, y), line, font=title_font, fill=INK)
        y += title_font.size + 8
    d.text((72, 630 - 70), "guestra.org", font=font("segoeui.ttf", 26), fill=MUTE)
    img.save(OG / f"{slug}.png", optimize=True)


def main() -> None:
    OG.mkdir(exist_ok=True)
    src = Image.open(PHOTO).convert("RGB")
    scale = max(1200 / src.width, 630 / src.height) * 1.15
    photo = src.resize((round(src.width * scale), round(src.height * scale)), Image.LANCZOS)
    left = photo.width - 1200
    top = (photo.height - 630) // 2
    photo = photo.crop((left, top, left + 1200, top + 630))
    mark = orb(48)
    for slug, (eyebrow, title) in PAGES.items():
        render(slug, eyebrow, title, photo, mark)
    # Иконки: шар на светлом фоне.
    for size, name in [(64, "logo-64.png"), (180, "apple-touch-icon.png"), (32, "favicon-32.png")]:
        bg = Image.new("RGBA", (size, size), (245, 245, 247, 255) if size >= 180 else (0, 0, 0, 0))
        o = orb(int(size * (0.72 if size >= 180 else 0.96)))
        bg.paste(o, ((size - o.width) // 2, (size - o.height) // 2), o)
        bg.save(PUBLIC / name, optimize=True)


if __name__ == "__main__":
    main()
