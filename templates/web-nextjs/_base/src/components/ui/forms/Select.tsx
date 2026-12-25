import { useMemo, useState, type ReactNode } from "react";
import { Check, ChevronDown, Loader2, Search } from "lucide-react";
import { cn } from "@/lib/cn";
import { BaseDropdown } from "@/components/ui/overlays/BaseDropdown";

export interface SelectOption {
  value: string;
  label: string;
  prefix?: ReactNode;
  badge?: ReactNode;
  depth?: number;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  isLoading?: boolean;
  searchable?: boolean;
  onSearch?: (query: string) => void;
  searchPrompt?: string;
  className?: string;
}

export function Select({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  label,
  helperText,
  error,
  disabled = false,
  isLoading = false,
  searchable = false,
  onSearch,
  searchPrompt = "Type to search...",
  className,
}: SelectProps) {
  const [query, setQuery] = useState("");
  const isServerSearch = typeof onSearch === "function";

  const selected = options.find((opt) => opt.value === value);

  const visibleOptions = useMemo(() => {
    if (!searchable || isServerSearch || !query.trim()) return options;
    const q = query.trim().toLowerCase();
    return options.filter((opt) => opt.label.toLowerCase().includes(q));
  }, [options, searchable, isServerSearch, query]);

  const handleQueryChange = (next: string) => {
    setQuery(next);
    if (isServerSearch) onSearch(next);
  };

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label && <span className="block text-xs font-medium text-theme-text">{label}</span>}

      <BaseDropdown
        role="listbox"
        width="trigger"
        className="p-1.5"
        onOpenChange={(open) => {
          if (!open && query) {
            setQuery("");
            if (isServerSearch) onSearch("");
          }
        }}
        trigger={({ isOpen, toggle }) => (
          <button
            type="button"
            disabled={disabled}
            onClick={toggle}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            className={cn(
              "flex h-9 w-full items-center justify-between gap-2 rounded-lg border bg-theme-surface px-3 text-left text-sm transition-[transform,border-color,background-color] duration-100 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-text/15 disabled:pointer-events-none disabled:opacity-50",
              error ? "border-red-500/50" : "border-theme-border",
              isOpen && "border-theme-text/30"
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              {selected?.prefix && <span className="shrink-0">{selected.prefix}</span>}
              <span className={cn("truncate", !selected && "text-theme-muted")}>
                {selected ? selected.label : placeholder}
              </span>
            </span>
            {isLoading ? (
              <Loader2 className="h-4 w-4 shrink-0 animate-spin text-theme-muted" />
            ) : (
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-theme-muted transition-transform duration-150",
                  isOpen && "rotate-180"
                )}
              />
            )}
          </button>
        )}
      >
        {({ close }) => (
          <div className="space-y-1">
            {(searchable || isServerSearch) && (
              <div className="relative px-1 pb-1">
                <Search className="pointer-events-none absolute top-2.5 left-3 h-3.5 w-3.5 text-theme-muted" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search..."
                  className="h-8 w-full rounded-lg border border-theme-border bg-theme-background pr-2.5 pl-8 text-xs text-theme-text placeholder:text-theme-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-text/15"
                />
              </div>
            )}

            {isLoading ? (
              <div className="flex items-center justify-center gap-2 py-6 text-xs text-theme-muted">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Loading options...
              </div>
            ) : isServerSearch && !query.trim() && visibleOptions.length === 0 ? (
              <p className="py-5 text-center text-xs text-theme-muted">{searchPrompt}</p>
            ) : visibleOptions.length === 0 ? (
              <p className="py-5 text-center text-xs text-theme-muted">No matching options</p>
            ) : (
              visibleOptions.map((opt) => {
                const active = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={active}
                    disabled={opt.disabled}
                    data-dropdown-item
                    onClick={() => {
                      onChange(opt.value);
                      close();
                    }}
                    style={opt.depth ? { paddingLeft: 10 + opt.depth * 14 } : undefined}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                      active
                        ? "bg-theme-icon font-medium text-theme-text"
                        : "text-theme-text hover:bg-theme-background",
                      opt.disabled && "pointer-events-none opacity-45"
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      {opt.prefix && <span className="shrink-0">{opt.prefix}</span>}
                      <span className="truncate">{opt.label}</span>
                      {opt.badge && <span className="shrink-0">{opt.badge}</span>}
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-theme-text" />}
                  </button>
                );
              })
            )}
          </div>
        )}
      </BaseDropdown>

      {error ? (
        <p className="text-xs text-red-600 dark:text-red-400">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-theme-muted">{helperText}</p>
      ) : null}
    </div>
  );
}
