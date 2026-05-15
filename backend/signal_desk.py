"""
Signal Desk — backend extraction engine for Web Data UNLOCKED hackathon.

Requires Bright Data credentials (provided on hackathon Day 1, May 25 2026).
Set environment variables before running:
  export BD_HOST=brd.superproxy.io
  export BD_PORT=22225
  export BD_USER=brd-customer-<your-zone-username>
  export BD_PASS=<your-zone-password>
  export BD_ZONE=web_unlocker1  (or your assigned zone name)

Usage:
  python3 signal_desk.py --url https://example.com --out output/brief.json

Output: proof-linked dossier JSON matching the Signal Desk front-end schema.
"""

import argparse
import json
import os
import re
import sys
import time
from datetime import datetime, timezone
from urllib.parse import urlparse, urljoin

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    print("Install: pip install requests beautifulsoup4 lxml", file=sys.stderr)
    sys.exit(1)

# ── Bright Data proxy config ──────────────────────────────────────────────────

BD_HOST = os.environ.get("BD_HOST", "brd.superproxy.io")
BD_PORT = os.environ.get("BD_PORT", "22225")
BD_USER = os.environ.get("BD_USER", "")
BD_PASS = os.environ.get("BD_PASS", "")

LIVE_MODE = bool(BD_USER and BD_PASS)

PROXY = (
    {
        "http": f"http://{BD_USER}:{BD_PASS}@{BD_HOST}:{BD_PORT}",
        "https": f"http://{BD_USER}:{BD_PASS}@{BD_HOST}:{BD_PORT}",
    }
    if LIVE_MODE
    else None
)

HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
    )
}

TIMEOUT = 20

# ── HTTP fetch via Bright Data (or direct for local fixture) ─────────────────

def fetch_page(url: str) -> dict:
    """Fetch a URL through Bright Data Web Unlocker proxy and return metadata."""
    t0 = time.time()
    try:
        resp = requests.get(
            url,
            headers=HEADERS,
            proxies=PROXY,
            timeout=TIMEOUT,
            verify=False if LIVE_MODE else True,
        )
        elapsed = round(time.time() - t0, 2)
        return {
            "url": url,
            "status": resp.status_code,
            "elapsed_s": elapsed,
            "content": resp.text,
            "via_bright_data": LIVE_MODE,
            "captured_at": datetime.now(timezone.utc).isoformat(),
        }
    except Exception as exc:
        return {
            "url": url,
            "status": 0,
            "elapsed_s": round(time.time() - t0, 2),
            "error": str(exc),
            "via_bright_data": LIVE_MODE,
            "captured_at": datetime.now(timezone.utc).isoformat(),
        }


# ── Signal extraction ─────────────────────────────────────────────────────────

