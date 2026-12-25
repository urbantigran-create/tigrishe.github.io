#!/usr/bin/env python3
"""План двора прототипа сверху — картинка к Unity-сцене.

Источник чисел — `unity/Assets/Scripts/Proto/Yard.cs` и `Proto.cs`. Смысл
картинки не в красоте, а в проверке планировки, которую не видно в коде:
не стоит ли NPC внутри скамьи, попадает ли игрок в кадр камеры на старте,
хватает ли места между деревьями и забором.

    python3 tools/unity-plan.py            # -> unity/docs/proto-plan.png
    python3 tools/unity-plan.py --out X.png
"""

from __future__ import annotations

import argparse
import math
import os

from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

# ── мир: те же числа, что в Yard.cs ─────────────────────────────────────────
GROUND = 34.0          # плита двора
SCHOOL_Z = 15.4        # корпус
SCHOOL_W = 30.0
FENCE = 16.4
TREES = [(-11.0, 6.0), (11.5, 5.5), (-9.5, -8.0), (9.0, -9.0), (-3.5, 9.5)]
BENCHES = [(3.6, 3.2), (-5.2, -3.4), (7.5, -5.2)]
LAMPS = [(-6.5, 4.5), (6.5, 1.5), (0.0, -7.5)]
BALLS = [(-2.4, -1.6), (-2.0, 6.2)]
VENDING = (9.8, 8.5, -35.0)
BOARD = (-8.5, 11.8)
HOOP = (13.6, 10.5)
NPC = [("Мими", 2.4, 4.0, 196.0, "#e6427f"), ("Ноа", -5.4, 9.0, 178.0, "#d8363f")]
SPAWN = (0.0, -7.5, 0.0)
CAMERA_DISTANCE = 3.9
TALK_RADIUS = 2.6

W, H = 1100, 1000
MARGIN = 700.0 / GROUND   # пикселей на метр


def to_px(x: float, z: float) -> tuple[float, float]:
    return (W / 2 + x * MARGIN, H / 2 - z * MARGIN)


