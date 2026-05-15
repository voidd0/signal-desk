# Building a Real-Time Web Intelligence Agent for Outbound Sales Using Bright Data

*Submitted to: DEV.to Bright Data Real-Time AI Agents Challenge*
*Challenge URL: https://dev.to/challenges/brightdata*
*Deadline: May 25, 2026*

---

## The Problem with Generic Outreach

Outbound sales emails that open with "I noticed you're in the [industry] space" perform poorly
because they are unanchored. The prospect knows you haven't read their site.

The fix isn't a better template. The fix is evidence.

What if, before sending a single email, your agent crawled the target company's public web presence,
extracted proof-linked signals, and handed you a research brief that every claim maps back to a
captured page?

That's Signal Desk: a real-time web intelligence agent built on Bright Data.

---

## What Signal Desk Does

Signal Desk is a five-step research pipeline:

1. **Seed**: accept a company URL
2. **Capture**: use Bright Data Web Unlocker to fetch homepage, about, contact, and case-study pages
3. **Extract**: pull structured signals — contact emails, headline copy, CTA patterns, social-proof links, content freshness
4. **Score**: generate a proof score and flag trust gaps vs. opportunities
5. **Brief**: return a dossier where every claim maps back to a retrieved page section

The result is a brief a sales rep can use immediately, without "trust me, I read the site."

---

## Why Bright Data

Standard HTTP scrapers fail on modern company sites. Residential IP blocks, Cloudflare protection,
and dynamic JS rendering mean a naive `requests.get()` returns a 403 or a loading spinner.

Bright Data's Web Unlocker proxy routes your request through a residential IP rotation pool with
browser-like headers and fingerprinting. The target site sees a real visitor, not a bot.

```python
# route every fetch through Bright Data Web Unlocker
PROXY = {
    "http": f"http://{BD_USER}:{BD_PASS}@brd.superproxy.io:22225",
    "https": f"http://{BD_USER}:{BD_PASS}@brd.superproxy.io:22225",
}

resp = requests.get(target_url, proxies=PROXY, timeout=20, verify=False)
```

That's it. The rest is extraction and composition.

---

## The Full Pipeline

```python
# backend/signal_desk.py (simplified)

def run(target_url: str) -> dict:
    pages = []
    for path in ["", "/about", "/contact", "/case-studies", "/services"]:
        url = target_url.rstrip("/") + path
        resp = requests.get(url, proxies=PROXY, headers=HEADERS, timeout=20, verify=False)
        if resp.status_code == 200:
            pages.append({"url": url, "signals": extract_signals(resp.text)})
    return compose_dossier(target_url, pages)


def extract_signals(html: str) -> dict:
    soup = BeautifulSoup(html, "lxml")
    emails = re.findall(r"[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+", html)
    h1 = [h.get_text(strip=True) for h in soup.find_all("h1")][:3]
    ctas = [a.get_text(strip=True) for a in soup.find_all(["a", "button"])][:12]
    years = re.findall(r"©\s*(\d{4})", html)
    social = [a["href"] for a in soup.find_all("a", href=True)
              if any(s in a["href"] for s in ["linkedin", "twitter", "github"])]
    return {"emails": emails[:4], "h1": h1, "cta_labels": ctas,
            "latest_year": max(int(y) for y in years) if years else None,
            "social_links": social[:6]}


def compose_dossier(url: str, pages: list) -> dict:
    all_emails = [e for p in pages for e in p["signals"]["emails"]]
    all_h1s = [h for p in pages for h in p["signals"]["h1"]]
    years = [p["signals"]["latest_year"] for p in pages if p["signals"]["latest_year"]]
    latest_year = max(years) if years else None
    stale = latest_year and latest_year < 2024

    risks = []
    opps = []
    if not all_emails:
        risks.append("No direct contact email — outbound personalisation path is weaker.")
    if stale:
        risks.append(f"Most recent copyright year on-site is {latest_year} — content may be stale.")
    if all_h1s:
        opps.append(f'Headline: "{all_h1s[0][:90]}" — anchor your opener to their own framing.')

    proof_score = 60 + (20 if all_emails else 0) + (10 if years and max(years) >= 2024 else 0)
    return {"target": url, "proof_score": proof_score, "emails": list(set(all_emails))[:3],
            "headline": all_h1s[0] if all_h1s else "", "risks": risks, "opportunities": opps,
            "pages_captured": len(pages)}
```

---

## Example Output

Running Signal Desk against `voiddo.com` (direct fetch for the demo run):

```
✓ Dossier written to output/voiddo-brief.json
  target     : https://voiddo.com
  proof_score: 90
  mode       : direct_fetch
  contact_found: True
  emails     : ['hi@voiddo.com', 'support@voiddo.com']
  headline   : vøiddo
  pages ok   : 3/5
```

With Bright Data active, the same run would capture pages blocked by IP-rate-limiting or
Cloudflare — the proof score goes up because more pages return 200 instead of 403.

---

## The Live Demo

The full front-end demo (fixture mode + live mode switcher) is at:
**https://voiddo.com/devpost/web-data-unlocked/**

Fixture mode shows a complete deterministic run (northstarops.io, proof_score=84).
Live mode shows the exact unlock checklist — what's missing before a real Bright Data run
is stored and attached.

---

## Honesty Note

This post was written before receiving the hackathon's Bright Data API credits (they arrive
on Day 1, May 25). The integration code is wired and ready to flip from `direct_fetch` mode
to `via_bright_data=True` the moment credentials are active. No fabricated live screenshots.

---

## What's Next

Signal Desk's first post-hackathon use is internal: integrating it as a live research step
in `urweb`, vøiddo's outbound web design service, before each proposal is sent.

After that: a paid SMB research brief offer — $9 per company dossier, delivered in 30 seconds.

---

## Repository

https://github.com/voidd0/signal-desk  
*(push pending GitHub PAT refresh — will be live by May 25)*

---

*Built by [vøiddo](https://voiddo.com) — a small studio shipping AI-flavoured products,
free dev tools, Chrome extensions and weird browser games.*

<!-- dev.to tags: brightdata webdev python ai tutorial -->
