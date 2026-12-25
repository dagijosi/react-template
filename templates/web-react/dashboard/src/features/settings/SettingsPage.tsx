import { motion } from "motion/react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/hooks/useTheme";

export function SettingsPage() {
  const { dark, toggle } = useTheme();

  const workspaceRows = [
    { label: "App name", value: siteConfig.name },
    { label: "Tagline", value: siteConfig.tagline },
    { label: "API base URL", value: siteConfig.apiBaseUrl || "Not set (using demo data)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl space-y-8"
    >
      <PageHeader
        title="Settings"
        description="Customize branding in src/config/site.ts and theme tokens in src/index.css."
      />

      {/* Appearance section — flat with hairline divider */}
      <section className="space-y-3 border-b border-theme-border pb-6">
        <h3 className="text-sm font-semibold text-theme-text">Appearance</h3>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm text-theme-text">Color mode</p>
            <p className="text-xs text-theme-muted">Current theme: {dark ? "Dark" : "Light"}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={toggle}>
            Switch to {dark ? "light" : "dark"}
          </Button>
        </div>
      </section>

      {/* Workspace configuration summary */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-theme-text">Workspace configuration</h3>
        <dl className="divide-y divide-theme-border border-y border-theme-border">
          {workspaceRows.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <dt className="text-xs font-medium text-theme-muted">{row.label}</dt>
              <dd className="text-sm text-theme-text">{row.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </motion.div>
  );
}
