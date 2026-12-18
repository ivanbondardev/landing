#!/usr/bin/env node
/**
 * Build verification gate:
 * 1. Verifies 100% EN <-> UA route parity (every EN page has a matching pre-rendered /ua page)
 * 2. Verifies zero internal HTML comments leak into production HTML
 * 3. Verifies every internal link (<a href="/...">) resolves to a real pre-rendered route or file
 * 4. Reports code-split JS/CSS asset sizes
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(APP_DIR, "dist");

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

async function main() {
  const allFiles = await walk(DIST_DIR);
  const relFiles = new Set(allFiles.map((f) => path.relative(DIST_DIR, f).split(path.sep).join("/")));

  const htmlFiles = [...relFiles].filter((f) => f.endsWith(".html") && f !== "404.html").sort();
  const enHtml = htmlFiles.filter((f) => !f.startsWith("ua/"));
  const ukHtml = htmlFiles.filter((f) => f.startsWith("ua/"));

  const errors = [];

  // 1. EN <-> UA parity check
  for (const f of enHtml) {
    const expectedUk = f === "index.html" ? "ua/index.html" : `ua/${f}`;
    if (!relFiles.has(expectedUk)) {
      errors.push(`Missing UA counterpart for ${f}: expected ${expectedUk}`);
    }
  }
  for (const f of ukHtml) {
    const expectedEn = f === "ua/index.html" ? "index.html" : f.slice(3);
    if (!relFiles.has(expectedEn)) {
      errors.push(`Missing EN counterpart for ${f}: expected ${expectedEn}`);
    }
  }

  // 2. HTML quality, canonical, lang, zero comment leaks, and internal link integrity
  for (const rel of htmlFiles) {
    const html = await fs.readFile(path.join(DIST_DIR, rel), "utf8");
    const isUk = rel.startsWith("ua/");

    // No human/internal HTML comments left in production output (allow React 19 hydration markers <!--$--> / <!--/$--> / <!-- -->)
    const comments = [...html.matchAll(/<!--([\s\S]*?)-->/g)].filter(
      (m) => !/^(\$|\/\$|\s*)$/.test(m[1])
    );
    if (comments.length > 0) {
      errors.push(`HTML comment leaked in ${rel}: ${comments[0][0].slice(0, 60)}`);
    }

    // Correct html lang
    const langMatch = html.match(/<html lang="([^"]+)">/);
    const expectedLang = isUk ? "uk" : "en";
    if (!langMatch || langMatch[1] !== expectedLang) {
      errors.push(`Wrong <html lang> in ${rel}: got ${langMatch?.[1]}, expected ${expectedLang}`);
    }

    // Every pre-rendered page must render a non-empty <h1>
    if (!/<h1[^>]*>[\s\S]+?<\/h1>/.test(html)) {
      errors.push(`Missing <h1> content in ${rel}`);
    }

    // Canonical must not fall back to "/" for non-root pages
    const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
    if (!canonMatch) {
      errors.push(`Missing canonical in ${rel}`);
    } else if (rel !== "index.html" && canonMatch[1].endsWith(".dev/")) {
      errors.push(`SPA-fallback canonical detected in ${rel}: ${canonMatch[1]}`);
    }

    // Internal links check
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const target = m[1];
      const clean = target.replace(/^\/+/, "");
      const existsDirect = relFiles.has(clean);
      const existsRoute = clean === "" ? relFiles.has("index.html") : relFiles.has(`${clean}/index.html`);
      if (!existsDirect && !existsRoute) {
        errors.push(`Broken internal link in ${rel}: ${target}`);
      }
    }
  }

  // 3. Report bundle sizes
  const assetFiles = [...relFiles].filter((f) => f.startsWith("assets/")).sort();
  const jsFiles = assetFiles.filter((f) => f.endsWith(".js"));
  const cssFiles = assetFiles.filter((f) => f.endsWith(".css"));

  console.log("=== BUILD VERIFICATION SUMMARY ===");
  console.log(`Pre-rendered HTML pages: ${htmlFiles.length} (EN: ${enHtml.length}, UA: ${ukHtml.length})`);
  console.log(`Code-split JS chunks: ${jsFiles.length}`);
  for (const jf of jsFiles) {
    const stat = await fs.stat(path.join(DIST_DIR, jf));
    console.log(`  ${jf}: ${(stat.size / 1024).toFixed(1)} KB`);
  }
  for (const cf of cssFiles) {
    const stat = await fs.stat(path.join(DIST_DIR, cf));
    console.log(`  ${cf}: ${(stat.size / 1024).toFixed(1)} KB`);
  }

  if (errors.length > 0) {
    console.error("\nVERIFICATION FAILED:");
    for (const err of errors) console.error("  - " + err);
    process.exit(1);
  }

  console.log("\nALL CHECKS PASSED: 100% EN/UA parity, 0 leaked HTML comments, 0 broken internal links.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
