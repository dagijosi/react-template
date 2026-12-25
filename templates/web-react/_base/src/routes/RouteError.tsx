import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/forms/Button";

export function RouteError() {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--muted)]">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h1 className="text-lg font-semibold tracking-tight">Unable to load page</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">{message}</p>
      <Link to="/" className="mt-5">
        <Button variant="secondary">Back home</Button>
      </Link>
    </div>
  );
}
