import { SkeletonProposal } from "@/components/Skeleton";

export default function ProposalLoading() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="h-4 w-24 rounded animate-pulse mb-6"
        style={{ background: "var(--surface)" }} />
      <div
        className="rounded-xl border p-6 mb-6 animate-pulse"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <div className="h-6 w-48 rounded" style={{ background: "var(--surface-2)" }} />
            <div className="h-3 w-32 rounded" style={{ background: "var(--surface-2)" }} />
          </div>
          <div className="flex gap-2">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-9 w-20 rounded-lg"
                style={{ background: "var(--surface-2)" }} />
            ))}
          </div>
        </div>
      </div>
      <SkeletonProposal />
    </div>
  );
}