#!/usr/bin/env python3
"""Make the social preview images (1200x630) and share pages for PIE 108 certificates.
Usage: python3 tools/make_cert_og.py <comfortaa-latin-400> <comfortaa-latin-700> <comfortaa-latin-ext-400> <comfortaa-latin-ext-700>
Writes certificates/og/<slug>.png and certificates/s/<slug>.html for
n-chNN and m-chNN (Nano and Micro, per chapter), d-s1..d-s3 (Module, per section) and f (Full Stack).
Social sites read the page's tags without running scripts, so each page carries a fixed preview for its badge,
then sends the visitor on to the learner's own certificate (?c=…). Needs Pillow."""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "certificates" / "og"
LOGO = ROOT / "certificates" / "sla-logo-160.png"
SITE = "https://nbnayak88.github.io/mission-pie-108/"
SECTIONS = {1: (1, 6, "action (karma)"), 2: (7, 12, "devotion (bhakti)"), 3: (13, 18, "knowledge (jñāna)")}
CHAPTERS = ["Observing the Armies on the Battlefield of Kurukṣetra", "Contents of the Gītā Summarized", "Karma-yoga",
            "Transcendental Knowledge", "Karma-yoga — Action in Kṛṣṇa Consciousness", "Dhyāna-yoga", "Knowledge of the Absolute",
            "Attaining the Supreme", "The Most Confidential Knowledge", "The Opulence of the Absolute", "The Universal Form",
            "Devotional Service", "Nature, the Enjoyer and Consciousness", "The Three Modes of Material Nature",
            "The Yoga of the Supreme Person", "The Divine and Demoniac Natures", "The Divisions of Faith", "Conclusion — The Perfection of Renunciation"]

_CMAPS = {}
def _cmap(path):
    if path not in _CMAPS:
        from fontTools.ttLib import TTFont
        _CMAPS[path] = set(TTFont(path).getBestCmap())
    return _CMAPS[path]

def fonts(size, bold):
    pa, pb = sys.argv[2 if bold else 1], sys.argv[4 if bold else 3]
    a, b = ImageFont.truetype(pa, size), ImageFont.truetype(pb, size)
    a.cmap, b.cmap = _cmap(pa), _cmap(pb)
    return a, b

def runs(text, f):
    """Split text into runs by the font that has the glyph. Comfortaa has no ṛ, ṣ, ṇ, ṭ, ḍ, ḥ, ṁ:
    those are drawn as the base letter with a dot below (marked by a third item True)."""
    import unicodedata
    out = []
    for ch in text:
        dot = False
        if ord(ch) in f[0].cmap: use = f[0]
        elif ord(ch) in f[1].cmap: use = f[1]
        else:
            nfd = unicodedata.normalize("NFD", ch)
            if len(nfd) == 2 and nfd[1] in "\u0323\u0307" and ord(nfd[0]) in f[0].cmap:
                ch, use, dot = nfd[0], f[0], nfd[1]
            else: use = f[1]
        if not dot and out and out[-1][1] is use and not out[-1][2]: out[-1][0] += ch
        else: out.append([ch, use, dot])
    return out

def width(text, f):
    return sum(fn.getlength(t) for t, fn, _ in runs(text, f))

def draw(d, xy, text, f, fill, anchor_center=False):
    x, y = xy
    if anchor_center: x -= width(text, f) / 2
    for t, fn, dot in runs(text, f):
        d.text((x, y), t, font=fn, fill=fill); w = fn.getlength(t)
        if dot:
            l, top, r, bot = fn.getbbox(t)
            rad = max(2, fn.size * 0.055); cx = x + (l + r) / 2
            cy = y + bot + rad * 2.2 if dot == "\u0323" else y + top - rad * 2.2
            d.ellipse((cx - rad, cy - rad, cx + rad, cy + rad), fill=fill)
        x += w

