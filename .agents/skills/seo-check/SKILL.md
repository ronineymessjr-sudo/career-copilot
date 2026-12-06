---
name: seo-check
description: Review a page before it ships. Use on every page the SEO team creates or edits.
---

# `seo-check` — Pre-Ship SEO & Visual Verifier Skill

Run this skill on every page created or modified under `BUILD.md` before marking it done.

## Step A — Deterministic Audit (`seo-audit.mjs`)

Run the deterministic verifier CLI against the current site workspace and its canonical origin:

```powershell
node "d:/AI项目/04_Agent与工具开发/seo-engineering-hub/scripts/seo-audit.mjs" `
  --site "<site-dir>" `
  --origin "<canonical-origin>" `
  --strict
```
*(Pass `--route-map "<path/to/site-seo.js>"` when the site uses a dynamic route manifest like `arcana-ritual-site`.)*

## Step B — 8-Point Semantic & Visual Verification

For each target page in `BUILD.md`:
1. **Title (≤ 60 chars)**: `<title>` is under 60 characters and contains the target search query.
2. **Single H1 & Direct Opening**: Exactly one `<h1>`. The first two sentences immediately below `<h1>` directly answer the search query without fluff or brand backstory.
3. **Question Coverage**: Answers every question documented in `research/<cluster>/questions.md` (or `serp-and-questions.md`).
4. **Original Proof Element**: Displays the exact original element contracted in `BUILD.md` visibly on the page (interactive tool, real test fixture, proprietary card/data table, or verified screenshot/workflow).
5. **Links & Inbound Architecture**: Every internal link and local asset (CSS/JS/image) resolves cleanly from the served URL path; at least 3 internal pages link to this page.
6. **Valid Structured Data**: Valid JSON-LD (`FAQPage`, `SoftwareApplication`, `Article`, etc.) matching visible page content.
7. **Zero `[CHECK]` & Zero Fabricated Claims**: No `[CHECK]` markers remain; no unverified prices, volumes, stats, or claims.
8. **Desktop & Mobile Rendered Check**: Inspect rendered page via `/browser` (or Playwright/CDP) at desktop (`1440x900`) and mobile (`390x844`) viewports: no horizontal overflow on tables/code blocks, images load, primary CTA is visible.

## Output Format (Route Failures via Coordinator)

Report every defect using this exact structure:

```text
FAIL  <file-or-route>  (owner: <worker>)
Check <N>: <what you actually observed>
Fix: <concrete repair instruction>
```

Never mark a page `DONE` until all 8 checks pass.
