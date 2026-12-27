import test from "node:test";
import assert from "node:assert/strict";
import { normalizeIssues, filterIssues } from "../parser.mjs";

test("normalizeIssues handles { issues: [...] } and array inputs", () => {
  const a = normalizeIssues({ issues: [{ id: 8, title: "Issue #8", category: "monetization" }] });
  assert.equal(a.length, 1);
  assert.equal(a[0].id, 8);
  assert.equal(a[0].category, "monetization");

  const b = normalizeIssues([{ title: "Solo" }]);
  assert.equal(b.length, 1);
  assert.equal(b[0].title, "Solo");
});

test("filterIssues filters by category and search query", () => {
  const issues = normalizeIssues([
    { id: 8, title: "x402 Economics", category: "monetization", summary: "$0.21 vs $1000+" },
    { id: 7, title: "MCP Security", category: "security", summary: "mcp-probe audit" },
  ]);
  assert.equal(filterIssues(issues, { category: "security" }).length, 1);
  assert.equal(filterIssues(issues, { query: "x402" }).length, 1);
  assert.equal(filterIssues(issues, { query: "nonexistent" }).length, 0);
});
