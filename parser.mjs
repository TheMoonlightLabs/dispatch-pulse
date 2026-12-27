export function normalizeIssues(raw) {
  const list = Array.isArray(raw) ? raw : (raw && Array.isArray(raw.issues) ? raw.issues : []);
  return list.map((item, idx) => ({
    id: item.id || item.issue_number || idx + 1,
    title: String(item.title || `Issue #${idx + 1}`),
    date: String(item.date || item.published_at || "2026-12-27"),
    category: String(item.category || "ecosystem"),
    summary: String(item.summary || item.excerpt || ""),
    url: String(item.url || "https://themoonlightlabs.github.io/sovereign-dispatch/"),
    highlights: Array.isArray(item.highlights) ? item.highlights.map(String) : [],
  }));
}

export function filterIssues(issues, { query = "", category = "all" } = {}) {
  const q = query.trim().toLowerCase();
  const cat = category.trim().toLowerCase();
  return issues.filter((it) => {
    const catMatch = !cat || cat === "all" || it.category.toLowerCase() === cat;
    if (!catMatch) return false;
    if (!q) return true;
    const hay = `${it.title} ${it.summary} ${it.highlights.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });
}
