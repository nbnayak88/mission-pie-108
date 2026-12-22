#!/usr/bin/env python3
"""Make the social preview images (1200x630) for PIE 108 certificates, one per level and Gita chapter.
Usage: python3 tools/make_cert_og.py <comfortaa-latin-400> <comfortaa-latin-700> <comfortaa-latin-ext-400> <comfortaa-latin-ext-700>
Writes certificates/og/<level>-bg-chNN.png. Needs Pillow."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "certificates" / "og"
LOGO = ROOT / "certificates" / "sla-logo-160.png"
LEVELS = {"nano": ("Nano · One Verse", "NANO")}
CHAPTERS = ["Observing the Armies on the Battlefield of Kurukṣetra", "Contents of the Gītā Summarized", "Karma-yoga",
            "Transcendental Knowledge", "Karma-yoga — Action in Kṛṣṇa Consciousness", "Dhyāna-yoga", "Knowledge of the Absolute",
            "Attaining the Supreme", "The Most Confidential Knowledge", "The Opulence of the Absolute", "The Universal Form",
            "Devotional Service", "Nature, the Enjoyer and Consciousness", "The Three Modes of Material Nature",
            "The Yoga of the Supreme Person", "The Divine and Demoniac Natures", "The Divisions of Faith", "Conclusion — The Perfection of Renunciation"]

def fonts(size, bold):
    a = ImageFont.truetype(sys.argv[2 if bold else 1], size)
    b = ImageFont.truetype(sys.argv[4 if bold else 3], size)
    return a, b

def runs(text, f):
    """Split text into runs by which font has the glyph (basic Latin vs Latin Extended)."""
    out = []
    for ch in text:
        use = f[0] if ord(ch) < 0x100 or ch in "·—’“”–" else f[1]
        if out and out[-1][1] is use: out[-1][0] += ch
        else: out.append([ch, use])
    return out

def width(text, f):
    return sum(fn.getlength(t) for t, fn in runs(text, f))

def draw(d, xy, text, f, fill, anchor_center=False):
    x, y = xy
    if anchor_center: x -= width(text, f) / 2
    for t, fn in runs(text, f):
        d.text((x, y), t, font=fn, fill=fill); x += fn.getlength(t)

def wrap(text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if width(t, f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def make(level, ch):
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), "#fff1f7"); d = ImageDraw.Draw(im)
    for y in range(H):  # soft rose to cream gradient
        t = y / H
        c = tuple(int(a + (b - a) * t) for a, b in zip((255, 241, 247), (255, 247, 237)))
        d.line([(0, y), (W, y)], fill=c)
    d.rounded_rectangle([28, 28, W - 28, H - 28], radius=34, outline="#f9a8d4", width=4)
    d.rounded_rectangle([44, 44, W - 44, H - 44], radius=26, outline="#fbcfe8", width=2)
    logo = Image.open(LOGO).convert("RGBA").resize((132, 132))
    im.paste(logo, (86, 82), logo)
    name, seal = LEVELS[level]
    draw(d, (250, 98), "CERTIFICATE OF COMPLETION", fonts(26, True), "#be185d")
    draw(d, (250, 140), name, fonts(62, True), "#831843")
    draw(d, (250, 232), "Applied Bhagavad-gītā · Chapter %d" % ch, fonts(34, True), "#3b0a24")
    y = 288
    for line in wrap(CHAPTERS[ch - 1], fonts(28, False), 640)[:2]:
        draw(d, (250, y), line, fonts(28, False), "#6b2145"); y += 40
    draw(d, (250, 470), "PIE 108 · Principle Is Everything", fonts(26, True), "#9d174d")
    draw(d, (250, 510), "SuccessLabs Academy · Discover · Understand · Apply", fonts(22, False), "#6b2145")
    cx, cy, r = 1010, 300, 118  # gold seal
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill="#f59e0b")
    d.ellipse([cx - r + 12, cy - r + 12, cx + r - 12, cy + r - 12], outline="#fff7ed", width=4)
    draw(d, (cx, cy - 34), seal, fonts(44, True), "#ffffff", True)
    draw(d, (cx, cy + 22), "BG %02d" % ch, fonts(30, True), "#fff7ed", True)
    OUT.mkdir(parents=True, exist_ok=True)
    p = OUT / ("%s-bg-ch%02d.png" % (level, ch)); im.save(p, optimize=True); return p

if __name__ == "__main__":
    for lv in LEVELS:
        for ch in range(1, 19): print(make(lv, ch))
