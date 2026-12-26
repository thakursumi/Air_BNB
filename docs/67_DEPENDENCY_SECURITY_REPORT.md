# 67 — Dependency Security Report (Phase 11)

**Audit Date:** 26 December 2026  
**Tool:** `npm audit --json` (Node `v20.20.2`, npm `10.8.2`, 697 packages audited).

---

## 1. Before vs After Summary

| Severity | Baseline (`next@16.3.4`) | After Safe Upgrade (`next@16.5.3`) | Delta |
| --- | :---: | :---: | :---: |
| **Critical** | `4` | **`3`** | **`-1` (Next.js RCE patched)** |
| **High** | `14` | `14` | `0` |
| **Moderate** | `18` | `18` | `0` |
| **Low** | `1` | `1` | `0` |
| **Total** | `37` | **`36`** | **`-1`** |

## 2. Vulnerability Upgrade Applied Safely

- **`next`:** `16.3.4` → **`16.5.3`** (exact, non-breaking) — resolves `GHSA-vcvr-r3jv-pc5j` (Critical: RCE in `next/og ImageResponse`) and prior `16.3.x` advisories.
- **`eslint-config-next`:** `16.3.4` → **`16.5.3`** (matched to `next`).
- Verified cleanly with `22/22` tests, `npm run typecheck`, `npm run lint` (0 errors/0 warnings), and `npx next build` (12/12 routes).

## 3. Remaining Advisories (Triaged — Intentionally NOT Force-Upgraded)

| Package | Severity | Direct / Transitive | Advisory Context & Risk on Vercel Next.js Prod | Action |
| --- | :---: | :---: | --- | --- |
| `react-server-dom-webpack` | Critical | Direct (`devDependencies`) | DoS in Server Functions (`GHSA-wx67-qw84-cm4g`); pinned by starter for `@vitejs/plugin-rsc` (not used by `next build` on Vercel) | Monitor / upgrade with React `19.3.x` alignment |
| `vite` (`8.0.13`) | Critical | Direct (`devDependencies`) | Windows `launch-editor` NTLMv2 disclosure (`GHSA-v6wh-96g9-6wx3`); dev-only, macOS/Linux host | Safe dev upgrade when Vinext aligns |
| `cross-spawn` | Critical | Transitive (`dev`) | Windows batch-file command injection (`GHSA-ghv9-86vm-4v8m`); build/dev tooling only | Fixed with `npm audit fix` dry-run in maintenance PR |
| `zod` (`3.25.76`) | High | Direct (`dependencies`) | Memory exhaustion on oversized unconstrained collections (`GHSA-mrhx-c7xc-m3w5`); **mitigated** by `ENQUIRY_MAX_BODY_BYTES = 16_000` & explicit `.max()` limits. Fix requires **breaking major upgrade** (`zod@4.6.7`) | Defer to dedicated Zod v4 migration branch |
| `@cloudflare/vite-plugin`, `wrangler`, `miniflare`, `sharp`, `undici`, `ws`, `vinext`, `image-size`, `@vercel/og`, `satori` | High / Mod | Starter / Cloudflare tooling | Unused in Vercel Next.js production runtime (`vercel.json` runs `next build`) | Upgrade or remove unused starter toolchain after owner decision (`ISS-023`) |
| `drizzle-kit` / `esbuild` | Moderate | Direct (`devDependencies`) | `npm audit` suggests **downgrading** `drizzle-kit` to `0.18.1` (false downgrade); dev server only | Do **not** downgrade |

> **Rule honored:** Blind `npm audit fix --force` was **not** executed so working dependencies and lockfile integrity remain stable.
