import { useLocation } from "react-router-dom";
import { Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useTheme } from "@/hooks/useTheme";
import { ROUTES } from "@/routes/routeConstants";
import { useUiStore } from "@/store/ui-store";

const PAGE_TITLES: Record<string, string> = {
  [ROUTES.OVERVIEW]: "Overview",
  [ROUTES.PROJECTS]: "Projects",
  [ROUTES.COMPONENTS]: "Components",
  [ROUTES.SETTINGS]: "Settings",
};

export function TopHeader() {
  const { pathname } = useLocation();
  const { dark, toggle } = useTheme();
  const { projectSearch, setProjectSearch, setMobileMenuOpen } = useUiStore();
  const title = PAGE_TITLES[pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-[var(--bg)]/85 px-4 backdrop-blur-md sm:px-6">
      <div className="flex items-center gap-2.5">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 md:hidden"
          aria-label="Open navigation menu"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="h-4 w-4" />
        </Button>
        <h1 className="text-sm font-semibold tracking-tight">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative hidden w-56 sm:block">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={projectSearch}
            onChange={(e) => setProjectSearch(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className="h-8 pl-8 text-xs"
          />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={toggle}
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  );
}
