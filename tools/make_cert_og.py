#!/usr/bin/env python3
"""Make the social preview images (1200x630) and share pages for PIE 108 certificates.
Usage: python3 tools/make_cert_og.py
Writes certificates/og/<slug>.png and certificates/s/<slug>.html for
n-chNN and m-chNN (Nano and Micro, per chapter), d-s1..d-s3 (Module, per section) and f (Full Stack).
Social sites read the page's tags without running scripts, so each page carries a fixed preview for its badge,
then sends the visitor on to the learner's own certificate (?c=…). Needs Playwright and Pillow."""
import io
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "certificates" / "og"
SITE = "https://nbnayak88.github.io/mission-pie-108/"
SECTIONS = {1: (1, 6, "action (karma)"), 2: (7, 12, "devotion (bhakti)"), 3: (13, 18, "knowledge (jñāna)")}
CHAPTERS = ["Observing the Armies on the Battlefield of Kurukṣetra", "Contents of the Gītā Summarized", "Karma-yoga",
            "Transcendental Knowledge", "Karma-yoga — Action in Kṛṣṇa Consciousness", "Dhyāna-yoga", "Knowledge of the Absolute",
            "Attaining the Supreme", "The Most Confidential Knowledge", "The Opulence of the Absolute", "The Universal Form",
            "Devotional Service", "Nature, the Enjoyer and Consciousness", "The Three Modes of Material Nature",
            "The Yoga of the Supreme Person", "The Divine and Demoniac Natures", "The Divisions of Faith", "Conclusion — The Perfection of Renunciation"]

JOBS = []

def make(slug, award, line1, sub, badge, scope):
    JOBS.append((slug, dict(award=award, line=line1, sub=sub, badge=badge, scope=scope)))
    page(slug, award, line1, sub)

def draw():
    """Draw every preview with certificates/cert-design.js, the same engine as the certificates."""
    import functools, http.server, threading
    from playwright.sync_api import sync_playwright
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
        pg.route("**/success-ai.js", lambda r: r.abort())
        pg.goto("http://127.0.0.1:%d/certificates/view/" % srv.server_port)
        pg.evaluate("PIE_CERT_DESIGN.ready()")
        for slug, o in JOBS:
            pg.evaluate("async o=>{document.body.style='margin:0;padding:0';document.body.innerHTML=PIE_CERT_DESIGN.og(o);await document.querySelector('svg image').decode?.()}", o)
            pg.wait_for_timeout(60)
            raw = Image.open(io.BytesIO(pg.screenshot())).convert("RGB")
            raw.quantize(256, dither=Image.Dither.FLOYDSTEINBERG).save(OUT / (slug + ".png"), optimize=True)  # small enough for WhatsApp
        b.close()
    srv.shutdown()

def page(slug, name, line1, sub):
    import html
    e = lambda x: html.escape(str(x), quote=True)
    title = "Certificate of Applied Study · %s · %s" % (name, line1)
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
    for ch in range(1, 19):
        make("n-ch%02d" % ch, "Verse in Practice", "Applied Bhagavad-gītā · Chapter %d" % ch, CHAPTERS[ch - 1], "NANO", "BG %02d" % ch)
        make("m-ch%02d" % ch, "Chapter in Practice", "Applied Bhagavad-gītā · Chapter %d" % ch, CHAPTERS[ch - 1], "MICRO", "BG %02d" % ch)
    for n, (a, b, theme) in SECTIONS.items():
        make("d-s%d" % n, ["", "Action", "Devotion", "Knowledge"][n] + " in Practice", "Applied Bhagavad-gītā · Chapters %d–%d" % (a, b), "The section on " + theme, "MODULE", "CH %d–%d" % (a, b))
    make("f", "Gītā in Practice", "Applied Bhagavad-gītā · All 18 chapters", "Three modules, a 40-day CHRO log and teaching one verse", "FULL STACK", "All 18 Chapters")
    draw()
    print("done", len(JOBS))