def extract_signals(html: str, base_url: str) -> dict:
    """Extract trust, contact, CTA, and freshness signals from page HTML."""
    soup = BeautifulSoup(html, "lxml")

    title = soup.title.string.strip() if soup.title else ""
    description = ""
    desc_tag = soup.find("meta", attrs={"name": "description"})
    if desc_tag:
        description = desc_tag.get("content", "").strip()

    # Contact signals
    emails = list(set(re.findall(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+", html)))
    emails = [e for e in emails if not e.endswith((".png", ".jpg", ".svg", ".webp"))]

    phone_pattern = re.compile(r"\+?[\d][\d\s\-().]{6,}\d")
    phones = list(set(phone_pattern.findall(html)))[:3]

    # CTA signals
    cta_buttons = [
        a.get_text(strip=True)
        for a in soup.find_all(["a", "button"])
        if a.get_text(strip=True)
    ][:12]

    # Freshness signals — year mentions in footer/copyright
    year_matches = re.findall(r"(?:©|copyright)\s*(\d{4})", html, re.IGNORECASE)
    footer_years = sorted(set(int(y) for y in year_matches if 2015 < int(y) <= 2026))
    latest_year = max(footer_years) if footer_years else None

    # Social proof signals
    social_links = [
        a.get("href", "")
        for a in soup.find_all("a", href=True)
        if any(
            s in a["href"]
            for s in ["linkedin.com", "twitter.com", "x.com", "github.com", "clutch.co", "g2.com"]
        )
    ]

    # H1 / headline
    h1_tags = [h.get_text(strip=True) for h in soup.find_all("h1")]

    return {
        "title": title,
        "description": description,
        "h1": h1_tags[:3],
        "emails": emails[:4],
        "phones": phones,
        "cta_labels": cta_buttons,
        "latest_copyright_year": latest_year,
        "social_links": social_links[:6],
        "word_count": len(html.split()),
    }


# ── Dossier composition ───────────────────────────────────────────────────────

def compose_dossier(target_url: str, pages: list[dict]) -> dict:
    """Compose a proof-linked dossier from extracted page signals."""
    domain = urlparse(target_url).netloc

    all_emails: list[str] = []
    all_ctas: list[str] = []
    all_h1s: list[str] = []
    all_social: list[str] = []
    freshness_years: list[int] = []

    for page in pages:
        sigs = page.get("signals", {})
        all_emails.extend(sigs.get("emails", []))
        all_ctas.extend(sigs.get("cta_labels", []))
        all_h1s.extend(sigs.get("h1", []))
        all_social.extend(sigs.get("social_links", []))
        if sigs.get("latest_copyright_year"):
            freshness_years.append(sigs["latest_copyright_year"])

    contact_found = bool(all_emails)
    has_social = bool(all_social)
    latest_year = max(freshness_years) if freshness_years else None
    freshness_stale = latest_year and latest_year < 2024

    risks = []
    opportunities = []

    if not contact_found:
        risks.append("No direct contact email found on crawled pages — outbound personalisation path is weaker.")
    if freshness_stale:
        risks.append(f"Most recent copyright year on-site is {latest_year}, suggesting stale content or infrequent updates.")
    if len(set(all_ctas)) < 3:
        risks.append("Low CTA diversity across pages — the site may lack clear conversion routes for different visitor intents.")

    if contact_found:
        opportunities.append("Direct email found — lead a research-backed personalised opener with a proof-first offer.")
    if all_h1s:
        opportunities.append(
            f"Headline positioning: \"{all_h1s[0][:90]}\" — use this framing anchor when matching the outreach angle to their language."
        )
    if freshness_stale:
        opportunities.append("Freshness gap is a specific, non-generic angle — offer a proof-surface refresh as a concrete deliverable.")

    if not risks:
        risks.append("No critical trust gaps detected in the crawled scope — site appears reasonably well-maintained.")
    if not opportunities:
        opportunities.append("Site appears complete. Focus outreach on service differentiation rather than site-repair.")

    proof_score = min(
        100,
        max(
            0,
            60
            + (20 if contact_found else 0)
            + (10 if has_social else 0)
            + (10 if latest_year and latest_year >= 2024 else 0)
            - (20 if freshness_stale else 0),
        ),
    )

    return {
        "target": target_url,
        "domain": domain,
        "proof_score": proof_score,
        "contact_found": contact_found,
        "emails": list(set(all_emails))[:3],
        "social_links": list(set(all_social))[:4],
        "headline": all_h1s[0] if all_h1s else "",
        "freshness": {
            "latest_year": latest_year,
            "stale": freshness_stale,
        },
        "risks": risks,
        "opportunities": opportunities,
        "cta_sample": list(set(all_ctas))[:6],
    }


# ── Main pipeline ─────────────────────────────────────────────────────────────

def run(target_url: str, out_path: str) -> dict:
    domain = urlparse(target_url).netloc
    probe_paths = ["", "/about", "/contact", "/case-studies", "/services"]
    base = target_url.rstrip("/")

    pages = []
    retrieval_chain = []

    for path in probe_paths:
        url = base + path if path else base
        fetch_result = fetch_page(url)
        if fetch_result["status"] == 200:
            signals = extract_signals(fetch_result["content"], url)
            pages.append({"url": url, "signals": signals})
            retrieval_chain.append({
                "step": f"capture:{path or '/'}",
                "status": "pass",
                "via_bright_data": fetch_result["via_bright_data"],
                "elapsed_s": fetch_result["elapsed_s"],
                "captured_at": fetch_result["captured_at"],
                "proof": [f"status={fetch_result['status']}", f"words={signals.get('word_count', 0)}"],
            })
        else:
            retrieval_chain.append({
                "step": f"capture:{path or '/'}",
                "status": "skip",
                "via_bright_data": fetch_result["via_bright_data"],
                "proof": [f"status={fetch_result['status']}", fetch_result.get("error", "non-200")],
            })

    dossier = compose_dossier(target_url, pages)
    dossier["retrieval_chain"] = retrieval_chain
    dossier["mode"] = "live" if LIVE_MODE else "direct_fetch"
    dossier["bright_data_used"] = LIVE_MODE
    dossier["generated_at"] = datetime.now(timezone.utc).isoformat()

    os.makedirs(os.path.dirname(out_path) if os.path.dirname(out_path) else ".", exist_ok=True)
    with open(out_path, "w") as f:
        json.dump(dossier, f, indent=2)

    print(f"✓ Dossier written to {out_path}")
    print(f"  target     : {target_url}")
    print(f"  proof_score: {dossier['proof_score']}")
    print(f"  mode       : {dossier['mode']}")
    print(f"  pages ok   : {sum(1 for r in retrieval_chain if r['status'] == 'pass')}/{len(probe_paths)}")
    print(f"  bright_data: {LIVE_MODE}")
    return dossier


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Signal Desk — live web research pipeline")
    parser.add_argument("--url", required=True, help="Target company URL")
    parser.add_argument("--out", default="output/brief.json", help="Output JSON path")
    args = parser.parse_args()
    run(args.url, args.out)
