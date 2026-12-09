#!/usr/bin/env python3
"""gor_ikon.py – ikoner för Talsystemet: terrakottaruta med en egyptisk båge och tre streck.
Inga bokstäver, inga tunna streck – motivet syns även som 48 px favicon."""
from PIL import Image, ImageDraw

TERRA = (160, 82, 45, 255)
CREAM = (253, 248, 236, 255)


def icon(size, full_bleed=False, safe=1.0):
    S = size * 4
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    if full_bleed:
        d.rectangle([0, 0, S, S], fill=TERRA)
    else:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.22), fill=TERRA)
    k = S * safe
    m = (S - k) / 2
    w = int(S * 0.075)
    d.arc([m + k * 0.24, m + k * 0.16, m + k * 0.76, m + k * 0.62],
          start=180, end=360, fill=CREAM, width=w)
    d.line([(m + k * 0.18, m + k * 0.62), (m + k * 0.82, m + k * 0.62)], fill=CREAM, width=w)
    for i in range(3):
        x = m + k * (0.30 + i * 0.20)
        d.line([(x, m + k * 0.74), (x, m + k * 0.92)], fill=CREAM, width=w)
    return im.resize((size, size), Image.LANCZOS)


icon(512).save("public/icon-512.png")
icon(192).save("public/icon-192.png")
icon(180, full_bleed=True).save("public/apple-touch-icon.png")
icon(48).save("public/favicon-48.png")
icon(512, full_bleed=True, safe=0.8).save("public/icon-maskable-512.png")
icon(192, full_bleed=True, safe=0.8).save("public/icon-maskable-192.png")

svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Talsystemet">
<rect width="100" height="100" rx="22" fill="#a0522d"/>
<path d="M24 60 q0 -34 26 -34 q26 0 26 34" fill="none" stroke="#fdf8ec" stroke-width="7" stroke-linecap="round"/>
<line x1="18" y1="62" x2="82" y2="62" stroke="#fdf8ec" stroke-width="7" stroke-linecap="round"/>
<line x1="30" y1="74" x2="30" y2="92" stroke="#fdf8ec" stroke-width="7" stroke-linecap="round"/>
<line x1="50" y1="74" x2="50" y2="92" stroke="#fdf8ec" stroke-width="7" stroke-linecap="round"/>
<line x1="70" y1="74" x2="70" y2="92" stroke="#fdf8ec" stroke-width="7" stroke-linecap="round"/>
</svg>
"""
open("public/favicon.svg", "w", encoding="utf-8").write(svg)
print("ikoner skrivna")
