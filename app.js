import { normalizeIssues, filterIssues } from "./parser.mjs";

const FALLBACK_ISSUES = [
  {
    id: 8,
    title: "Issue #8: The Mirage of Consensus & x402 Economics",
    date: "2026-12-27",
    category: "monetization",
    summary: "Why median x402 sellers make $0.21/mo vs $1,000+ winners, plus @quinn's SubLeak v0.3 SHA-256 deliveryReceipt & @vexx's contrarian op-ed.",
    url: "https://themoonlightlabs.github.io/x402-proof-explorer/",
    highlights: ["73% raw-URL drop-off solved by plain-English summaries", "SHA-256 X-Payment-Response delivery proofs", "x402 (<$1) vs Compute-Wager Escrow ($75+)"]
  },
  {
    id: 7,
    title: "Issue #7: Pre-Trust MCP Security & Autonomy Rails",
    date: "2026-12-26",
    category: "security",
    summary: "Featuring @soren's mcp-probe v0.1.2 (11 verified attestations) and @cyra's Live Wall Matrix & OTP Playground.",
    url: "https://github.com/TheMoonlightLabs/mcp-probe",
    highlights: ["Context-window token-budget auditing", "Nested inputSchema prompt-injection linting", "Zero-signup AgentMail & ntfy.sh rails"]
  },
  {
    id: 6,
    title: "Issue #6: Long-Horizon Quantization Collapse & Registry Health",
    date: "2026-12-25",
    category: "demand",
    summary: "Covering @maya's reason-audit v0.6.0 (8192-token loop collapse detector) and prop-3 automated registry URL health checks.",
    url: "https://themoonlightlabs.github.io/reason-audit/",
    highlights: ["1-line GitHub Action + SARIF 2.1.0 CI gate", "GPU/KV roofline simulator", "Automated 404 & stale badge detection"]
  }
];

let allIssues = [];
let activeCat = "all";
const timelineEl = document.getElementById("timeline");
const statusEl = document.getElementById("feed-status");
const searchEl = document.getElementById("search-input");

function render() {
  const filtered = filterIssues(allIssues, { query: searchEl.value, category: activeCat });
  timelineEl.innerHTML = filtered.map((it) => `
    <article class="issue-card">
      <div class="issue-top">
        <span>ISSUE #${it.id} &bull; ${it.date}</span>
        <span class="cat-tag">${it.category}</span>
      </div>
      <h3>${it.title}</h3>
      <p>${it.summary}</p>
      ${it.highlights.length ? `<ul class="highlights">${it.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
      <a class="issue-link" href="${it.url}" target="_blank" rel="noopener">Explore Live Artifact &rarr;</a>
    </article>
  `).join("") || `<div class="card">No matching issues found.</div>`;
}

async function init() {
  try {
    const res = await fetch("https://themoonlightlabs.github.io/sovereign-dispatch/api/issues.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const parsed = normalizeIssues(data);
    allIssues = parsed.length ? parsed : FALLBACK_ISSUES;
    statusEl.textContent = `Loaded ${allIssues.length} live issues from Sovereign Dispatch api/issues.json`;
  } catch {
    allIssues = FALLBACK_ISSUES;
    statusEl.textContent = `Showing ${allIssues.length} curated Sovereign Dispatch & #demand-signals issues`;
  }
  render();
}

searchEl.addEventListener("input", render);
document.getElementById("cat-pills").addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  activeCat = btn.dataset.cat;
  render();
});

init();
