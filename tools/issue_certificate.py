#!/usr/bin/env python3
"""Write one PIE 108 certificate into the public register.

Run by .github/workflows/issue-certificate.yml when Pabbly sends a repository_dispatch
(event type pie-certificate). The payload arrives in the PAYLOAD environment variable as JSON.

Writes, for a new certificate:
  certificates/c/<ID>.json        public record read by the verify and certificate pages
  certificates/c/<ID>/index.html  share page with Open Graph tags for social previews
With {"action": "withdraw", "id": ...} it marks an existing certificate as withdrawn.

Only public fields are ever written. The IP is masked again here, so a full IP can never land
in the repository even if one is sent by mistake. Email or other private fields are ignored.
Stdlib only."""
import html, json, os, re, sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REG = ROOT / "certificates" / "c"
SITE = "https://nbnayak88.github.io/mission-pie-108/"
ID_RE = re.compile(r"^PIE108-BG-N-\d{4}-[A-Z2-9]{6}$")
KEY_RE = re.compile(r"^bg/(\d{1,2})/(\d{1,2}(?:-\d{1,2})?)$")
LEVELS = {"nano": "Nano · One Verse"}
NAMES = {"nep-a": "Little Explorers", "nep-b": "Curious Learners", "nep-c": "Young Seekers", "nep-d": "Teen Achievers",
         "bhakti-vriksha": "Bhakti Vriksha", "homemaker": "Homemaker", "youth-forum": "Youth Forum", "vaishnavi-forum": "Vaishnavi Forum",
         "professional": "Professional", "entrepreneur": "Entrepreneur", "academic": "Academic", "facilitator": "Facilitator",
         "parent": "Parent", "exam-student": "Exam Student", "newcomer": "Newcomer", "retiree": "Retiree"}


def fail(msg):
    print("refused: " + msg)
    sys.exit(1)


def mask(ip):
    ip = str(ip or "").strip()
    if re.fullmatch(r"\d{1,3}\.\d{1,3}\.xx\.xx", ip):
        return ip
    if re.fullmatch(r"\d{1,3}(?:\.\d{1,3}){3}", ip):
        p = ip.split(".")
        return p[0] + "." + p[1] + ".xx.xx"
    if ":" in ip and re.fullmatch(r"[0-9a-fA-Fx:]+", ip):
        g = [x for x in ip.split(":") if x and x != "xxxx"]
        return ":".join(g[:2]) + ":xxxx:xxxx" if len(g) >= 2 else "not recorded"
    return "not recorded"


def clean_name(s):
    s = re.sub(r"[\x00-\x1f\x7f<>]", "", str(s or ""))
    s = re.sub(r"\s+", " ", s).strip()
    if not 2 <= len(s) <= 60:
        fail("name length")
    return s


def share_page(c):
    e = lambda s: html.escape(str(s), quote=True)
    ch = int(c["key"].split("/")[1])
    url = SITE + "certificates/c/" + c["id"] + "/"
    view = SITE + "certificates/view/?id=" + c["id"]
    img = SITE + "certificates/og/%s-bg-ch%02d.png" % (c["level"], ch)
    title = "%s completed %s · %s" % (c["name"], c["levelName"], c["verse"].replace("Bhagavad-gītā ", "BG "))
    desc = ("Certificate of Completion in Applied Bhagavad-gītā (PIE 108, SuccessLabs Academy): a verse study of %s as %s. "
            "Certificate %s. Scan or open to verify." % (c["verse"], c["personaName"], c["id"]))
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{e(url)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="PIE 108 · SuccessLabs Academy">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{e(url)}">
<meta property="og:image" content="{e(img)}">
<meta property="og:image:secure_url" content="{e(img)}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Certificate of Completion, {e(c['levelName'])}, Applied Bhagavad-gītā Chapter {ch}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{e(img)}">
<meta http-equiv="refresh" content="0;url={e(view)}">
<script>location.replace({json.dumps(view)})</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@400;700&display=swap" rel="stylesheet">
<style>body{{font-family:Comfortaa,system-ui,sans-serif;background:#fff1f7;color:#3b0a24;display:grid;place-items:center;min-height:90vh;text-align:center;padding:16px}}a{{color:#be185d;font-weight:700}}</style>
</head><body><main><h1>{e(title)}</h1><p>Opening the certificate…</p><p><a href="{e(view)}">Open the certificate</a></p></main>
<!-- sla-success-ai:begin --><script src="https://nbnayak88.github.io/learning-township/assets/success-ai.js" defer></script><!-- sla-success-ai:end -->
</body></html>
"""


def issue(p):
    cid = str(p.get("id", "")).strip().upper()
    if not ID_RE.match(cid):
        fail("id")
    level = str(p.get("level", "")).strip()
    if level not in LEVELS:
        fail("level")
    key = str(p.get("key", "")).strip()
    m = KEY_RE.match(key)
    if not m or not 1 <= int(m.group(1)) <= 18:
        fail("verse key")
    persona = str(p.get("persona", "")).strip()
    if persona not in NAMES:
        fail("persona")
    issued = str(p.get("issued", "")).strip()
    try:
        dt = datetime.fromisoformat(issued.replace("Z", "+00:00"))
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
    except ValueError:
        fail("issued date")
    if str(p.get("honour", "")).lower() not in ("yes", "true"):
        fail("code of honour not taken")
    REG.mkdir(parents=True, exist_ok=True)
    jf = REG / (cid + ".json")
    if jf.exists():
        print("already issued: " + cid)
        return
    c = {"id": cid, "status": "valid", "level": level, "levelName": LEVELS[level], "book": "bg", "key": key,
         "verse": "Bhagavad-gītā %s.%s" % (m.group(1), m.group(2)), "persona": persona, "personaName": NAMES[persona],
         "name": clean_name(p.get("name")), "issued": dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
         "ip": mask(p.get("ip")), "honour": "yes"}
    jf.write_text(json.dumps(c, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    d = REG / cid
    d.mkdir(exist_ok=True)
    (d / "index.html").write_text(share_page(c), encoding="utf-8")
    print("issued: " + cid)


def withdraw(p):
    cid = str(p.get("id", "")).strip().upper()
    if not ID_RE.match(cid):
        fail("id")
    jf = REG / (cid + ".json")
    if not jf.exists():
        fail("no such certificate")
    c = json.loads(jf.read_text(encoding="utf-8"))
    c["status"] = "withdrawn"
    c["name"] = "Removed"
    c["ip"] = "removed"
    jf.write_text(json.dumps(c, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    page = REG / cid / "index.html"
    if page.exists():
        page.unlink()
        page.parent.rmdir()
    print("withdrawn: " + cid)


if __name__ == "__main__":
    try:
        payload = json.loads(os.environ.get("PAYLOAD") or "{}")
    except json.JSONDecodeError:
        fail("payload is not JSON")
    if not isinstance(payload, dict):
        fail("payload")
    (withdraw if payload.get("action") == "withdraw" else issue)(payload)
