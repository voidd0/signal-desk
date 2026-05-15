# Web Data UNLOCKED

- URL: https://lablab.ai/ai-hackathons/brightdata-ai-agents-web-data-hackathon
- Schedule: `May 25-31, 2026`; final deadline `May 31, 2026 at 11:59pm PT`
- Prize: `$5,000` cash grand prize plus possible Bright Data startup-program credits
- Credits / constraint: each participant receives `$250` in Bright Data API credits on day 1; project must demonstrably use at least one Bright Data product
- Action: `submit_ready`
- Scout score: `247`
- Why: fastest new hackathon fit for existing vøiddo web-data, lead-intelligence, and outbound tooling; no paid subscription required; direct reuse path from `urweb`, tells prospecting, and revenue-scout infrastructure

## Status (2026-05-15 IDT)

- Live demo: https://voiddo.com/devpost/web-data-unlocked/ (200 OK)
- Backend: `backend/signal_desk.py` — Bright Data Web Unlocker integration ready, tested in direct_fetch mode, proof_score=90 on live target
- GitHub repo: initialized locally at `/root/devpost-lab/web-data-unlocked/` (push blocked: owner PAT expired)
- Submission copy: `/root/devpost-lab/web-data-unlocked/LABLAB-SUBMISSION.md` — paste-ready for lablab.ai form
- README: GitHub-ready with architecture diagram, usage, integration instructions

## Remaining Owner Actions

1. Refresh GitHub PAT at github.com/settings/tokens (scope: `repo`) and push repo to github.com/voidd0/signal-desk
2. Register on lablab.ai with support@voiddo.com on May 25 (hackathon Day 1) — this issues $250 Bright Data credits
3. Run `python3 backend/signal_desk.py --url https://example.com --out output/live-brief.json` with live BD credentials
4. Record 3-min video (fixture demo → live run) on May 25 or 26
5. Submit on lablab.ai before May 31, 11:59pm PT

## Build Rule

This project is under Codex autonomous opportunity ownership. Use Huashu for public visuals, build a real working app, keep Bright Data usage honest, and do not claim a submission until the official platform form is actually completed.
