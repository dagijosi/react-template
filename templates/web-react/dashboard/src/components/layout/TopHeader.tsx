import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Check,
  ChevronDown,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sun,
} from "lucide-react";
import { UniversalSearch } from "@/components/layout/UniversalSearch";
import { ActionTooltip, Badge, BaseDropdown, Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/routes/routeConstants";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/ui-store";

const PAGE_TITLES: Record<string, string> = {
  [ROUTES.OVERVIEW]: "Overview",
  [ROUTES.PROJECTS]: "Projects",
  [ROUTES.COMPONENTS]: "Components",
  [ROUTES.SETTINGS]: "Settings",
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "U";
}

export function TopHeader() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { dark, toggle } = useTheme();
  const { sidebarCollapsed, toggleSidebar, setMobileMenuOpen } = useUiStore();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const [searchOpen, setSearchOpen] = useState(false);

  const currentTitle = PAGE_TITLES[pathname] ?? "Dashboard";
  const displayName = user?.name ?? "Demo Admin";
  const displayEmail = user?.email ?? "admin@acme.dev";
  const displayRole = user?.role ?? "superadmin";

  // Global Cmd/Ctrl + K shortcut for universal search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-theme-border bg-theme-background/85 pr-4 pl-2 backdrop-blur-md sm:pr-6 sm:pl-2.5">
        {/* Left: Sidebar toggle + Breadcrumb */}
        <div className="flex min-w-0 items-center gap-2">
          {/* Mobile drawer toggle */}
          <ActionTooltip label="Open menu" placement="bottom">
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 md:hidden"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </ActionTooltip>

          {/* Desktop sidebar collapse toggle */}
          <ActionTooltip
            label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            placement="bottom"
          >
            <Button
              variant="ghost"
              size="icon"
              className="hidden h-8 w-8 md:inline-flex"
              aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={toggleSidebar}
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </Button>
          </ActionTooltip>

          <span className="hidden h-4 w-px bg-theme-border md:block" aria-hidden="true" />

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-1.5 text-sm"
          >
            <Link
              to={ROUTES.OVERVIEW}
              className="hidden truncate text-theme-muted transition-colors hover:text-theme-text sm:inline"
            >
              {siteConfig.shortName}
            </Link>
            <ChevronRight
              className="hidden h-3.5 w-3.5 shrink-0 text-theme-muted sm:inline"
              aria-hidden="true"
            />
            <span className="truncate font-semibold tracking-tight text-theme-text">
              {currentTitle}
            </span>
          </nav>
        </div>

        {/* Right: Universal search + Theme toggle + User info dropdown */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Universal Search trigger */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open universal search"
            className="flex h-9 items-center gap-2 rounded-lg border border-theme-border bg-theme-surface px-2.5 text-xs text-theme-muted transition-[transform,background-color,color] duration-100 hover:bg-theme-background hover:text-theme-text active:scale-[0.98] sm:h-8 sm:w-52 sm:justify-between"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Search...</span>
            </span>
            <kbd className="hidden rounded border border-theme-border bg-theme-background px-1.5 py-0.5 text-[10px] font-medium text-theme-muted sm:inline-block">
              ⌘K
            </kbd>
          </button>

          {/* Theme toggle */}
          <ActionTooltip label={dark ? "Light mode" : "Dark mode"} placement="bottom">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9 md:h-8 md:w-8"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggle}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </ActionTooltip>

          {/* User info dropdown */}
          <BaseDropdown
            align="end"
            width={240}
            className="p-1.5"
            trigger={({ toggle: toggleMenu, isOpen }) => (
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-haspopup="menu"
                aria-label="User menu"
                className={cn(
                  "flex h-9 items-center gap-2 rounded-lg border px-1.5 text-left transition-[transform,background-color,border-color] duration-100 active:scale-[0.98] sm:h-8",
                  isOpen
                    ? "border-theme-border bg-theme-surface shadow-xs"
                    : "border-transparent hover:border-theme-border hover:bg-theme-surface"
                )}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-theme-text text-xs font-semibold text-theme-background">
                  {getInitials(displayName)}
                </span>
                <span className="hidden min-w-0 lg:block">
                  <span className="block max-w-[110px] truncate text-xs font-medium text-theme-text">
                    {displayName}
                  </span>
                </span>
                <ChevronDown
                  className={cn(
                    "hidden h-3.5 w-3.5 text-theme-muted transition-transform duration-150 lg:block",
                    isOpen && "rotate-180 text-theme-text"
                  )}
                />
              </button>
            )}
          >
            {({ close }) => (
              <div className="space-y-1">
                <div className="border-b border-theme-border px-2.5 py-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-sm font-medium text-theme-text">{displayName}</p>
                    <Badge className="shrink-0 capitalize">{displayRole}</Badge>
                  </div>
                  <p className="mt-0.5 truncate text-xs text-theme-muted">{displayEmail}</p>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  data-dropdown-item
                  onClick={() => {
                    navigate(ROUTES.SETTINGS);
                    close();
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
                    pathname === ROUTES.SETTINGS
                      ? "bg-theme-icon text-theme-text"
                      : "text-theme-text hover:bg-theme-background"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Settings
                      className={cn(
                        "h-3.5 w-3.5",
                        pathname === ROUTES.SETTINGS ? "text-theme-text" : "text-theme-muted"
                      )}
                    />
                    Settings
                  </span>
                  {pathname === ROUTES.SETTINGS && <Check className="h-3.5 w-3.5 text-theme-text" />}
                </button>

                <button
                  type="button"
                  role="menuitem"
                  data-dropdown-item
                  onClick={() => {
                    toggle();
                    close();
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-theme-text transition-colors hover:bg-theme-background"
                >
                  {dark ? (
                    <Sun className="h-3.5 w-3.5 text-theme-muted" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-theme-muted" />
                  )}
                  {dark ? "Switch to light mode" : "Switch to dark mode"}
                </button>

                <div className="border-t border-theme-border pt-1">
                  <button
                    type="button"
                    role="menuitem"
                    data-dropdown-item
                    onClick={() => {
                      logout();
                      close();
                      navigate(ROUTES.LOGIN);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10 dark:text-red-400"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </BaseDropdown>
        </div>
      </header>

      <UniversalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
