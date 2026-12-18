#!/usr/bin/env node
/**
 * Static Site Generation (SSG) pre-renderer & SEO/AEO artifact generator.
 * Renders every EN + UA route from the SSR bundle into clean dist/<route>/index.html
 * and generates sitemap.xml, robots.txt, llms.txt, manifest.json, and security.txt.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const APP_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = path.join(APP_DIR, "dist");
const SSR_ENTRY = path.join(APP_DIR, "dist-ssr", "entry-server.js");

function outputFileForRoute(routePath) {
  const clean = routePath.replace(/^\/+/, "");
  if (!clean) return path.join(DIST_DIR, "index.html");
  return path.join(DIST_DIR, clean, "index.html");
}

async function main() {
  const template = await fs.readFile(path.join(DIST_DIR, "index.html"), "utf8");
  const serverModule = await import(pathToFileURL(SSR_ENTRY).href);
  const { renderRoute, getAllLocalizedRoutes, SITE, CASES, ARTICLES } = serverModule;

  const routes = getAllLocalizedRoutes();
  console.log(`Pre-rendering ${routes.length} localized routes...`);

  for (const r of routes) {
    const { html, head, lang } = renderRoute(r.path);
    const rendered = template
      .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", html);

    const outPath = outputFileForRoute(r.path);
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, rendered, "utf8");
  }

  // Generate 404.html
  {
    const { html, head, lang } = renderRoute("/404-not-found");
    const rendered404 = template
      .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", html);
    await fs.writeFile(path.join(DIST_DIR, "404.html"), rendered404, "utf8");
  }

  // Generate sitemap.xml with bidirectional hreflang alternates
  const enRoutes = routes.filter((r) => r.locale === "en");
  const sitemapEntries = enRoutes
    .map((r) => {
      const enUrl = `${SITE.domain}${r.path}`;
      const ukPath = r.basePath === "/" ? "/ua" : `/ua${r.basePath}`;
      const ukUrl = `${SITE.domain}${ukPath}`;
      const urls = [enUrl, ukUrl];
      return urls
        .map(
          (loc) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="uk" href="${ukUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>`
        )
        .join("\n");
    })
    .join("\n");

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;
  await fs.writeFile(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf8");

  // Generate robots.txt (explicitly welcoming search + AI citation crawlers)
  const robotsTxt = `# ${SITE.brand} — ${SITE.author.nameEn}
# ${SITE.domain}

User-agent: *
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

Sitemap: ${SITE.domain}/sitemap.xml
`;
  await fs.writeFile(path.join(DIST_DIR, "robots.txt"), robotsTxt, "utf8");

  // Generate llms.txt directly from source of truth
  const llmsTxt = `# ${SITE.brand} — ${SITE.author.nameEn}

> ${SITE.seo.en.description}

## Principal & Contact

- **Architect:** ${SITE.author.nameEn} (${SITE.author.roleEn})
- **Website:** ${SITE.domain}/
- **Ukrainian version:** ${SITE.domain}/ua
- **LinkedIn:** ${SITE.author.linkedin}
- **Timezone:** ${SITE.author.timezone}

## Core Pages

- [Home](${SITE.domain}/): Positioning, five core AI capabilities, solo delivery advantages, and direct contact.
- [Methodology](${SITE.domain}/methodology): Five checkpoints, four right-sized paths (PoC, Bounded Build, Full Production, Rescue), and the 6-artifact Discovery Blueprint.
- [Benchmarking](${SITE.domain}/benchmarking): Honest comparison of Off-the-Shelf SaaS, Dev Agency, In-House ML Team, and Independent AI Architect.
- [Specialisations](${SITE.domain}/specialisations): LLMs & Extraction, RAG & Knowledge, AI Agents, Search & Personalisation, Document & Vision AI across E-Commerce, B2B Operations, SaaS, and Private VPC.
- [Data Foundation](${SITE.domain}/data-foundation): Upstream contracts, identity resolution, ACLs, golden evaluation datasets, and operational telemetry.
- [AI Readiness Quiz](${SITE.domain}/expert-quiz): Interactive 8-question weighted readiness assessment across Data, Problem, Ownership, and Risk.
- [Book a Feasibility Call](${SITE.domain}/book-a-call): Free 2-hour technical feasibility session directly with ${SITE.author.nameEn}.
- [Ask an Architect (Async)](${SITE.domain}/architect-feedback): Structured written feedback within one business day.

## Reference Architectures & Cases

${CASES.map((c) => `- [${c.headline.en}](${SITE.domain}/case-studies/${c.slug}): ${c.metric.en} (${c.industry.en}, ${c.timeline.en}).`).join("\n")}

## Engineering Articles (100% EN + UA Parity)

${ARTICLES.map((a) => `- [${a.title.en}](${SITE.domain}/articles/${a.slug}): ${a.excerpt.en}`).join("\n")}
`;
  await fs.writeFile(path.join(DIST_DIR, "llms.txt"), llmsTxt, "utf8");

  // Generate manifest.json
  const manifest = {
    name: `${SITE.brand} — ${SITE.author.nameEn}`,
    short_name: SITE.brand,
    description: SITE.seo.en.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#0b0d12",
    theme_color: "#0b0d12",
    lang: "en",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }],
  };
  await fs.writeFile(path.join(DIST_DIR, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n", "utf8");

  // Generate .well-known/security.txt
  const securityTxt = `Contact: ${SITE.author.linkedin}
Canonical: ${SITE.domain}/.well-known/security.txt
Preferred-Languages: en, uk
Expires: 2027-12-31T23:59:59.000Z
`;
  await fs.mkdir(path.join(DIST_DIR, ".well-known"), { recursive: true });
  await fs.writeFile(path.join(DIST_DIR, ".well-known", "security.txt"), securityTxt, "utf8");

  // Clean temporary SSR bundle directory
  await fs.rm(path.join(APP_DIR, "dist-ssr"), { recursive: true, force: true });

  console.log(
    `SSG complete: ${routes.length} HTML routes + 404.html + sitemap.xml + robots.txt + llms.txt + manifest.json + security.txt`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
