#!/usr/bin/env node
/**
 * Regression guard for Search Console Review-snippet issues.
 *
 * Forbidden: nested Review objects that also set itemReviewed
 * (directional conflict — Google issue:
 * "A nested '<parent_node>' object can't contain the 'itemReviewed' field").
 *
 * Self-serving LocalBusiness/RealEstateAgent reviews on this site are also
 * ineligible for review snippets — prefer linking to Google Reviews, not
 * reintroducing ReviewJsonLd.
 */
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function rg(pattern) {
  try {
    return execSync(
      [
        "rg -n",
        "--glob '*.ts'",
        "--glob '*.tsx'",
        "--glob '*.js'",
        "--glob '*.jsx'",
        "--glob '!node_modules/**'",
        "--glob '!.next/**'",
        "--glob '!scripts/check-schema-guards.mjs'",
        JSON.stringify(pattern),
        ".",
      ].join(" "),
      { cwd: root, encoding: "utf8" }
    ).trim();
  } catch (err) {
    if (err.status === 1) return "";
    throw err;
  }
}

const hits = rg("itemReviewed");
if (hits) {
  console.error(
    "Schema guard failed: found itemReviewed (do not nest it inside review[] / aggregateRating).\n" +
      "Google: remove itemReviewed from nested Review/AggregateRating.\n\n" +
      hits
  );
  process.exit(1);
}

console.log("Schema guard OK: no itemReviewed in source.");
