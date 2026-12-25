import { Component, type ErrorInfo, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/forms/Button";

interface Props {
  children: ReactNode;
  onRetry?: () => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * Isolates form crashes with a Retry action and dev-only error details.
 */
export class FormErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("FormErrorBoundary caught:", error, info);
  }

  private handleRetry = () => {
    this.setState({ hasError: false, error: null });
    this.props.onRetry?.();
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm">
        <p className="font-medium text-red-600 dark:text-red-400">
          This form ran into an unexpected problem.
        </p>
        {import.meta.env.DEV && this.state.error && (
          <pre className="mt-2 overflow-x-auto rounded-lg bg-[var(--muted)] p-2 text-xs text-muted-foreground">
            {this.state.error.message}
          </pre>
        )}
        <Button size="sm" variant="secondary" className="mt-3" onClick={this.handleRetry}>
          <RotateCcw className="h-3.5 w-3.5" />
          Retry
        </Button>
      </div>
    );
  }
}
