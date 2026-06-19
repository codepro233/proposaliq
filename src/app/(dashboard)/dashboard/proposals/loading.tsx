import { SkeletonRow } from "@/components/Skeleton";

export default function ProposalsLoading() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <div className="h-8 w-36 rounded animate-pulse mb-2"
            style={{ background: "var(--surface)" }} />
          <div className="h-4 w-24 rounded animate-pulse"
            style={{ background: "var(--surface)" }} />
        </div>
        <div className="h-10 w-32 rounded-lg animate-pulse"
          style={{ background: "var(--surface)" }} />
      </div>
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => <SkeletonRow key={i} />)}
      </div>
    </div>
  );
}