def wrap(text, f, maxw):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if width(t, f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def make(slug, kicker, name, line1, sub, seal, seal2):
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
    draw(d, (250, 98), kicker, fonts(26, True), "#be185d")
    draw(d, (250, 140), name, fonts(62 if len(name) < 20 else 50, True), "#831843")
    y = 232
    for line in wrap(line1, fonts(32, True), 600)[:2]:
        draw(d, (250, y), line, fonts(32, True), "#3b0a24"); y += 44
    y += 8
    for line in wrap(sub, fonts(26, False), 600)[:2]:
        draw(d, (250, y), line, fonts(26, False), "#6b2145"); y += 38
    draw(d, (250, 470), "PIE 108 · Principle Is Everything", fonts(26, True), "#9d174d")
    draw(d, (250, 510), "SuccessLabs Academy · Discover · Understand · Apply", fonts(22, False), "#6b2145")
    cx, cy, r = 1010, 300, 118  # gold seal
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill="#f59e0b")
    d.ellipse([cx - r + 12, cy - r + 12, cx + r - 12, cy + r - 12], outline="#fff7ed", width=4)
    draw(d, (cx, cy - 34), seal, fonts({4: 44, 5: 40, 6: 34}.get(len(seal), 30), True), "#ffffff", True)
    draw(d, (cx, cy + 22), seal2, fonts(30, True), "#fff7ed", True)
    OUT.mkdir(parents=True, exist_ok=True)
    p = OUT / (slug + ".png"); im.save(p, optimize=True)
    page(slug, name, line1, sub)
    return p

def page(slug, name, line1, sub):
    import html
    e = lambda x: html.escape(str(x), quote=True)
    title = "Certificate of Completion · %s · %s" % (name, line1)
    desc = "A PIE 108 Applied Bhagavad-gītā certificate from SuccessLabs Academy: %s. Open it to see the learner's certificate and check it." % sub
    img = SITE + "certificates/og/" + slug + ".png"
    sdir = ROOT / "certificates" / "s"; sdir.mkdir(parents=True, exist_ok=True)
    (sdir / (slug + ".html")).write_text(f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PIE 108 · SuccessLabs Academy">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{e(img)}">
<meta property="og:image:secure_url" content="{e(img)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{e(img)}">
<script>location.replace("../view/"+location.search)</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;700&display=swap" rel="stylesheet">
<style>body{{font-family:Comfortaa,system-ui,sans-serif;background:#fff1f7;color:#3b0a24;display:grid;place-items:center;min-height:90vh;text-align:center;padding:16px}}a{{color:#be185d;font-weight:700}}</style>
</head><body><main><h1>{e(title)}</h1><p>Opening the certificate…</p><p><a id="go" href="../view/">Open the certificate</a></p></main>
<script>document.getElementById("go").href="../view/"+location.search</script>
<!-- sla-success-ai:begin --><script src="https://nbnayak88.github.io/learning-township/assets/success-ai.js" defer></script><!-- sla-success-ai:end -->
</body></html>
""", encoding="utf-8")

if __name__ == "__main__":
    K = "CERTIFICATE OF COMPLETION"
    for ch in range(1, 19):
        make("n-ch%02d" % ch, K, "Nano · One Verse", "Applied Bhagavad-gītā · Chapter %d" % ch, CHAPTERS[ch - 1], "NANO", "BG %02d" % ch)
        make("m-ch%02d" % ch, K, "Micro · One Chapter", "Applied Bhagavad-gītā · Chapter %d" % ch, CHAPTERS[ch - 1], "MICRO", "BG %02d" % ch)
    for n, (a, b, theme) in SECTIONS.items():
        make("d-s%d" % n, K, "Module · One Section", "Applied Bhagavad-gītā · Chapters %d–%d" % (a, b), "The section on " + theme, "MODULE", "CH %d–%d" % (a, b))
    make("f", K, "Full Stack · Whole Gītā", "Applied Bhagavad-gītā · All 18 chapters", "Three modules, a 40-day CHRO log and teaching one verse", "FULL", "STACK")
    print("done")
