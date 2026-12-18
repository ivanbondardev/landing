# `ivbon.dev` — Independent AI Solution Architect Website

Built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + SSG Prerender**.

## Key Improvements Over `remilink.com`

1. **Honest Solo-Architect Positioning:** Written for a solo Principal AI Solution Architect (`Ivan Bondar`), with 100% alignment between visible copy and `Person` / `ProfessionalService` JSON-LD (no agency/company claims contradicting founder-CV reality).
2. **100% Bilingual EN + UA Parity (Enforced at Build Time):** Every route, case blueprint, article, quiz question, and meta tag exists in both English (`/`) and Ukrainian (`/ua`). `scripts/verify-build.mjs` fails the build if any route lacks its counterpart, has a missing `<h1>`, or falls back to root canonical.
3. **Full Dark + Light Themes (Zero FOUC):** Production-ready Dark and Light palettes with system preference detection, `localStorage` persistence, and an instant toggle in the header.
4. **Code-Split Modular Bundle:** 17 lazy-loaded route chunks instead of a single 1.4 MB monolithic JS file, plus self-hosted `Inter` and `JetBrains Mono` fonts.
5. **Clean Production Output:** Zero leaked internal comments in HTML; automated generation of `sitemap.xml`, `robots.txt`, `llms.txt`, `manifest.json`, `.well-known/security.txt`, and `404.html` directly from the TypeScript source of truth.
6. **Zero-Backend Lead Flow (Optional API Ready):** `/book-a-call` and `/architect-feedback` work statically out of the box via 1-click structured brief copy + LinkedIn handoff (plus optional `SITE.formEndpoint` for direct JSON POST).

## Commands

```bash
cd /workspace/remilink/app
npm run dev      # Start Vite dev server
npm run build    # Typecheck + Client/SSR build + 50-page SSG prerender + Parity/Link verification
npm run preview  # Serve static dist/ build locally at http://127.0.0.1:4174/
```

## Where to Customize Content

- **Personal info, contacts, domain, optional form endpoint:** `src/config/site.ts`
- **Portrait image:** `public/images/ivan-bondar.jpg`
- **Case studies / reference architectures:** `src/data/cases.ts`
- **Articles:** `src/data/articles.ts`
- **Methodology, checkpoints, artifacts & benchmarking:** `src/data/methodology.ts`
- **Specialisations & Data Foundation:** `src/data/specialisations.ts`
- **AI Readiness Quiz:** `src/data/quiz.ts`

## Deployment (GitHub Pages)

Ready out of the box for **GitHub Pages** with custom domain `ivbon.dev`:

1. Push the contents of `app/` to your GitHub repository (`main` branch).
2. In GitHub repo settings → **Pages** → **Build and deployment** → **Source**, choose **GitHub Actions**.
3. The included `.github/workflows/deploy.yml` runs `npm run build` (TypeScript + Vite + 50-page SSG prerender + EN/UA parity check) and deploys `./dist` automatically on every push to `main`.
   - `public/CNAME` binds `ivbon.dev`.
   - `public/.nojekyll` ensures `.well-known/security.txt` and static files are served unmodified.
   - `dist/404.html` handles unknown URLs natively on GitHub Pages.
