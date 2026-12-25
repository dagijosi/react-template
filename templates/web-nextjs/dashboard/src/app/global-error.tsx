"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center bg-[#f8f8f9] p-6 font-sans text-[#18181b]">
        <div className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 text-center">
          <h1 className="text-base font-semibold">Application error</h1>
          <p className="mt-1.5 text-sm text-zinc-500">
            {error.message || "A critical error occurred. Please reload."}
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 rounded-lg bg-[#18181b] px-4 py-2 text-sm font-medium text-white"
          >
            Reload
          </button>
        </div>
      </body>
    </html>
  );
}
