# Mission PIE 108 — Principle Is Everything

Sprint 1 · a single-file dashboard (`index.html`) for reading, reflecting and applying one verse at a time.

- 5 books (BG, SB, CC, NOI, ISO), 26,374 verses indexed with Vedabase links
- 16 personas, each with a Discovery · Understanding · Application journal per verse
- Weekly theme and project roadmap (weekly, sprint, bootcamp, hackathon; individual or corporate)
- Self-guided verse tour (19 steps; Apply chapter follows one chosen persona through 3 application levels; simulated screens, viewed vs understood tracking, resume/restart)
- Inline Vedabase reader (about 90% of the window, with an open-in-new-tab fallback)
- Verse numbering: BG 01.07, SB 01.02.13, CC Ādi 17.021 (3 digits when a chapter has 100+ verses)
- CHRO themes (Chanting, Hearing, Reading, OmniServices); Hearing and Reading link to the books, Book distribution is one of the OmniServices
- Shared resources (images, PDF, PPT, DOC, XLS) listed from `resources/manifest.json` and shown inline to everyone; an admin publishes them from the ADMIN button using a GitHub token with Contents: write on this repo (the password is only a UI gate)
- Footer: PIE · Preaching is the Essence — Śrīla Prabhupāda
- No backend: notes live in the browser and can be sent to an embedding LMS via `postMessage`

Live page: https://nbnayak88.github.io/mission-pie-108/ (enable Pages: Settings → Pages → Deploy from branch → `main` / root)

Embed in an LMS: `<iframe src="https://nbnayak88.github.io/mission-pie-108/?learner=NAME"></iframe>`

Only verse numbers, links and original context lines are included; translations and purports stay on Vedabase.

- Top of the dashboard: an animated example learner and an LMS-style activity card (scratch notes here, respond in the LMS; Copy activity sheet / Copy all notes). The 19-step guided tour is a highlighted first-time-user callout at the bottom.
- Hearing (H) library: all 3,771 recordings indexed from prabhupadavani.org (BG 459, SB 964, CC 128, NOI 48, ISO 26, everything else under Misc 2,146). Books are mapped verse by verse with inline audio, "while hearing" notes and a "same pattern for reading" reflection; Misc is browsable by type and year. Only references are stored; audio and transcripts stay on prabhupadavani.org.
- CHRO block in the left sidebar directly under Books: four icon tiles (Chanting, Hearing, Reading, OmniServices) with live counts and progress, same pattern as the 16 personas on the right.
- AI CODEX (verse- and persona-specific): the 16 persona AI prompt templates (from the Notion Persona AI Prompt Templates index) on every persona's page. Capture today's hearing and reading, copy the prompt, now built for the exact verse (chapter or canto, neighbouring verses, linked recordings, an optional pasted verse text) and the persona's strengths and watch-outs, with tailoring rules and a "Verse anchors" check (or open it in Claude, ChatGPT or Gemini), paste the AI's answer and your own takeaway. These land under "AI Assisted Reflections · Today" on the dashboard, separate from the DUA journals, and are included in Copy/LMS exports.
- Persona welcome: clicking a persona shows a welcome with typical strengths, watch-outs and an inspiring line (can be hidden per persona).
- Celebrations (`celebrate.js`): confetti after every finished task in any verse lesson (a checklist line turns green, a sound drill ends, a lens step is done), a bigger burst when a whole verse is complete, and a full celebration once per persona when every verse of a Gītā chapter is complete. Rose and pink with gold for milestones, no sound, a gentle glow instead of confetti when the device asks for reduced motion, and nothing fires on page load or navigation. Other scripts can call `PIE_CELEBRATE.fire("task"|"lesson"|"chapter"|"certificate", {el})` or listen for the `pie:celebrate` window event.
- Certificates, made in the learner's browser with no server. At the end of any Gītā verse lesson, for all 16 personas, `certificates/claim.js` offers the certificates earned so far: Nano (this verse), Micro (every verse of the chapter), Module (Chapters 1–6, 7–12 or 13–18, plus a 40-word capstone case kept in the browser) and Full Stack (all 18 chapters and three Modules, plus the 40-day CHRO log and teaching one verse). Progress comes from `PIE_CELEBRATE.doneKeys` (the celebration record plus each engine's own store). The learner types a name (a parent's name for NEP A–D, with an optional child's first name), takes the Code of Honour and gives consent. The IP is read once from ipify and only its first two parts are kept. `certificates/cert-core.js` packs the certificate into its own link (`?c=…`) with a short check code that catches edits; it is not a forgery lock, so certificates rest on the Code of Honour. The certificate is titled Certificate of Applied Study, with a name for each level (Verse, Chapter, Action/Devotion/Knowledge, or Gītā in Practice). The learner picks one of four designs (Royal Ribbon, Peacock Jewel, Rose Lotus, Simple) when claiming and can change it on the certificate page; the choice travels in the link as `&d=…`, outside the check code, so older links keep working. `certificates/cert-design.js` draws every design for the page, PDF, images and social previews. `certificates/view/` shows it with a QR code, PDF and image download and sharing; `certificates/verify/` checks a link; `certificates/s/<slug>.html` are share pages with fixed Open Graph previews (`og/`), made by `tools/make_cert_og.py`. Saved certificates: localStorage `pie108.certs.v2`.
