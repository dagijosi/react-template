import { Link, useLocation } from "react-router-dom";
import { Component, FolderKanban, LayoutDashboard, PanelLeftClose, PanelLeftOpen, Settings, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/routes/routeConstants";
import { useUiStore } from "@/store/ui-store";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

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
    <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Sidebar navigation">
      {NAV_ITEMS.map((item) => {
        const active = pathname === item.to;
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            title={collapsed ? item.label : undefined}
            className={cn(
              "relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-150",
              collapsed && "justify-center px-0",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:bg-[var(--muted)] hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="sidebar-active-pill"
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 -z-0 rounded-lg bg-[var(--muted)]"
              />
            )}
            <Icon className="relative z-10 h-4 w-4 shrink-0" />
            {!collapsed && <span className="relative z-10 truncate">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const { sidebarCollapsed, mobileMenuOpen, toggleSidebar, setMobileMenuOpen } = useUiStore();

  return (
    <>
      {/* Desktop collapsible sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 flex-col border-r bg-[var(--surface)] transition-[width] duration-200 ease-out md:flex",
          sidebarCollapsed ? "w-16" : "w-60"
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b px-4",
            sidebarCollapsed ? "justify-center px-2" : "justify-between"
          )}
        >
          {!sidebarCollapsed && (
            <Link to={ROUTES.OVERVIEW} className="flex items-center gap-2 truncate text-sm font-semibold tracking-tight">
              <Logo size={24} />
              <span className="truncate">{siteConfig.name}</span>
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={toggleSidebar}
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>
        </div>

        <SidebarContent collapsed={sidebarCollapsed} />

        {!sidebarCollapsed && (
          <div className="border-t px-4 py-3 text-xs text-muted-foreground">
            {siteConfig.footerText}
          </div>
        )}
      </aside>

      {/* Mobile slide-over drawer */}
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
              className="relative flex h-full w-64 flex-col border-r bg-[var(--surface)] shadow-xl"
            >
              <div className="flex h-14 items-center justify-between border-b px-4">
                <span className="flex items-center gap-2 text-sm font-semibold tracking-tight">
                  <Logo size={24} />
                  <span>{siteConfig.name}</span>
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  aria-label="Close menu"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <SidebarContent collapsed={false} onNavigate={() => setMobileMenuOpen(false)} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
