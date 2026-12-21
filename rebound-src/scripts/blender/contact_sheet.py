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
    # Ширина колонки = максимум из ячейки и самой длинной подписи: иначе длинная
    # подпись (например, «4. full: key + fill + rim») обрезается краем листа.
    fnt = font(15)
    probe = ImageDraw.Draw(Image.new("RGB", (8, 8)))
    label_w = max(probe.textlength(label, font=fnt) for label, _ in items)
    col_w = int(max(cell, label_w + 10))
    # сначала превью, потом раскладка: высоту ряда даёт реальная картинка,
    # иначе под рядом кадров 3:2 остаётся полоса пустого фона
    thumbs = []
    for label, path in items:
        im = load(path)
        im.thumbnail((cell, cell), Image.LANCZOS)
        thumbs.append((label, im))
    row_h = []
    for r in range(rows):
        chunk = [im.height for _, im in thumbs[r * cols:(r + 1) * cols]]
        row_h.append(max(chunk) + label_h + 8)

    W = cols * (col_w + 8) + 8
    H = sum(row_h) + 8
    sheet = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(sheet)

    for i, (label, im) in enumerate(thumbs):
        r, c = divmod(i, cols)
        cx = 8 + c * (col_w + 8)
        x = cx + (col_w - im.width) // 2
        y = 8 + sum(row_h[:r])
        sheet.paste(im, (x, y))
        draw.text((cx + 2, y + im.height + 3), label, fill=INK, font=fnt)

    sheet.save(args.out)
    print(f"{args.out}: {sheet.size[0]}x{sheet.size[1]}, кадров {len(items)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
