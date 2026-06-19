export function SkeletonCard() {
  return (
    <div
      className="rounded-xl border p-5 animate-pulse"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="h-3 w-24 rounded" style={{ background: "var(--surface-2)" }} />
        <div className="h-4 w-4 rounded" style={{ background: "var(--surface-2)" }} />
      </div>
      <div className="h-8 w-16 rounded" style={{ background: "var(--surface-2)" }} />
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div
      className="flex items-center justify-between p-4 rounded-lg border animate-pulse"
      style={{ background: "var(--surface-2)", borderColor: "var(--border)" }}
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-lg" style={{ background: "var(--border)" }} />
        <div className="space-y-2">
          <div className="h-3 w-32 rounded" style={{ background: "var(--border)" }} />
          <div className="h-2 w-20 rounded" style={{ background: "var(--border)" }} />
        </div>
      </div>
      <div className="h-6 w-16 rounded-full" style={{ background: "var(--border)" }} />
    </div>
  );
}

export function SkeletonProposal() {
  return (
    <div
      className="rounded-xl border p-8 animate-pulse space-y-4"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}
    >
      <div className="h-5 w-40 rounded" style={{ background: "var(--surface-2)" }} />
      <div className="h-px w-full" style={{ background: "var(--border)" }} />
      <div className="space-y-2">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="h-3 rounded"
            style={{
              background: "var(--surface-2)",
              width: `${[90, 75, 85, 60][i]}%`,
            }}
          />
        ))}
      </div>
      <div className="h-5 w-32 rounded mt-6" style={{ background: "var(--surface-2)" }} />
      <div className="space-y-2">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-3 rounded"
            style={{
              background: "var(--surface-2)",
              width: `${[80, 70, 90][i]}%`,
            }}
          />
        ))}
      </div>
    </div>
  );
}