import { toast } from "sonner";

export class CustomError extends Error {
  statusCode: number;
  errors?: unknown;

  constructor(message: string, statusCode: number, errors?: unknown) {
    super(message);
    this.name = "CustomError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export function handleError(error: unknown, fallbackMessage = "Something went wrong"): string {
  if (error instanceof TypeError && error.message === "Failed to fetch") {
    const message = "Network error. Please check your connection.";
    toast.error(message, { id: "network-error" });
    return message;
  }

  if (error instanceof CustomError) {
    const message = error.message || fallbackMessage;
    toast.error(message);
    return message;
  }

  if (error instanceof Error) {
    const message = error.message || fallbackMessage;
    toast.error(message);
    return message;
  }

  toast.error(fallbackMessage);
  return fallbackMessage;
}
