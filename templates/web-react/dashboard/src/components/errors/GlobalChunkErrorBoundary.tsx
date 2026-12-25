import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, ArrowLeft, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/forms/Button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  isChunkError: boolean;
  message: string;
}

const CHUNK_RELOAD_KEY = "chunk_error_reloaded_once";

function detectChunkError(error: Error): boolean {
  const msg = `${error.name} ${error.message}`.toLowerCase();
  return (
    msg.includes("chunkloaderror") ||
    msg.includes("loading chunk") ||
    msg.includes("failed to fetch dynamically imported module") ||
    msg.includes("importing a module script failed") ||
    msg.includes("mime type")
  );
}

/**
 * Catches render errors and stale-deployment dynamic-import / MIME failures.
 * Auto-reloads once on chunk errors before showing the fallback UI.
 */
export class GlobalChunkErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, isChunkError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      isChunkError: detectChunkError(error),
      message: error.message || "An unexpected error occurred.",
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (detectChunkError(error)) {
      const alreadyReloaded = sessionStorage.getItem(CHUNK_RELOAD_KEY) === "1";
      if (!alreadyReloaded) {
        sessionStorage.setItem(CHUNK_RELOAD_KEY, "1");
        window.location.reload();
        return;
      }
      sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    }
    console.error("GlobalChunkErrorBoundary caught:", error, info);
  }

  private handleReload = () => {
    sessionStorage.removeItem(CHUNK_RELOAD_KEY);
    window.location.reload();
  };

  private handleGoBack = () => {
    this.setState({ hasError: false, isChunkError: false, message: "" });
    window.history.back();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="flex min-h-dvh items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border bg-[var(--surface)] p-6 text-center">
          <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--muted)] text-foreground">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <h1 className="text-base font-semibold tracking-tight">
            {this.state.isChunkError ? "App update available" : "Something went wrong"}
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            {this.state.isChunkError
              ? "A new version of the app was deployed. Reload the page to continue."
              : this.state.message}
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <Button variant="secondary" onClick={this.handleGoBack}>
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
            <Button onClick={this.handleReload}>
              <RotateCcw className="h-4 w-4" />
              Reload
            </Button>
          </div>
        </div>
      </div>
    );
  }
}
