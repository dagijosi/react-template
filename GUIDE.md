# react-dagis — Quick Reference & Run Guide

## What Is Done & Fixed

### Web — React (Vite 8)
- **`templates/web-react/_base/`** — Shared tokens (`src/index.css`), branding (`src/config/site.ts`), brand icon (`public/logo.svg` + `src/components/ui/Logo.tsx`), shared dataset (`src/data/demo.ts`), and the full UI primitive library (`overlays/`, `forms/`, `feedback/`, `skeletons/`, `data-display/`).
- **`templates/web-react/dashboard/`** — Full-package Dashboard: collapsible sticky sidebar + mobile drawer, top header with synced search & theme toggle, config-driven routing (`createRoute` + `renderRoutes` + `react-helmet-async`), `vercel.json` security headers, RBAC (`useAbility`, `PermissionGuard`, `FeatureGated`), multi-tenant `apiClient` with single-flight `401` refresh lock, `CustomError`, `backendErrors`, `queryKeys`, `connections/Auth/`, `GlobalChunkErrorBoundary`, `FormErrorBoundary`, `i18next`, Zod + React Hook Form, TanStack Query v5, Zustand v5, **plus** `/components` interactive UI Showcase.
- **`templates/web-react/landing/`** — Lean marketing landing page (header with brand logo, hero, features, 6-project showcase grid, CTA, footer).

### Web — Next.js 16 (App Router)
- **`templates/web-nextjs/_base/`** — Same semantic tokens (`src/app/globals.css`), `src/config/site.ts`, `src/app/icon.svg`, `src/components/ui/Logo.tsx`, `src/data/demo.ts`, and synced UI primitive library.
- **`templates/web-nextjs/dashboard/`** — App Router `(dashboard)` group with matching sidebar/top-header shell, Next.js-native `error.tsx` & `global-error.tsx`, `/login`, `/unauthorized`, RBAC, 401 refresh lock, `connections/Auth/`, `queryKeys`, `i18next`, Zod + RHF, Query v5, Zustand v5.
- **`templates/web-nextjs/landing/`** — Lean SEO-ready landing page with root metadata wired to `siteConfig` and the 6-project showcase grid.

### Fixes Applied Across Both React & Next.js
- Fixed scroll locking in `Modal` & `Drawer` with reference-counted `scrollLock.ts` (immune to `AnimatePresence` exit timing).
- Switched `body` from `overflow-x: hidden` to `overflow-x: clip` and made `DashboardLayout` / `DashboardShell` a fixed `h-dvh` shell with `<main className="flex-1 overflow-y-auto overscroll-contain">`.
- Added thin, light/dark theme-aware custom scrollbars.
- Fixed `BaseDropdown` trigger width (`w-full` when `width="trigger"`).
- Fixed `Button` primary variant contrast in dark/light mode (`bg-theme-text text-theme-background`).
- Fixed `LogoLoader` `orbit` rotation center and added the brand `<Logo />` to `LogoLoader`, `PremiumToast`, sidebars, mobile drawers, login pages, landing headers, and favicons.
- Upgraded `src/data/demo.ts` to 6 realistic projects with `category` and `highlight`.

---

## How to Create a New Project

From this repo folder:

```powershell
node index.js
```

Or pass the project name directly:

```powershell
node index.js my-app
```

When published to npm:

```bash
npx react-dagis my-app
```

---

## How to Run & Test Any Template Locally

### Option 1: Scaffold a fresh copy (cleanest)
```powershell
node index.js my-preview
cd my-preview
npm run dev
```

### Option 2: Run the already-installed scratch previews
```powershell
# React (Vite) Full Dashboard (includes /components UI Showcase)
node "C:\Users\HP Victus\.gemini\antigravity\brain\526c8dad-64e7-4cde-8067-7af5179c2192\scratch\verify-react-full\node_modules\vite\bin\vite.js" "C:\Users\HP Victus\.gemini\antigravity\brain\526c8dad-64e7-4cde-8067-7af5179c2192\scratch\verify-react-full" --port 5173

# React (Vite) Landing Page
node "C:\Users\HP Victus\.gemini\antigravity\brain\526c8dad-64e7-4cde-8067-7af5179c2192\scratch\test-landing\node_modules\vite\bin\vite.js" "C:\Users\HP Victus\.gemini\antigravity\brain\526c8dad-64e7-4cde-8067-7af5179c2192\scratch\test-landing" --port 5174

# Next.js 16 Full Dashboard
npm --prefix "C:\Users\HP Victus\.gemini\antigravity\brain\526c8dad-64e7-4cde-8067-7af5179c2192\scratch\verify-next-full" run dev

# Next.js 16 Landing Page
npm --prefix "C:\Users\HP Victus\.gemini\antigravity\brain\526c8dad-64e7-4cde-8067-7af5179c2192\scratch\test-next-landing" run dev
```

---

## Make It Your Own (3 Files)

1. **Branding, copy, API URL:** `src/config/site.ts`
2. **Colors, theme, scrollbars, shimmer, font:** `src/index.css` (React) or `src/app/globals.css` (Next.js)
3. **Brand logo:** `src/components/ui/Logo.tsx` + `public/logo.svg` (React) / `src/app/icon.svg` (Next.js)
4. **Demo data to replace/remove:** `src/data/demo.ts` (and `src/features/showcase/` on the React dashboard)

---

## Planned Next (Phase 3)
- **Mobile — React Native (Expo)** (`templates/mobile-expo/starter/`)
- **Mobile — Flutter** (`templates/mobile-flutter/starter/` — Riverpod + `go_router` + `flutter_secure_storage`)
