import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { BaseDropdown } from "@/components/ui/overlays/BaseDropdown";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  totalItems?: number;
  className?: string;
}

function getPageWindow(current: number, total: number, maxVisible: number): (number | "ellipsis")[] {
  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];
  const innerCount = Math.max(1, maxVisible - 2);
  let start = Math.max(2, current - Math.floor(innerCount / 2));
  let end = start + innerCount - 1;

  if (end >= total) {
    end = total - 1;
    start = Math.max(2, end - innerCount + 1);
  }

  if (start > 2) pages.push("ellipsis");
  for (let i = start; i <= end; i += 1) pages.push(i);
  if (end < total - 1) pages.push("ellipsis");
  pages.push(total);

  return pages;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
  pageSize = 10,
  pageSizeOptions = [10, 20, 50, 100],
  onPageSizeChange,
  totalItems,
  className,
}: PaginationProps) {
  const [maxVisible, setMaxVisible] = useState(7);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setMaxVisible(3);
      else if (w < 1024) setMaxVisible(5);
      else setMaxVisible(7);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const items = useMemo(
    () => getPageWindow(page, Math.max(1, totalPages), maxVisible),
    [page, totalPages, maxVisible]
  );

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t border-theme-border px-4 py-3 text-xs text-theme-muted",
        className
      )}
    >
      <div className="flex items-center gap-3">
        {typeof totalItems === "number" && (
          <span className="tabular-nums">
            {totalItems.toLocaleString()} {totalItems === 1 ? "item" : "items"}
          </span>
        )}

        {onPageSizeChange && (
          <div className="flex items-center gap-1.5">
            <span>Rows</span>
            <BaseDropdown
              role="listbox"
              width={88}
              trigger={({ toggle, isOpen }) => (
                <button
                  type="button"
                  onClick={toggle}
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-theme-border bg-theme-surface px-2 text-xs font-medium text-theme-text tabular-nums transition-[transform,background-color] duration-100 hover:bg-theme-background active:scale-[0.98]"
                >
                  {pageSize}
                  <ChevronDown
                    className={cn(
                      "h-3 w-3 text-theme-muted transition-transform duration-150",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
              )}
            >
              {({ close }) =>
                pageSizeOptions.map((size) => (
                  <button
                    key={size}
                    type="button"
                    role="option"
                    aria-selected={size === pageSize}
                    data-dropdown-item
                    onClick={() => {
                      onPageSizeChange(size);
                      close();
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs tabular-nums transition-colors",
                      size === pageSize
                        ? "bg-theme-icon font-medium text-theme-text"
                        : "text-theme-text hover:bg-theme-background"
                    )}
                  >
                    {size}
                  </button>
                ))
              }
            </BaseDropdown>
          </div>
        )}
      </div>

      <nav className="flex items-center gap-1" aria-label="Pagination">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-theme-border bg-theme-surface text-theme-text transition-[transform,background-color] duration-100 hover:bg-theme-background active:scale-95 disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {items.map((item, idx) =>
          item === "ellipsis" ? (
            <span key={`e-${idx}`} className="px-1.5 text-theme-muted select-none">
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-current={item === page ? "page" : undefined}
              onClick={() => onPageChange(item)}
              className={cn(
                "flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-medium tabular-nums transition-[transform,background-color,color] duration-100 active:scale-95",
                item === page
                  ? "border-transparent bg-theme-text text-theme-background"
                  : "border-theme-border bg-theme-surface text-theme-text hover:bg-theme-background"
              )}
            >
              {item}
            </button>
          )
        )}

        <button
          type="button"
          aria-label="Next page"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-theme-border bg-theme-surface text-theme-text transition-[transform,background-color] duration-100 hover:bg-theme-background active:scale-95 disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </nav>
    </div>
  );
}
