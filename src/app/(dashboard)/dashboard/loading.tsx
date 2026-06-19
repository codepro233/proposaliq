import { SkeletonCard, SkeletonRow } from "@/components/Skeleton";

export default function DashboardLoading() {
  return (
    <div>
      <div className="mb-8">
        <div
          className="h-8 w-48 rounded animate-pulse mb-2"
          style={{ background: "var(--surface)" }}
        />
        <div
          className="h-4 w-64 rounded animate-pulse"
          style={{ background: "var(--surface)" }}
        />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
      </div>

      <div
        className="rounded-xl border p-6"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="h-5 w-32 rounded animate-pulse mb-5"
          style={{ background: "var(--surface-2)" }} />
        <div className="space-y-3">
          {[...Array(4)].map((_, i) => <SkeletonRow key={i} />)}
        </div>
      </div>
    </div>
  );
}