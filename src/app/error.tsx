"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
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
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--bg)" }}
    >
      <div className="text-center">
        <AlertTriangle
          size={40}
          className="mx-auto mb-4"
          style={{ color: "#f87171" }}
        />
        <h2
          className="text-xl font-bold mb-2"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Something went wrong
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          {error.message || "An unexpected error occurred."}
        </p>
        <button
          onClick={reset}
          className="px-5 py-2.5 rounded-lg text-sm font-semibold"
          style={{
            background: "var(--emerald)",
            color: "#000",
            fontFamily: "Syne, sans-serif",
          }}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}