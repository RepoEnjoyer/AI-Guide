#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const markdownFiles = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(fullPath);
    else if (entry.name.endsWith(".md")) markdownFiles.push(fullPath);
  }
}

// This matches GitHub-style anchors closely enough for the guide's headings.
function githubSlug(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function anchorsFor(file) {
  const counts = new Map();
  const anchors = new Set();
  const text = fs.readFileSync(file, "utf8");
  for (const line of text.split(/\r?\n/)) {
    const match = /^(#{1,6})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;
    const base = githubSlug(match[2]);
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    anchors.add(count === 0 ? base : `${base}-${count}`);
  }
  return anchors;
}

walk(root);
const anchorCache = new Map();
const failures = [];
const linkPattern = /\[[^\]]*\]\(([^)]+)\)/g;

for (const file of markdownFiles) {
  const text = fs.readFileSync(file, "utf8");
  for (const match of text.matchAll(linkPattern)) {
    const raw = match[1].trim().replace(/^<|>$/g, "");
    if (!raw || /^(https?:|mailto:|data:)/i.test(raw)) continue;
    const [rawPath, rawAnchor] = raw.split("#", 2);
    const target = rawPath
      ? path.resolve(path.dirname(file), decodeURIComponent(rawPath))
      : file;
    if (!fs.existsSync(target)) {
      failures.push(`${path.relative(root, file)} -> missing ${raw}`);
      continue;
    }
    if (rawAnchor && target.endsWith(".md")) {
      if (!anchorCache.has(target)) anchorCache.set(target, anchorsFor(target));
      const anchor = decodeURIComponent(rawAnchor).toLowerCase();
      if (!anchorCache.get(target).has(anchor)) {
        failures.push(`${path.relative(root, file)} -> missing anchor ${raw}`);
      }
    }
  }
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Checked ${markdownFiles.length} Markdown files: internal links and anchors resolve.`);

