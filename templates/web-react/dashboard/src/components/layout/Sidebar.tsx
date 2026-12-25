import { Link, useLocation } from "react-router-dom";
import {
  Component,
  FolderKanban,
  LayoutDashboard,
  Settings,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ActionTooltip, Button, Logo } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/routes/routeConstants";
import { useUiStore } from "@/store/ui-store";

const NAV_ITEMS = [
  { label: "Overview", to: ROUTES.OVERVIEW, icon: LayoutDashboard },
  { label: "Projects", to: ROUTES.PROJECTS, icon: FolderKanban },
  { label: "Components", to: ROUTES.COMPONENTS, icon: Component },
  { label: "Settings", to: ROUTES.SETTINGS, icon: Settings },
];

function SidebarContent({
  collapsed,
  onNavigate,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const { pathname } = useLocation();

  return (
    <nav
      className={cn(
        "flex flex-1 flex-col gap-1 overflow-y-auto p-3",
        collapsed && "items-center px-0"
      )}
      aria-label="Sidebar navigation"
    >
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.to;
        const Icon = item.icon;
        const link = (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            aria-label={collapsed ? item.label : undefined}
            className={cn(
              "relative flex items-center text-sm font-medium transition-colors duration-150",
              collapsed
                ? "h-10 w-10 justify-center rounded-xl"
                : "gap-2.5 rounded-lg px-2.5 py-2",
              active
                ? "text-theme-text"
                : "text-theme-muted hover:bg-theme-icon hover:text-theme-text"
            )}
          >
            {active && (
              <motion.span
                layoutId="sidebar-active-pill"
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "absolute inset-0 -z-0 border border-theme-border/80 bg-theme-icon",
                  collapsed ? "rounded-xl" : "rounded-lg"
                )}
              />
            )}
            <Icon className="relative z-10 h-4 w-4 shrink-0" />
            {!collapsed && <span className="relative z-10 truncate">{item.label}</span>}
          </Link>
        );

        return collapsed ? (
          <ActionTooltip key={item.to} label={item.label} placement="right">
            {link}
          </ActionTooltip>
        ) : (
          link
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, mobileMenuOpen, setMobileMenuOpen } = useUiStore();

  return (
    <>
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-theme-border bg-theme-surface transition-[width] duration-200 ease-out md:flex",
          sidebarCollapsed ? "w-16" : "w-60"
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b border-theme-border",
            sidebarCollapsed ? "justify-center px-0" : "px-4"
          )}
        >
          {sidebarCollapsed ? (
            <ActionTooltip label={siteConfig.name} placement="right">
              <Link
                to={ROUTES.OVERVIEW}
                aria-label={siteConfig.name}
                className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-100 active:scale-95"
              >
                <Logo size={28} />
              </Link>
            </ActionTooltip>
          ) : (
            <Link
              to={ROUTES.OVERVIEW}
              className="flex min-w-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-theme-text"
            >
              <Logo size={26} />
              <span className="truncate">{siteConfig.name}</span>
            </Link>
          )}
        </div>

        <SidebarContent collapsed={sidebarCollapsed} />

        {!sidebarCollapsed && (
          <div className="border-t border-theme-border px-4 py-3 text-xs text-theme-muted">
            {siteConfig.footerText}
          </div>
        )}
      </aside>

      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full w-64 flex-col border-r border-theme-border bg-theme-surface shadow-xl"
            >
              <div className="flex h-14 items-center justify-between border-b border-theme-border px-4">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-tight text-theme-text">
                  <Logo size={24} />
                  <span>{siteConfig.name}</span>
                </span>
                <ActionTooltip label="Close menu" placement="bottom">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10"
                    aria-label="Close menu"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </ActionTooltip>
              </div>
              <SidebarContent collapsed={false} onNavigate={() => setMobileMenuOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
