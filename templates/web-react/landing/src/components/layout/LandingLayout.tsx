import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ActionTooltip, Button, Logo } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/hooks/useTheme";

const NAV_LINKS = [
  { label: "Preview", href: "#preview" },
  { label: "Features", href: "#features" },
];

export function LandingLayout() {
  const { dark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-theme-background text-theme-text">
      <header className="sticky top-0 z-40 border-b border-theme-border bg-theme-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-theme-text"
          >
            <Logo size={26} />
            <span>{siteConfig.name}</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-theme-muted sm:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-theme-text"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ActionTooltip label={dark ? "Light mode" : "Dark mode"} placement="bottom">
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 sm:h-8 sm:w-8"
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={toggle}
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </ActionTooltip>

            <a href="#cta" className="hidden sm:inline-flex">
              <Button size="sm">Get started</Button>
            </a>

            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 sm:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.12, ease: [0.32, 0, 0.67, 0] } }}
              className="border-t border-theme-border bg-theme-surface px-4 py-3 sm:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-theme-text hover:bg-theme-background"
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#cta" onClick={() => setMobileOpen(false)} className="pt-2">
                  <Button className="w-full" size="md">
                    Get started
                  </Button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-theme-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-8 text-xs text-theme-muted sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Logo size={20} />
            <span>
              &copy; {new Date().getFullYear()} {siteConfig.name}
            </span>
          </div>
          <span>{siteConfig.footerText}</span>
        </div>
      </footer>
    </div>
  );
}
