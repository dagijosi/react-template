export function flattenBackendErrors(payload: unknown): Record<string, string> {
  if (!payload || typeof payload !== "object") return {};

  const record = payload as { errors?: unknown };
  const rawErrors = record.errors;
  if (!rawErrors || typeof rawErrors !== "object" || Array.isArray(rawErrors)) {
    return {};
  }

  const result: Record<string, string> = {};

  for (const [key, value] of Object.entries(rawErrors as Record<string, unknown>)) {
    const firstMessage = Array.isArray(value)
      ? typeof value[0] === "string"
        ? value[0]
        : undefined
      : typeof value === "string"
        ? value
        : undefined;

    if (!firstMessage) continue;
    result[key] = firstMessage;

    if (key.includes(".")) {
      const rootKey = key.split(".")[0];
      if (rootKey && !(rootKey in result)) {
        result[rootKey] = firstMessage;
      }
    }
  }

  return result;
}
