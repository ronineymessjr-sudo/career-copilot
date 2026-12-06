# Build & Deploy Contract — Career Copilot (`https://career.ronineymessjrstudio.cn`)

- **Site Slug**: `career-copilot-v2`
- **Canonical Origin**: `https://career.ronineymessjrstudio.cn`
- **Framework**: Next.js `16.4.2` + `@opennextjs/cloudflare` (`apps/web`)

## Route Architecture
- **Indexable Public Routes**:
  - `/playground` — Public AI Job Analysis & Evidence Matching Demo
  - `/updates` — Public Release Notes & Verifiable Workflow Updates
  - `/privacy` — Public Privacy & Human-in-the-Loop Data Boundaries
- **Non-Indexable Private Workspace Routes**:
  - `/` (redirects to `/dashboard`), `/dashboard` (`robots: { index: false, follow: false }`), `/applications`, `/career-vault`, `/resumes`, `/interviews`, `/analytics`, `/agents`, `/jobs`, `/jd`, `/knowledge`, `/login`, `/profile`, `/settings`, `/sources`, `/engineering`, `/feedback`, `/api/*`

## Build & Verification Commands
1. **Typecheck** (mandatory after any `apps/web` edit):
   ```powershell
   npm --prefix "d:\AI项目\03_主力应用与网站\career-copilot-v2\apps\web" run check
   ```
2. **Full OpenNext Build & Deploy** (only after verifying runtime Worker secrets `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, and OpenNext config):
   ```powershell
   npm --prefix "d:\AI项目\03_主力应用与网站\career-copilot-v2\apps\web" run build
   ```
   Then deploy using the repository's `@opennextjs/cloudflare` / `wrangler` script.
