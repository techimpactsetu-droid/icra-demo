"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="bg-destructive/10 text-destructive p-4 rounded-full mb-6">
        <AlertTriangle className="h-12 w-12" />
      </div>
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Something went wrong!</h1>
      <p className="text-lg text-muted-foreground mb-8 max-w-md">
        An unexpected error occurred while loading this page. Our team has been notified.
      </p>
      <button
        onClick={() => reset()}
        className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium shadow-md hover:bg-primary/90 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
}
