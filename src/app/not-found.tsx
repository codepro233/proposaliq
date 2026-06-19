import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--bg)" }}
    >
      <div className="text-center">
        <FileQuestion
          size={48}
          className="mx-auto mb-4"
          style={{ color: "var(--muted)" }}
        />
        <h2
          className="text-2xl font-bold mb-2"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Page not found
        </h2>
        <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
          The page you're looking for doesn't exist or was moved.
        </p>
        <Link
          href="/dashboard"
          className="px-5 py-2.5 rounded-lg text-sm font-semibold"
          style={{
            background: "var(--emerald)",
            color: "#000",
            fontFamily: "Syne, sans-serif",
          }}
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}