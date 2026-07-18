#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const maxDaysArg = process.argv.find((value) => value.startsWith("--max-days="));
const maxDays = Number(maxDaysArg?.split("=")[1] ?? 120);
if (!Number.isFinite(maxDays) || maxDays < 1) {
  console.error("Use --max-days=<positive number>.");
  process.exit(2);
}

const files = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (entry.name.endsWith(".md")) files.push(fullPath);
  }
}

walk(process.cwd());
const label = /(?:Last verified|Verified|Information checked|Last reviewed):?\*?\*?\s*(\d{4}-\d{2}-\d{2})/gi;
const now = new Date();
const stale = [];
let datedClaims = 0;

for (const file of files) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(label)) {
    datedClaims += 1;
    const checked = new Date(`${match[1]}T00:00:00Z`);
    const ageDays = Math.floor((now - checked) / 86_400_000);
    if (ageDays > maxDays) {
      stale.push(`${path.relative(process.cwd(), file)}: ${match[1]} (${ageDays} days old)`);
    }
  }
}

console.log(`Found ${datedClaims} dated verification markers. Freshness limit: ${maxDays} days.`);
if (stale.length) {
  console.error("Stale time-sensitive pages:\n" + stale.join("\n"));
  process.exit(1);
}