def rect(d, x, z, w, h, **kw):
    x0, y0 = to_px(x - w / 2, z + h / 2)
    x1, y1 = to_px(x + w / 2, z - h / 2)
    d.rectangle([x0, y0, x1, y1], **kw)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--out", default="unity/docs/proto-plan.png")
    args = ap.parse_args()

    img = Image.new("RGB", (W, H), "#151318")
    d = ImageDraw.Draw(img)
    f_title = ImageFont.truetype(FONT_BOLD, 30)
    f_label = ImageFont.truetype(FONT, 17)
    f_small = ImageFont.truetype(FONT, 14)

    # земля
    rect(d, 0, 0, GROUND, GROUND, fill="#2b2a31", outline="#4a4854", width=2)
    # сетка по 5 м
    for i in range(-15, 16, 5):
        x0, y0 = to_px(i, -GROUND / 2)
        x1, y1 = to_px(i, GROUND / 2)
        d.line([x0, y0, x1, y1], fill="#35333d")
        x0, y0 = to_px(-GROUND / 2, i)
        x1, y1 = to_px(GROUND / 2, i)
        d.line([x0, y0, x1, y1], fill="#35333d")

    # корпус и окна
    rect(d, 0, SCHOOL_Z, SCHOOL_W, 1.4, fill="#6f6a78", outline="#8d8798", width=2)
    for row in range(2):
        for col in range(9):
            rect(d, -12.4 + col * 3.1, SCHOOL_Z - 0.74, 1.5, 0.5, fill="#3d4a5c")
    rect(d, 0, SCHOOL_Z - 0.8, 2.2, 0.4, fill="#22262e")

    # забор
    for x, z, w, h in [(0, -FENCE, 32, 0.3), (-FENCE, 0, 0.3, 32), (FENCE, 0, 0.3, 32)]:
        rect(d, x, z, w, h, fill="#7a7484")

    # деревья с клумбами
    for tx, tz in TREES:
        rect(d, tx, tz, 1.9, 1.9, outline="#6d7f5f", width=2)
        cx, cy = to_px(tx, tz)
        d.ellipse([cx - 2.3 * MARGIN / 2, cy - 2.3 * MARGIN / 2,
                   cx + 2.3 * MARGIN / 2, cy + 2.3 * MARGIN / 2],
                  outline="#7ba06f", width=3)

    # скамьи, фонари, реквизит
    for bx, bz in BENCHES:
        rect(d, bx, bz, 1.8, 0.5, fill="#9a6b4a")
    for lx, lz in LAMPS:
        cx, cy = to_px(lx, lz)
        d.ellipse([cx - 7, cy - 7, cx + 7, cy + 7], fill="#ffe9b0")
        d.ellipse([cx - 20, cy - 20, cx + 20, cy + 20], outline="#6b6250")
        d.text((cx + 10, cy + 8), "фонарь", font=f_small, fill="#8f8778")

    vx, vz, _ = VENDING
    rect(d, vx, vz, 1.05, 0.7, fill="#c84a5a")
    d.text(to_px(vx - 1.2, vz + 1.2), "автомат", font=f_small, fill="#c98d95")

    rect(d, BOARD[0], BOARD[1], 2.6, 0.3, fill="#9a6b4a")
    d.text(to_px(BOARD[0] - 1.3, BOARD[1] - 1.2), "доска", font=f_small, fill="#b08a6a")

    hx, hz = HOOP
    rect(d, hx, hz, 1.7, 0.15, fill="#f2efe6")
    d.ellipse([to_px(hx, hz)[0] - 0.7 * MARGIN / 2, to_px(hx, hz)[1] - 0.7 * MARGIN / 2,
               to_px(hx, hz)[0] + 0.7 * MARGIN / 2, to_px(hx, hz)[1] + 0.7 * MARGIN / 2],
              outline="#e0592f", width=2)
    d.text(to_px(hx - 2.6, hz - 1.6), "кольцо", font=f_small, fill="#e0592f")

    for bxx, bzz in BALLS:
        cx, cy = to_px(bxx, bzz)
        d.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill="#d97a3c")

    # NPC: круг разговора и направление взгляда
    for name, nx, nz, yaw, color in NPC:
        cx, cy = to_px(nx, nz)
        r = TALK_RADIUS * MARGIN
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=2)
        d.ellipse([cx - 11, cy - 11, cx + 11, cy + 11], fill=color)
        ang = math.radians(yaw)
        dx, dy = math.sin(ang), math.cos(ang)
        d.line([cx, cy, cx + dx * 46, cy - dy * 46], fill=color, width=3)
        d.text((cx + 14, cy - 30), name, font=f_label, fill=color)

    # игрок и камера
    px, pz, pyaw = SPAWN
    cx, cy = to_px(px, pz)
    d.ellipse([cx - 13, cy - 13, cx + 13, cy + 13], outline="#8fd6ff", width=3)
    d.text((cx + 18, cy + 8), "старт игрока", font=f_small, fill="#8fd6ff")

    # камера стоит за спиной: смещение назад по -z и круг FOV
    cam_x, cam_z = px, pz - CAMERA_DISTANCE
    ccx, ccy = to_px(cam_x, cam_z)
    d.line([ccx, ccy, cx, cy], fill="#8fd6ff", width=1)
    d.ellipse([ccx - 6, ccy - 6, ccx + 6, ccy + 6], fill="#8fd6ff")
    d.text((ccx - 60, ccy + 12), "камера 3.9 м", font=f_small, fill="#8fd6ff")
    half = math.radians(24)  # половина FOV 48°
    for sign in (-1, 1):
        ax = cx + math.sin(sign * half) * 220
        ay = cy - math.cos(sign * half) * 220
        d.line([cx, cy, ax, ay], fill="#39536b", width=2)

    # север и масштаб
    d.text((W - 90, 26), "С", font=f_title, fill="#c9c4d2")
    d.line([W - 72, 70, W - 72, 40], fill="#c9c4d2", width=3)
    d.polygon([(W - 72, 32), (W - 78, 46), (W - 66, 46)], fill="#c9c4d2")

    x0, y0 = to_px(-GROUND / 2 + 1, -GROUND / 2 + 1)
    d.line([x0, y0, x0 + 5 * MARGIN, y0], fill="#c9c4d2", width=4)
    d.text((x0, y0 + 8), "5 м", font=f_label, fill="#c9c4d2")

    d.text((36, 26), "Двор прототипа — план сверху", font=f_title, fill="#efedf5")
    d.text((36, 66), "числа из unity/Assets/Scripts/Proto/Yard.cs и Proto.cs",
           font=f_small, fill="#8f8a9c")

    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    img.save(args.out)
    print(f"{args.out}: {img.width}x{img.height}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
