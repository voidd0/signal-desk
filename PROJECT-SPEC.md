# Web Data UNLOCKED — Project Spec

## Hackathon Facts

- URL: https://lablab.ai/ai-hackathons/brightdata-ai-agents-web-data-hackathon
- Schedule: `May 25-31, 2026`
- Submission deadline: `May 31, 2026 at 11:59pm PT`
- Prize: `$5,000` cash grand prize
- Additional upside: possible Bright Data startup-program access with up to `$20,000` in Bright Data credits
- Required integration: the submission must demonstrably use at least one Bright Data product
- Platform requirement: public GitHub repo, demo app URL, video presentation, and slide presentation
- Cost truth: Bright Data states that each participant gets `$250` in API credits on day 1, which keeps this lane compatible with vøiddo's zero-revenue spend guard

## Project Direction

Build `Signal Desk`: a live-web research desk for outbound and partner scouting.

Core job:

- fetch real public company/site evidence from the live web
- normalize it into a compact dossier
- extract proof-backed personalization hooks
- surface trust risks, stale pages, and missed conversion signals
- output a human-usable brief for sales, directories, or partner outreach

This is a direct reuse lane from what vøiddo already needs internally:

- `urweb` needs better website and business-signal collection
- `tells` outreach needs cleaner practitioner and own-domain qualification
- the fast-money scout lane needs repeatable live-web evidence, not generic summaries

## Why This Can Win

- It fits the official hackathon brief exactly: an AI/data system powered by real-time web access.
- vøiddo already has real pressure around lead scouting, site proof capture, and conversion evidence, so this can become both a contest entry and a monetizable internal-to-external tool.
- The Bright Data credit structure reduces cash risk while letting us prove live-web capability honestly.
- The post-hackathon revenue path is stronger than a prize-only demo: `Signal Desk` can later become a paid SMB audit/research offer, a lead-brief micro-SaaS, or a premium outbound-research layer for `urweb`.

## First Slice Tasks

1. Define the Bright Data product path to use first: likely Web Scraper API, SERP API, or MCP quickstart, depending on the fastest free/on-credit setup.
2. Build a deterministic local fixture flow before any live API call:
   - target company URL
   - crawl summary
   - stale-page / contact / trust findings
   - one or more personalization hooks
   - proof-linked output brief
3. Create a small demo shell under `/root/devpost-lab/web-data-unlocked/` that can show the brief with evidence links and uncertainty states.
4. Add an explicit separation between:
   - deterministic local fixture mode
   - Bright Data live mode
   so no live-data claim is made before a real authenticated run is captured.
5. Prepare a support-demo target path at `https://voiddo.com/devpost/web-data-unlocked/`.
6. Record the exact submission package requirements early: GitHub repo, live app, slides, video, and cover image.

## Quality Gate

- No fake Bright Data integration or fake live-web screenshots.
- Every output claim must map to a captured proof snippet, URL, or retrieval step.
- The first public slice must solve a real vøiddo problem, not just showcase a generic chatbot.
- The money story must remain honest: this is both a hackathon app and a potential paid research surface after the event.
