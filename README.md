# react-dagis

A multi-platform CLI for scaffolding clean, production-ready starter projects — built for real-world **dashboards** and **landing pages** with single-file config, centralized theme tokens, and zero bloat.

## Quick Start

```bash
npx react-dagis
```

Or pass a project name directly:

```bash
npx react-dagis my-app
```

## Platforms & Templates

### Web — React (Vite 8)
| Template | What's Included |
|---|---|
| **Dashboard (Full Package)** | Collapsible left sidebar + top header + mobile drawer, config-driven routing (`createRoute` + `renderRoutes` + `react-helmet-async`), `vercel.json` security headers, RBAC (`useAbility`, `PermissionGuard`, `FeatureGated`), multi-tenant `apiClient` with single-flight `401` refresh lock, `CustomError`, `backendErrors`, `queryKeys`, `connections/`, `GlobalChunkErrorBoundary`, `FormErrorBoundary`, `i18next`, Zod + React Hook Form, TanStack Query v5, Zustand v5. |
| **Landing Page** | Lean marketing site with sticky header, hero, feature grid, project showcase, CTA, and Motion — zero extra state/auth bloat. |

### Web — Next.js 16 (App Router)
| Template | What's Included |
|---|---|
| **Dashboard (Full Package)** | App Router `(dashboard)` group with collapsible sidebar + top header + mobile drawer, Next.js-native `error.tsx` & `global-error.tsx`, RBAC (`useAbility`, `PermissionGuard`, `FeatureGated`), multi-tenant `apiClient` with single-flight `401` refresh lock, `CustomError`, `backendErrors`, `queryKeys`, `connections/`, `FormErrorBoundary`, `i18next`, Zod + React Hook Form, TanStack Query v5, Zustand v5. |
| **Landing Page** | Lean SEO-ready marketing site with root `Metadata` wired to `site.ts`, sticky header, hero, feature grid, project showcase, CTA, and Motion. |

### Roadmap
- **Mobile — React Native (Expo)** (Feature-first app starter)
- **Mobile — Flutter** (Feature-first starter with Riverpod & `go_router`)

## Built for Easy Customization

- **`src/config/site.ts`** — App name, tagline, description, footer copy, and API URL in one file.
- **`src/index.css`** (Vite) / **`src/app/globals.css`** (Next.js) — Design tokens (`@theme` + light/dark CSS variables) in one block.
- **`src/data/demo.ts`** — Shared sample dataset rendered as a table/KPIs in Dashboards and a showcase grid on Landing Pages.

## Requirements

- Node.js 18 or higher

## License

MIT © Dagmawi Yoseph
