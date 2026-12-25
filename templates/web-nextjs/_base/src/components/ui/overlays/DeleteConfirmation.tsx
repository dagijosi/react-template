import { AlertTriangle, Loader2 } from "lucide-react";
import { Modal } from "@/components/ui/overlays/Modal";

export interface DeleteConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isLoading?: boolean;
}

export function DeleteConfirmation({
  isOpen,
  onClose,
  onConfirm,
  title = "Delete item",
  description = "This action cannot be undone. Are you sure you want to continue?",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  isLoading = false,
}: DeleteConfirmationProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      hideHeader
      footer={
        <>
          <button
            type="button"
            disabled={isLoading}
            onClick={onClose}
            className="h-9 rounded-lg border border-theme-border bg-theme-surface px-3.5 text-sm font-medium text-theme-text transition-[transform,background-color] duration-100 hover:bg-theme-background active:scale-[0.98] disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            disabled={isLoading}
            onClick={onConfirm}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-red-600 px-3.5 text-sm font-medium text-white transition-[transform,opacity] duration-100 hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
          >
            {isLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {confirmLabel}
          </button>
        </>
      }
    >
      <div className="flex flex-col items-center py-2 text-center">
        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h3 className="text-base font-semibold tracking-tight text-theme-text">{title}</h3>
        <p className="mt-1.5 text-sm text-theme-muted">{description}</p>
      </div>
    </Modal>
  );
}
