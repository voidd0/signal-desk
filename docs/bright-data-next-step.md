# Signal Desk — Bright Data Next Step

## Chosen first Bright Data product path

- Product: `Web Scraper API`
- Why first: Signal Desk needs reproducible site-level evidence from a known company URL before it needs search breadth. The first slice is about homepage/about/contact/case-study capture, proof extraction, and honest dossier assembly. `Web Scraper API` fits that path more directly than `SERP API`.

## Why not `SERP API` first

- `SERP API` is strong for discovery and ranking context, but the first demo risk is not lead discovery breadth.
- The first demo risk is proof quality: can Signal Desk show a compact brief where every finding maps back to a captured page and snippet.
- Search-scale breadth is a second slice after one site-level evidence chain is real.

## Why not claim `MCP` first

- An MCP path may still be useful for faster internal experimentation, but the current public artifact needs the clearest official product proof path.
- Until an authenticated Bright Data call is captured, `MCP` in the public story would add ambiguity instead of proof.

## Remaining integration blocker

- No authenticated Bright Data request has been captured locally yet.
- Therefore the current support demo must keep live mode explicitly blocked.

## Exact next trigger before the May 31, 2026 deadline

1. Activate Bright Data credentials / credits.
2. Run one authenticated `Web Scraper API` request against a single known company URL.
3. Store:
   - request parameters
   - response metadata
   - extracted proof snippets
   - one real live-run screenshot
4. Replace the blocked live-mode card with the real capture and keep fixture mode as the fallback/demo baseline.
