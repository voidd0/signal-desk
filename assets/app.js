const fixtureData = {
  product: "signal_desk",
  mode: "fixture",
  target: {
    name: "Northstar Ops",
    website: "https://northstarops.io",
    sector: "fractional revops and GTM systems",
    why_in_demo: "representative of the SMB sites vøiddo already scouts for outbound and partner work"
  },
  retrieval_chain: [
    {
      step: "seed_target",
      status: "pass",
      detail: "accepted homepage URL and created a deterministic crawl envelope",
      proof: ["seed_url=https://northstarops.io", "crawl_scope=homepage,about,contact,case-studies"]
    },
    {
      step: "capture_pages",
      status: "pass",
      detail: "captured fixture snapshots for high-signal public pages",
      proof: ["homepage snapshot stored", "about snapshot stored", "contact snapshot stored", "case studies snapshot stored"]
    },
    {
      step: "extract_signals",
      status: "pass",
      detail: "normalized trust, contact, offer, and freshness signals into a compact dossier",
      proof: ["contact_email present", "cta mismatch detected", "case-study freshness score=low"]
    },
    {
      step: "compose_brief",
      status: "pass",
      detail: "generated proof-linked outreach hooks with uncertainty labels",
      proof: ["3 hooks drafted", "2 risks flagged", "all claims mapped to source snippets"]
    },
    {
      step: "bright_data_live_check",
      status: "blocked",
      detail: "no authenticated Bright Data request captured yet, so live mode stays blocked",
      proof: ["request_log=missing", "response_metadata=missing", "proof_map_from_live_run=missing"]
    }
  ],
  dossier: {
    proof_score: 84,
    summary: "Northstar Ops positions itself as a hands-on revops shop for B2B teams, but its public proof is uneven. The site has direct contact paths and a clear service angle, yet several trust surfaces look stale enough to weaken outbound confidence.",
    outreach_angle: "Lead with a proof-first cleanup offer: update stale credibility surfaces, tighten CTA continuity, and turn the site into a stronger close-assist asset for demos and referrals.",
    personalization_hook: "Their headline pushes operational clarity, but the case-study area looks underpowered compared with the promise on the homepage. That gap is a strong, specific opening for a research-led outbound note.",
    trust_risks: [
      "Primary CTA points to a generic contact form instead of a service-specific conversion route.",
      "Latest visible case-study timestamp is older than the current service narrative, which weakens recency trust.",
      "Partner logos appear without linked proof or context, which makes the social-proof band feel decorative."
    ],
    opportunities: [
      "Offer a compact proof refresh: case-study recap, CTA continuity repair, and contact-path cleanup.",
      "Use the contact and about pages to tailor messaging toward founder-led GTM consultancies rather than generic SaaS.",
      "Turn stale public proof into a before/after demo for future partner scouting."
    ]
  },
  evidence_map: [
    {
      title: "homepage promise",
      url: "fixture://northstarops/homepage",
      snippet: "clearer pipeline decisions for lean B2B teams",
      claim: "The site sells clarity and operating discipline, so a research-led cleanup angle matches the brand."
    },
    {
      title: "contact route mismatch",
      url: "fixture://northstarops/contact",
      snippet: "book a chat",
      claim: "There is a live contact path, but it is generic rather than service-specific, which creates a CTA continuity gap."
    },
    {
      title: "stale proof surface",
      url: "fixture://northstarops/case-studies",
      snippet: "last updated: 2024",
      claim: "Public proof looks older than the current service pitch, creating a freshness risk for outbound trust."
    },
    {
      title: "about page role signal",
      url: "fixture://northstarops/about",
      snippet: "fractional revops systems for founder-led teams",
      claim: "The buyer profile is specific enough to support precise partner or outbound positioning."
    }
  ],
  bright_data_next_path: {
    product: "Web Scraper API",
    why: "Signal Desk needs site-level page capture, structured extraction, and reproducible proof from a known company URL before it needs search-breadth discovery. Web Scraper API is the most direct first step for homepage/about/contact/case-study capture with a tight evidence chain.",
    live_mode_blocker: "No authenticated Bright Data request/response pair has been captured in this repo yet.",
    next_trigger: "The moment Bright Data credits and credentials are active, run one authenticated scrape against a single company URL, store the request metadata plus extracted proof snippets, then unlock the live-mode badge and add a real demo screenshot before May 31, 2026."
  }
};

const liveModeState = {
  headline: "live mode is intentionally blocked",
  summary: "This demo does not claim a Bright Data integration yet. A real live mode requires an authenticated request log, response metadata, proof snippets, and a stored run artifact from an official Bright Data product.",
  checklist: [
    "Bright Data credentials available in the environment",
    "One authenticated Web Scraper API request captured",
    "Response metadata stored locally",
    "Proof snippets linked to URLs and retrieval steps",
    "Screenshot of the real live run added to the support demo"
  ]
};

const fixtureBtn = document.querySelector("#fixtureBtn");
const liveBtn = document.querySelector("#liveBtn");
const modeSummary = document.querySelector("#modeSummary");
const payload = document.querySelector("#payload");
const briefBody = document.querySelector("#briefBody");
const evidenceGrid = document.querySelector("#evidenceGrid");
const pipelineList = document.querySelector("#pipelineList");
const nextBody = document.querySelector("#nextBody");
const proofScore = document.querySelector("#proofScore");
const modeBadge = document.querySelector("#modeBadge");
const targetBadge = document.querySelector("#targetBadge");
const liveState = document.querySelector("#liveState");
const integrationBadge = document.querySelector("#integrationBadge");

