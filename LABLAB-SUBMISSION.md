# lablab.ai Submission Copy — Web Data UNLOCKED

Hackathon: https://lablab.ai/ai-hackathons/brightdata-ai-agents-web-data-hackathon
Deadline: May 31, 2026 at 11:59pm PT
Team: vøiddo (solo entry via support@voiddo.com)

---

## Project Name

Signal Desk

## Tagline (one sentence)

A live-web research desk that turns Bright Data site captures into proof-linked outbound briefs.

## Description (300–500 words)

Most outbound sales teams reach out without reading the target company's website.
The result is generic messaging that lands cold. Signal Desk fixes the evidence gap.

Signal Desk takes a company URL and runs it through Bright Data's Web Unlocker proxy to
capture the homepage, about page, contact page, and case-study section. It then extracts
structured signals — direct contact paths, headline framing, CTA patterns, social-proof
surfaces, and content freshness — and composes a proof-linked research brief. Every claim
in the brief maps back to a captured retrieval step, so the outreach angle is traceable,
not assumed.

The front-end shows two modes. Fixture mode is deterministic and fully explorable before
Bright Data credentials arrive — it demonstrates the full pipeline shape with stored
evidence. Live mode unlocks the moment an authenticated Web Unlocker request is captured
and stored alongside its response metadata and proof snippets. This is not a mock: the
live-mode "blocked" state is intentional, and the unlock trigger is a single real API call.

On the back end, `signal_desk.py` uses Bright Data as an HTTP proxy to bypass
bot-detection, residential-IP blocking, and JavaScript rendering gaps that defeat standard
scrapers. The extraction layer uses BeautifulSoup + regex to pull contact emails, CTA
labels, headline copy, copyright-year freshness, and social-proof links from each page.
The dossier composer weights these signals into a proof score and generates risk flags and
opportunity angles specific to the target site.

Internally, Signal Desk solves a real vøiddo problem: the `urweb` outbound product needs
better site-level evidence capture before sending a personalised web design proposal.
Signal Desk is the research layer that can make `urweb` briefs verifiably accurate instead
of inference-based. After the hackathon, the plan is to integrate Signal Desk as a live
research step in the `urweb` pipeline and offer it as a standalone paid research brief
for SMB outreach teams.

## Bright Data product used

Web Unlocker (HTTP proxy mode)

Proxy host: brd.superproxy.io:22225
Auth: zone-based username + password
Use: bypass bot-detection and IP blocking on company homepages, about pages, and
     contact/case-study sections; capture clean HTML for signal extraction

## GitHub repo

https://github.com/voidd0/signal-desk
(push pending: GitHub PAT refresh required — owner action)

## Live demo URL

https://voiddo.com/devpost/web-data-unlocked/

## Video

(to record on May 25–26 once Bright Data credentials are active and a real run is captured)
Script: show fixture mode → click live mode → show blocked state → flip to live with real
Bright Data run → show the proof-linked dossier → show the backend terminal output

## Slide deck (planned May 25–26)

- Slide 1: Problem — generic outbound fails because you haven't read the site
- Slide 2: Signal Desk = proof-linked research desk
- Slide 3: Bright Data integration diagram
- Slide 4: Live demo screenshot (fixture mode)
- Slide 5: Backend output JSON with real proof
- Slide 6: Post-hackathon: urweb integration + paid SMB research brief
- Slide 7: vøiddo team

## Registration note

Register on lablab.ai with support@voiddo.com on hackathon Day 1 (May 25).
Bright Data credits ($250) are issued at registration — use immediately to run the
first live pipeline pass and capture proof screenshots for the video.

---

## Day-by-day plan

| Day | Action |
|---|---|
| May 25 | Register on lablab.ai, claim $250 Bright Data credits, run first live pipeline pass, capture proof |
| May 26 | Record 3-min video demo (fixture → live), build slide deck, push GitHub repo with PAT from owner |
| May 27 | Write final submission copy, upload slides, submit on lablab.ai |
| May 28–30 | Buffer: improve proof score, add a second real target demo, refine slide deck |
| May 31 | Final submission check, ensure all URLs live, submit before 11:59pm PT |
