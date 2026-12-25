import { useState } from "react";
import { ArrowRight, Check, Copy, Layers, ShieldCheck, Terminal, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Badge, Button, Logo, premiumToast } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { DEMO_PROJECTS, type ProjectStatus } from "@/data/demo";
import { cn } from "@/lib/cn";

type PreviewTab = "dashboard" | "tokens" | "cli";

const STATUS_TONE: Record<ProjectStatus, "neutral" | "success" | "warning"> = {
  active: "neutral",
  review: "warning",
  completed: "success",
};

const PROGRESS_BAR: Record<ProjectStatus, string> = {
  active: "bg-cyan-600 dark:bg-cyan-400",
  review: "bg-amber-500/85",
  completed: "bg-emerald-500/85",
};

const STACK_TAGS = ["React 19", "Next.js 16", "TypeScript", "Tailwind v4", "TanStack Query", "Zustand"];

export function LandingPage() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("dashboard");
  const [copied, setCopied] = useState(false);

  const installCmd = "npx react-dagis my-app";

  const handleCopy = () => {
    navigator.clipboard?.writeText(installCmd).catch(() => {});
    setCopied(true);
    premiumToast.success("Copied command to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-24 py-12 sm:py-16 lg:py-20">
      {/* Hero — editorial split with live interactive workspace */}
      <section className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.15fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <h1 className="max-w-lg text-4xl font-medium tracking-[-0.03em] text-theme-text sm:text-5xl sm:leading-[1.06]">
              Start every project with the hard parts already built
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-theme-muted sm:text-base">
              Clean React and Next.js starters with routing, RBAC, typed API refresh, theme tokens,
              and accessible UI primitives — zero clutter to delete first.
            </p>
          </div>

          {/* Inline CLI install pill with real cyan chevron signature */}
          <div className="flex max-w-sm items-center justify-between gap-2 rounded-xl border border-theme-border bg-theme-surface px-3.5 py-2.5">
            <code className="flex items-center gap-2 truncate text-xs font-medium text-theme-text sm:text-sm">
              <span className="text-cyan-600 dark:text-cyan-400 select-none">&gt;</span>
              <span className="truncate">{installCmd}</span>
            </code>
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy install command"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-theme-muted transition-[transform,background-color,color] duration-100 hover:bg-theme-icon hover:text-theme-text active:scale-95"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a href="#preview">
              <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Explore workspace
              </Button>
            </a>
            <a href="#features">
              <Button size="lg" variant="secondary">
                What&apos;s included
              </Button>
            </a>
          </div>

          {/* Subtle stack strip */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-2 text-xs text-theme-muted">
            {STACK_TAGS.map((tag) => (
              <span key={tag} className="whitespace-nowrap">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: Crafted interactive product frame */}
        <motion.div
          id="preview"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="scroll-mt-24 overflow-hidden rounded-2xl border border-theme-border bg-theme-surface shadow-sm dark:shadow-none"
        >
          {/* Window chrome with tab switcher */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-theme-border bg-theme-background/70 px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <Logo size={20} />
              <span className="text-xs font-medium text-theme-text">{siteConfig.shortName}</span>
            </div>

            <div className="inline-flex rounded-lg bg-theme-icon p-0.5" role="tablist">
              {(
                [
                  { id: "dashboard", label: "Dashboard" },
                  { id: "tokens", label: "Tokens" },
                  { id: "cli", label: "CLI" },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                      active ? "text-theme-text" : "text-theme-muted hover:text-theme-text"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="hero-preview-tab"
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-md border border-theme-border/80 bg-theme-surface shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="grid grid-cols-3 divide-x divide-theme-border border-b border-theme-border">
                  {[
                    { label: "Active", value: "2", note: "In progress" },
                    { label: "In review", value: "2", note: "Ready for QA" },
                    { label: "Budget", value: "$145k", note: "6 projects" },
                  ].map((m) => (
                    <div key={m.label} className="px-4 py-3.5">
                      <p className="text-[11px] text-theme-muted">{m.label}</p>
                      <p className="mt-0.5 text-xl font-medium tracking-tight text-theme-text tabular-nums">
                        {m.value}
                      </p>
                      <p className="text-[11px] text-theme-muted">{m.note}</p>
                    </div>
                  ))}
                </div>

                <div className="divide-y divide-theme-border">
                  {DEMO_PROJECTS.slice(0, 4).map((project) => (
                    <div
                      key={project.id}
                      className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-theme-background/50"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-theme-text">
                          {project.name}
                        </p>
                        <p className="truncate text-xs text-theme-muted">
                          {project.category} · {project.client}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <div className="hidden items-center gap-2 sm:flex">
                          <div className="h-1.5 w-16 overflow-hidden rounded-full bg-theme-icon">
                            <div
                              className={cn("h-full rounded-full", PROGRESS_BAR[project.status])}
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                          <span className="w-8 text-right text-xs text-theme-muted tabular-nums">
                            {project.progress}%
                          </span>
                        </div>
                        <Badge tone={STATUS_TONE[project.status]} className="capitalize">
                          {project.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "tokens" && (
              <motion.div
                key="tokens"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4 p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-theme-text">src/index.css</p>
                  <span className="text-xs text-theme-muted">Edit once · applies everywhere</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {[
                    { name: "bg-theme-background", swatch: "bg-theme-background border-theme-border" },
                    { name: "bg-theme-surface", swatch: "bg-theme-surface border-theme-border" },
                    { name: "text-theme-text", swatch: "bg-theme-text border-transparent" },
                    { name: "text-theme-muted", swatch: "bg-theme-muted border-transparent" },
                    { name: "brand-accent", swatch: "bg-cyan-500 border-transparent" },
                    { name: "border-theme-border", swatch: "bg-theme-icon border-theme-border" },
                  ].map((token) => (
                    <div
                      key={token.name}
                      className="flex items-center gap-2.5 rounded-xl border border-theme-border bg-theme-background/50 p-2.5"
                    >
                      <span className={cn("h-6 w-6 shrink-0 rounded-md border", token.swatch)} />
                      <span className="truncate text-[11px] font-medium text-theme-text">
                        {token.name}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-theme-muted">
                  Switch light and dark mode in the header to inspect every surface token live.
                </p>
              </motion.div>
            )}

            {activeTab === "cli" && (
              <motion.div
                key="cli"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-3 bg-[#0a0a0c] p-5 font-mono text-xs leading-relaxed text-zinc-300"
              >
                <p>
                  <span className="text-cyan-400">&gt;</span> npx react-dagis my-app
                </p>
                <p className="text-zinc-500">? Choose a platform</p>
                <p className="pl-2 text-zinc-100">
                  <span className="text-cyan-400">❯</span> Web — React (Vite)
                </p>
                <p className="pl-4 text-zinc-500">Web — Next.js (App Router)</p>
                <p className="pt-1 text-zinc-500">? Choose a template</p>
                <p className="pl-2 text-zinc-100">
                  <span className="text-cyan-400">❯</span> Dashboard (Full Package)
                </p>
                <p className="pl-4 text-zinc-500">Landing Page</p>
                <p className="pt-2 text-emerald-400">✓ Scaffolded my-app in 1.2s</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Bento capability layout — varied proportions instead of 3 equal boxes */}
      <section id="features" className="scroll-mt-20 space-y-6 border-t border-theme-border pt-14">
        <div className="max-w-xl space-y-1.5">
          <h2 className="text-2xl font-medium tracking-tight text-theme-text">
            Everything serious apps actually need
          </h2>
          <p className="text-sm text-theme-muted">
            Shared base layers keep React and Next.js in sync with one edit.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-theme-border bg-theme-surface p-6 md:col-span-7">
            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-theme-icon text-theme-text">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <h3 className="text-base font-medium text-theme-text">
                Auth, multi-tenant context &amp; RBAC
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-theme-muted">
                Protected routes, wildcard permission checks, org/branch headers, and a single-flight
                401 token refresh lock wired out of the box.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs text-theme-muted">
              {["useAbility()", "FeatureGated", "ProtectedRoute", "401 refresh lock"].map((item) => (
                <code key={item} className="rounded-md border border-theme-border bg-theme-background px-2 py-1">
                  {item}
                </code>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-theme-border bg-theme-surface p-6 md:col-span-5">
            <div className="space-y-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-theme-icon text-theme-text">
                <Layers className="h-4 w-4" />
              </div>
              <h3 className="text-base font-medium text-theme-text">
                Theme-aware UI primitives
              </h3>
              <p className="text-sm leading-relaxed text-theme-muted">
                Portaled dropdowns, tooltips, modals, drawers, searchable selects, custom toasts,
                responsive tables, and loaders built on one semantic token layer.
              </p>
            </div>
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              18+ accessible primitives included
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-theme-border bg-theme-surface p-6 md:col-span-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-theme-icon text-theme-text">
              <Terminal className="h-4 w-4" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-medium text-theme-text">Base + overlay CLI</h3>
              <p className="text-sm leading-relaxed text-theme-muted">
                Update shared components once in <code className="rounded bg-theme-icon px-1 py-0.5 text-xs">_base/</code>{" "}
                and every scaffolded template inherits it automatically.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-theme-border bg-theme-surface p-6 md:col-span-7">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-theme-icon text-theme-text">
              <Zap className="h-4 w-4" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-medium text-theme-text">
                React 19 &amp; Next.js 16 parity
              </h3>
              <p className="text-sm leading-relaxed text-theme-muted">
                Same design tokens, same folder conventions, same components — switch between Vite
                SPA and App Router without relearning your own starter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="scroll-mt-20">
        <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-theme-border bg-theme-surface p-6 sm:flex-row sm:items-center sm:p-10">
          <div className="space-y-1.5">
            <h2 className="text-xl font-medium tracking-tight text-theme-text">
              Ready to ship your next app?
            </h2>
            <p className="text-sm text-theme-muted">
              Run <code className="rounded bg-theme-icon px-1.5 py-0.5 text-xs">{installCmd}</code>{" "}
              and customize <code className="rounded bg-theme-icon px-1.5 py-0.5 text-xs">src/config/site.ts</code>.
            </p>
          </div>
          <Button
            size="lg"
            onClick={handleCopy}
            leftIcon={copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          >
            {copied ? "Copied" : "Copy command"}
          </Button>
        </div>
      </section>
    </div>
  );
}
