import { Link } from "react-router-dom";
import { Button } from "@/components/ui/forms/Button";
import { ROUTES } from "@/routes/routeConstants";

export default function UnauthorizedPage() {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center p-6 text-center">
      <p className="text-xs font-medium text-muted-foreground">403</p>
      <h1 className="mt-2 text-xl font-semibold tracking-tight">Access denied</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        You don&apos;t have permission to view this page.
      </p>
      <Link to={ROUTES.DASHBOARD} className="mt-5">
        <Button variant="secondary">Back to dashboard</Button>
      </Link>
    </div>
  );
}
