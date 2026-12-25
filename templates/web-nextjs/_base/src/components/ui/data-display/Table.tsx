import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { EmptyState } from "@/components/ui/feedback/EmptyState";
import { Pagination, type PaginationProps } from "@/components/ui/data-display/Pagination";
import { Skeleton } from "@/components/ui/skeletons/Skeleton";

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "center" | "right";
  className?: string;
  render: (row: T, index: number) => ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  getRowKey: (row: T, index: number) => string;
  isLoading?: boolean;
  loadingRows?: number;
  emptyTitle?: string;
  emptyMessage?: string;
  renderMobileItem?: (row: T, index: number) => ReactNode;
  /** Set `false` when your mobile renderer already returns a card to avoid nested borders. */
  wrapMobileItem?: boolean;
  pagination?: PaginationProps;
  className?: string;
}

const alignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function Table<T>({
  columns,
  data,
  getRowKey,
  isLoading = false,
  loadingRows = 5,
  emptyTitle = "No records found",
  emptyMessage = "Try adjusting your filters or create a new record.",
  renderMobileItem,
  wrapMobileItem = true,
  pagination,
  className,
}: TableProps<T>) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-theme-border bg-theme-surface",
        className
      )}
    >
      {/* Desktop table */}
      <div className={cn("overflow-x-auto", renderMobileItem && "hidden md:block")}>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-theme-border text-xs text-theme-muted">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 font-medium",
                    alignClasses[col.align ?? "left"],
                    col.className
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-theme-border">
            {isLoading ? (
              Array.from({ length: loadingRows }).map((_, rIdx) => (
                <tr key={`sk-${rIdx}`}>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <Skeleton className="h-4 w-full max-w-[160px]" />
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-6">
                  <EmptyState
                    title={emptyTitle}
                    message={emptyMessage}
                    className="border-0 bg-transparent py-8"
                  />
                </td>
              </tr>
            ) : (
              data.map((row, idx) => (
                <tr
                  key={getRowKey(row, idx)}
                  className="transition-colors hover:bg-theme-background/60"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={cn(
                        "px-4 py-3 text-theme-text",
                        alignClasses[col.align ?? "left"],
                        col.className
                      )}
                    >
                      {col.render(row, idx)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile card list */}
      {renderMobileItem && (
        <div className="divide-y divide-theme-border md:hidden">
          {isLoading ? (
            <div className="space-y-3 p-4">
              {Array.from({ length: 3 }).map((_, idx) => (
                <Skeleton key={idx} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          ) : data.length === 0 ? (
            <div className="p-4">
              <EmptyState title={emptyTitle} message={emptyMessage} className="border-0 py-8" />
            </div>
          ) : (
            data.map((row, idx) =>
              wrapMobileItem ? (
                <div key={getRowKey(row, idx)} className="p-4">
                  {renderMobileItem(row, idx)}
                </div>
              ) : (
                <div key={getRowKey(row, idx)}>{renderMobileItem(row, idx)}</div>
              )
            )
          )}
        </div>
      )}

      {pagination && <Pagination {...pagination} />}
    </div>
  );
}
