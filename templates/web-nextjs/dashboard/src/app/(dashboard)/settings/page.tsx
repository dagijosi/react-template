"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/hooks/useTheme";

export default function SettingsPage() {
  const { dark, toggle } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-2xl space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Settings</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Customize branding in{" "}
          <code className="rounded bg-[var(--muted)] px-1 py-0.5 text-xs">src/config/site.ts</code>{" "}
          and theme tokens in{" "}
          <code className="rounded bg-[var(--muted)] px-1 py-0.5 text-xs">src/app/globals.css</code>.
        </p>
      </div>

      <Card className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Appearance</p>
            <p className="text-xs text-muted-foreground">
              Current theme: {dark ? "Dark" : "Light"}
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={toggle}>
            Switch to {dark ? "light" : "dark"}
          </Button>
        </div>
      </Card>

      <Card className="divide-y p-0">
        {[
          { label: "App name", value: siteConfig.name },
          { label: "Tagline", value: siteConfig.tagline },
          { label: "API base URL", value: siteConfig.apiBaseUrl || "Not set (using demo data)" },
        ].map((row) => (
          <div
            key={row.label}
            className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="text-xs font-medium text-muted-foreground">{row.label}</span>
            <span className="text-sm">{row.value}</span>
          </div>
        ))}
      </Card>
    </motion.div>
  );
}