function renderFixture() {
  fixtureBtn.classList.add("active");
  liveBtn.classList.remove("active");
  fixtureBtn.setAttribute("aria-selected", "true");
  liveBtn.setAttribute("aria-selected", "false");
  modeSummary.innerHTML = `
    <div class="status-card pass">
      <b>fixture mode is active</b>
      <p>This run is deterministic and support-demo-safe. Every claim below comes from stored fixture evidence, not from an uncaptured live request.</p>
    </div>
  `;
  payload.textContent = JSON.stringify({
    mode: fixtureData.mode,
    target: fixtureData.target.website,
    pages: ["homepage", "about", "contact", "case-studies"],
    proof_required: true,
    bright_data_live_call_captured: false
  }, null, 2);
  briefBody.innerHTML = `
    <article class="brief-panel">
      <small>summary</small>
      <p>${fixtureData.dossier.summary}</p>
    </article>
    <article class="brief-panel accent">
      <small>outreach angle</small>
      <p>${fixtureData.dossier.outreach_angle}</p>
    </article>
    <article class="brief-panel">
      <small>personalization hook</small>
      <p>${fixtureData.dossier.personalization_hook}</p>
    </article>
    <article class="brief-panel list-panel">
      <small>trust risks</small>
      <ul>${fixtureData.dossier.trust_risks.map(item => `<li>${item}</li>`).join("")}</ul>
    </article>
    <article class="brief-panel list-panel">
      <small>opportunities</small>
      <ul>${fixtureData.dossier.opportunities.map(item => `<li>${item}</li>`).join("")}</ul>
    </article>
  `;
  evidenceGrid.innerHTML = fixtureData.evidence_map.map(item => `
    <article class="evidence-card">
      <small>${item.title}</small>
      <p>${item.claim}</p>
      <code>${item.snippet}</code>
      <a href="#desk">${item.url}</a>
    </article>
  `).join("");
  pipelineList.innerHTML = fixtureData.retrieval_chain.map(item => `
    <li data-status="${item.status}">
      <strong>${item.step.replaceAll("_", " ")}</strong>
      <p>${item.detail}</p>
      <span>${item.proof.join(" · ")}</span>
    </li>
  `).join("");
  nextBody.innerHTML = `
    <article class="next-card">
      <small>next Bright Data product path</small>
      <h3>${fixtureData.bright_data_next_path.product}</h3>
      <p>${fixtureData.bright_data_next_path.why}</p>
    </article>
    <article class="next-card blocked">
      <small>remaining blocker</small>
      <p>${fixtureData.bright_data_next_path.live_mode_blocker}</p>
    </article>
    <article class="next-card">
      <small>next trigger before May 31, 2026</small>
      <p>${fixtureData.bright_data_next_path.next_trigger}</p>
    </article>
  `;
  proofScore.textContent = fixtureData.dossier.proof_score;
  modeBadge.textContent = "fixture";
  targetBadge.textContent = "northstarops.io";
  liveState.textContent = "blocked";
  integrationBadge.textContent = "not captured";
}

function renderLiveBlocked() {
  liveBtn.classList.add("active");
  fixtureBtn.classList.remove("active");
  liveBtn.setAttribute("aria-selected", "true");
  fixtureBtn.setAttribute("aria-selected", "false");
  modeSummary.innerHTML = `
    <div class="status-card blocked">
      <b>${liveModeState.headline}</b>
      <p>${liveModeState.summary}</p>
      <ul>${liveModeState.checklist.map(item => `<li>${item}</li>`).join("")}</ul>
    </div>
  `;
  payload.textContent = JSON.stringify({
    mode: "live",
    bright_data_product: fixtureData.bright_data_next_path.product,
    status: "blocked_until_authenticated_capture",
    missing_artifacts: ["request_log", "response_metadata", "proof_map", "screenshot"]
  }, null, 2);
  briefBody.innerHTML = `
    <article class="brief-panel accent">
      <small>honesty rule</small>
      <p>Live mode will not fabricate a dossier from assumptions. Until a real Bright Data run is stored, the app shows the blocker instead of pretending a scrape happened.</p>
    </article>
  `;
  evidenceGrid.innerHTML = `
    <article class="evidence-card blocked-card">
      <small>no live evidence yet</small>
      <p>There is no authenticated request artifact in this first slice. The correct state is blocked, not simulated.</p>
      <code>capture_required=true</code>
      <a href="#next">see the integration trigger</a>
    </article>
  `;
  pipelineList.innerHTML = `
    <li data-status="blocked">
      <strong>bright data live run</strong>
      <p>waiting for credits, credentials, and the first authenticated capture</p>
      <span>no request log · no response metadata · no proof map</span>
    </li>
  `;
  nextBody.innerHTML = `
    <article class="next-card blocked">
      <small>unlock rule</small>
      <p>One official Bright Data Web Scraper API call against a single company URL, stored end to end, unlocks the next milestone.</p>
    </article>
  `;
  proofScore.textContent = "0";
  modeBadge.textContent = "live";
  targetBadge.textContent = "pending";
  liveState.textContent = "blocked";
  integrationBadge.textContent = "waiting";
}

fixtureBtn.addEventListener("click", renderFixture);
liveBtn.addEventListener("click", renderLiveBlocked);

renderFixture();
