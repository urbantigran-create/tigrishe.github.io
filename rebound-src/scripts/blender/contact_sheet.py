#!/usr/bin/env python3
"""Собрать контактный лист из картинок с подписями (системный python + Pillow).

Зачем отдельным файлом: рендеры делает bpy-скрипт, а склейку удобнее делать
обычным Python с Pillow — в Blender-песочнице её нет.

    python3 scripts/blender/contact_sheet.py --out sheet.png \
        --cell 340 --cols 4 "Фронт=/tmp/a.png" "Профиль=/tmp/b.png"

Подписи кодируются в аргументе как `Подпись=путь`. Без `=` берётся имя файла.
"""

from __future__ import annotations

import argparse
import os

from PIL import Image, ImageDraw, ImageFont

BG = (244, 241, 236)
INK = (38, 36, 34)
# Кириллица в дефолтном шрифте Pillow не рисуется (квадраты), поэтому берём DejaVu,
# если он есть в системе, и молча падаем на дефолт, если нет.
FONT_CANDIDATES = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/dejavu/DejaVuSans.ttf",
    "/Library/Fonts/Arial Unicode.ttf",
)


def font(size: int):
    for path in FONT_CANDIDATES:
        if os.path.exists(path):
            try:
                return ImageFont.truetype(path, size)
            except Exception:
                pass
    return ImageFont.load_default()


def load(path: str) -> Image.Image:
    return Image.open(path).convert("RGB")


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", required=True)
    ap.add_argument("--cell", type=int, default=340)
    ap.add_argument("--cols", type=int, default=4)
    ap.add_argument("--label-height", type=int, default=20)
    ap.add_argument("items", nargs="+")
    args = ap.parse_args()

    items = []
    for raw in args.items:
        if "=" in raw:
            label, path = raw.split("=", 1)
        else:
            label, path = os.path.splitext(os.path.basename(raw))[0], raw
        if os.path.exists(path):
            items.append((label, path))
        else:
            print(f"нет файла: {path}")

    if not items:
        return 1

    cell = args.cell
    label_h = args.label_height
    cols = max(1, min(args.cols, len(items)))
    rows = (len(items) + cols - 1) // cols
    W = cols * (cell + 8) + 8
    H = rows * (cell + label_h + 8) + 8
    sheet = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(sheet)

    for i, (label, path) in enumerate(items):
        im = load(path)
        im.thumbnail((cell, cell), Image.LANCZOS)
        r, c = divmod(i, cols)
        x = 8 + c * (cell + 8) + (cell - im.width) // 2
        y = 8 + r * (cell + label_h + 8)
        sheet.paste(im, (x, y))
        draw.text((8 + c * (cell + 8) + 2, y + im.height + 3), label, fill=INK, font=font(15))

    sheet.save(args.out)
    print(f"{args.out}: {sheet.size[0]}x{sheet.size[1]}, кадров {len(items)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
