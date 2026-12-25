import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import {
  Component,
  CornerDownLeft,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Moon,
  Search,
  Settings,
  Sun,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { lockBodyScroll } from "@/components/ui/overlays/scrollLock";
import { DEMO_PROJECTS } from "@/data/demo";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/routes/routeConstants";
import { useAuthStore } from "@/store/authStore";
import { useUiStore } from "@/store/ui-store";

interface SearchItem {
  id: string;
  group: "Pages" | "Projects" | "Actions";
  label: string;
  subtitle?: string;
  icon: typeof Search;
  onSelect: () => void;
}

export interface UniversalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UniversalSearch({ isOpen, onClose }: UniversalSearchProps) {
  const navigate = useNavigate();
  const { dark, toggle } = useTheme();
  const logout = useAuthStore((s) => s.logout);
  const setProjectSearch = useUiStore((s) => s.setProjectSearch);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SearchItem[]>(() => {
    const pages: SearchItem[] = [
      {
        id: "page-overview",
        group: "Pages",
        label: "Overview",
        subtitle: "Portfolio summary & metrics",
        icon: LayoutDashboard,
        onSelect: () => navigate(ROUTES.OVERVIEW),
      },
      {
        id: "page-projects",
        group: "Pages",
        label: "Projects",
        subtitle: "Manage all workspace projects",
        icon: FolderKanban,
        onSelect: () => navigate(ROUTES.PROJECTS),
      },
      {
        id: "page-components",
        group: "Pages",
        label: "Components",
        subtitle: "Interactive UI primitive showcase",
        icon: Component,
        onSelect: () => navigate(ROUTES.COMPONENTS),
      },
      {
        id: "page-settings",
        group: "Pages",
        label: "Settings",
        subtitle: "Theme & workspace config",
        icon: Settings,
        onSelect: () => navigate(ROUTES.SETTINGS),
      },
    ];

    const projects: SearchItem[] = DEMO_PROJECTS.map((project) => ({
      id: `prj-${project.id}`,
      group: "Projects",
      label: project.name,
      subtitle: `${project.client} · ${project.status}`,
      icon: FolderKanban,
      onSelect: () => {
        setProjectSearch(project.name);
        navigate(ROUTES.PROJECTS);
      },
    }));

    const actions: SearchItem[] = [
      {
        id: "action-theme",
        group: "Actions",
        label: dark ? "Switch to light mode" : "Switch to dark mode",
        icon: dark ? Sun : Moon,
        onSelect: toggle,
      },
      {
        id: "action-logout",
        group: "Actions",
        label: "Sign out",
        icon: LogOut,
        onSelect: () => {
          logout();
          navigate(ROUTES.LOGIN);
        },
      },
    ];

    return [...pages, ...projects, ...actions];
  }, [dark, logout, navigate, setProjectSearch, toggle]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.subtitle ?? ""} ${item.group}`.toLowerCase().includes(q)
    );
  }, [items, query]);

  const grouped = useMemo(() => {
    const groups: { name: SearchItem["group"]; items: SearchItem[] }[] = [];
    for (const groupName of ["Pages", "Projects", "Actions"] as const) {
      const matches = filtered.filter((item) => item.group === groupName);
      if (matches.length > 0) groups.push({ name: groupName, items: matches });
    }
    return groups;
  }, [filtered]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    if (!isOpen) return;
    const unlock = lockBodyScroll();
    const timer = requestAnimationFrame(() => inputRef.current?.focus());

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[safeActiveIndex]) {
        e.preventDefault();
        filtered[safeActiveIndex].onSelect();
        setQuery("");
        setActiveIndex(0);
        onClose();
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => {
      cancelAnimationFrame(timer);
      document.removeEventListener("keydown", handleKey);
      unlock();
    };
  }, [isOpen, filtered, safeActiveIndex, onClose]);

  if (typeof document === "undefined") return null;

  let flatIndex = -1;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center px-3 pt-[12vh] sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Universal search"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              onClose();
            }}
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex max-h-[70vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-theme-border bg-theme-surface text-theme-text shadow-2xl"
          >
            <div className="flex items-center gap-2.5 border-b border-theme-border px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-theme-muted" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Search pages, projects, or actions..."
                className="w-full bg-transparent text-sm text-theme-text placeholder:text-theme-muted focus:outline-none"
              />
              <kbd className="hidden rounded-md border border-theme-border bg-theme-background px-1.5 py-0.5 text-[10px] font-medium text-theme-muted sm:inline-block">
                ESC
              </kbd>
            </div>

            <div className="flex-1 overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="py-10 text-center text-sm text-theme-muted">
                  No results for &ldquo;{query}&rdquo;
                </p>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="mb-2 last:mb-0">
                    <p className="px-2.5 py-1.5 text-[11px] font-medium text-theme-muted">
                      {group.name}
                    </p>
                    {group.items.map((item) => {
                      flatIndex += 1;
                      const currentIdx = flatIndex;
                      const active = currentIdx === safeActiveIndex;
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(currentIdx)}
                          onClick={() => {
                            item.onSelect();
                            setQuery("");
                            setActiveIndex(0);
                            onClose();
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-xl px-2.5 py-2 text-left transition-colors",
                            active ? "bg-theme-icon text-theme-text" : "text-theme-text"
                          )}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-theme-background text-theme-muted">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <span className="min-w-0">
                              <span className="block truncate text-sm font-medium">
                                {item.label}
                              </span>
                              {item.subtitle && (
                                <span className="block truncate text-xs text-theme-muted">
                                  {item.subtitle}
                                </span>
                              )}
                            </span>
                          </span>
                          {active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-theme-muted" />}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
