#!/usr/bin/env python3
"""Текстуры аниме-глаза для Blender-головы (и для игры).

Почему текстура, а не геометрия: в вебтуне глаз нарисован — радужка с
градиентом, зрачок, блики и мягкая тень в уголках. Набор шаров/дисков этого
не даёт: получается «стеклянный шарик». Плоская карта с альфой внутри
глазницы (та же техника, что у коммерческих аниме-моделей) читается
правильно с любого ракурса.

Запуск (системный python, нужен Pillow):
    python3 scripts/blender/make_eye_textures.py --out preview/blender/eyes
"""
from __future__ import annotations

import argparse
import math
import os

from PIL import Image, ImageDraw, ImageFilter

# Пропорции альмонда внутри квадратной карты (совпадают с пропорциями
# плоскости в anime_head.py: 1.18 * EYE_OPEN_A на 1.44 * EYE_OPEN_B).
ALMOND_RX = 0.425      # доля ширины карты
ALMOND_RY = 0.350      # доля высоты карты
IRIS_RX = 0.80         # доля от ALMOND_RX (аниме: радужка почти на всё веко)
IRIS_RY = 0.96         # доля от ALMOND_RY

CAST = {
    "kai": dict(
        # реф: тёмный серо-синий глаз с холодным бликом, не голубой и не сиреневый
        sclera="#efeef2", sclera_shade="#cfccd8",
        iris_light="#c3cad6", iris_mid="#6f7b8d", iris_rim="#2f3644",
        pupil="#12141a", lash="#463a42",
    ),
    "mimi": dict(
        sclera="#f3edf0", sclera_shade="#dccbd4",
        iris_light="#f7a9c6", iris_mid="#d95f8c", iris_rim="#8d2b50",
        pupil="#180d13", lash="#7a4257",
    ),
    "noah": dict(
        # по артам у Ноа глаза сине-фиолетовые, а не голубые
        sclera="#ece8f0", sclera_shade="#d2cbdd",
        iris_light="#cdc8f5", iris_mid="#8f86d8", iris_rim="#453d8a",
        pupil="#12101c", lash="#584f6c",
    ),
}


def hx(value: str) -> tuple[int, int, int]:
    value = value.lstrip("#")
    return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4))


def mix(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def almond_path(cx, cy, rx, ry, n=96):
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        x = math.cos(a)
        y = math.sin(a)
        # верхняя дуга выше, нижняя площе — так альмонд «аниме», а не овал
        k = 1.0 if y < 0 else 0.78
        pts.append((cx + rx * x, cy + ry * y * k))
    return pts


def build(cfg, size=512) -> Image.Image:
    s = size
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    cx, cy = s * 0.5, s * 0.5
    rx, ry = s * ALMOND_RX, s * ALMOND_RY
    shape = almond_path(cx, cy, rx, ry)

    # --- склера с мягким затемнением вверху (тень от века)
    d.polygon(shape, fill=hx(cfg["sclera"]) + (255,))
    shade = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shade)
    sd.polygon(almond_path(cx, cy - ry * 0.10, rx * 1.02, ry * 0.95), fill=hx(cfg["sclera_shade"]) + (150,))
    shade = shade.filter(ImageFilter.GaussianBlur(s * 0.030))
    img.alpha_composite(shade)
    d = ImageDraw.Draw(img)

    # --- радужка: радиальный градиент от тёмного ободка к светлому центру
    irx, iry = rx * IRIS_RX, ry * IRIS_RY
    layers = 90
    for i in range(layers, 0, -1):
        f = i / layers
        if f > 0.72:
            col = mix(hx(cfg["iris_mid"]), hx(cfg["iris_rim"]), (f - 0.72) / 0.28)
        else:
            col = mix(hx(cfg["iris_light"]), hx(cfg["iris_mid"]), f / 0.72)
        d.ellipse([cx - irx * f, cy - iry * f, cx + irx * f, cy + iry * f], fill=col + (255,))
    # тёмная кромка радужки — тонкая, не «оправа линзы»
    rim = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    ImageDraw.Draw(rim).ellipse([cx - irx, cy - iry, cx + irx, cy + iry],
                                outline=hx(cfg["iris_rim"]) + (150,), width=max(2, int(s * 0.009)))
    img.alpha_composite(rim.filter(ImageFilter.GaussianBlur(s * 0.004)))
    d = ImageDraw.Draw(img)

    # --- тень от верхнего века: важнее любого блика, даёт «взгляд»
    lidshadow = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    ImageDraw.Draw(lidshadow).polygon(almond_path(cx, cy - ry * 0.78, rx * 1.05, ry * 0.55),
                                      fill=mix(hx(cfg["iris_rim"]), (0, 0, 0), 0.25) + (95,))
    lidshadow = lidshadow.filter(ImageFilter.GaussianBlur(s * 0.020))
    img.alpha_composite(lidshadow)
    d = ImageDraw.Draw(img)

    # --- зрачок
    prx, pry = irx * 0.32, iry * 0.36

    # --- мягкое свечение вокруг зрачка (глубина взгляда, без «проволочного» кольца)
    glow = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    ImageDraw.Draw(glow).ellipse([cx - prx * 2.0, cy - pry * 2.0, cx + prx * 2.0, cy + pry * 2.0],
                                 fill=mix(hx(cfg["iris_light"]), (255, 255, 255), 0.45) + (90,))
    img.alpha_composite(glow.filter(ImageFilter.GaussianBlur(s * 0.018)))
    d = ImageDraw.Draw(img)
    d.ellipse([cx - prx, cy - pry, cx + prx, cy + pry], fill=hx(cfg["pupil"]) + (255,))

    # --- блики: крупный сверху-внутри, крошечный снизу-снаружи
    hl = s * 0.052
    d.ellipse([cx - irx * 0.46 - hl / 2, cy - iry * 0.46 - hl / 2,
               cx - irx * 0.46 + hl / 2, cy - iry * 0.46 + hl / 2], fill=(255, 255, 255, 255))
    hl2 = s * 0.024
    d.ellipse([cx + irx * 0.42 - hl2 / 2, cy + iry * 0.44 - hl2 / 2,
               cx + irx * 0.42 + hl2 / 2, cy + iry * 0.44 + hl2 / 2], fill=(255, 255, 255, 210))

    # --- обрезаем всё строго по альмонду, затем мягкая кромка
    mask = Image.new("L", (s, s), 0)
    ImageDraw.Draw(mask).polygon(shape, fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(s * 0.006))
    alpha = img.getchannel("A").point(lambda v: v)
    img.putalpha(Image.composite(alpha, Image.new("L", (s, s), 0), mask))

    # --- нижняя линия века: тонкая, полупрозрачная (толстая читается как оправа очков)
    lower = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lower)
    ld.arc([cx - rx * 0.99, cy - ry * 0.78, cx + rx * 0.99, cy + ry * 1.28], 20, 160,
           fill=hx(cfg["lash"]) + (90,), width=max(2, int(s * 0.008)))
    lower = lower.filter(ImageFilter.GaussianBlur(s * 0.004))
    img.alpha_composite(Image.composite(lower, Image.new("RGBA", (s, s), (0, 0, 0, 0)), mask))
    return img


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="preview/blender/eyes")
    ap.add_argument("--size", type=int, default=512)
    ap.add_argument("--ids", default="kai,mimi,noah")
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    for cid in args.ids.split(","):
        cfg = CAST[cid]
        img = build(cfg, args.size)
        path = os.path.join(args.out, f"eye-{cid}.png")
        img.save(path)
        print(f"{cid}: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
