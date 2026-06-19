import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import Link from "next/link";
import { FileText, Plus, Clock, Building2 } from "lucide-react";

export default async function ProposalsPage() {
  const session = await auth();

  const proposals = await prisma.proposal.findMany({
    where: { userId: session?.user?.id as string },
    orderBy: { createdAt: "desc" },
  });

  const statusColors: Record<string, { bg: string; color: string }> = {
    draft: { bg: "var(--surface-2)", color: "var(--muted)" },
    sent: { bg: "#172554", color: "#60a5fa" },
    accepted: { bg: "#052e16", color: "#4ade80" },
    rejected: { bg: "#450a0a", color: "#f87171" },
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
            Proposals
          </h2>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            {proposals.length} proposal{proposals.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link
          href="/dashboard/proposals/new"
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold"
          style={{
            background: "var(--emerald)",
            color: "#000",
            fontFamily: "Syne, sans-serif",
          }}
        >
          <Plus size={16} />
          New Proposal
        </Link>
      </div>

      {proposals.length === 0 ? (
        <div
          className="rounded-xl border p-16 text-center"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <FileText size={40} className="mx-auto mb-4" style={{ color: "var(--muted)" }} />
          <h3 className="font-bold mb-2" style={{ fontFamily: "Syne, sans-serif" }}>
            No proposals yet
          </h3>
          <p className="text-sm mb-6" style={{ color: "var(--muted)" }}>
            Create your first AI-generated proposal in under 2 minutes
          </p>
          <Link
            href="/dashboard/proposals/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold"
            style={{
              background: "var(--emerald)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
            }}
          >
            <Plus size={16} />
            Create Proposal
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {proposals.map((p) => {
            const sc = statusColors[p.status] || statusColors.draft;
            return (
              <Link
                key={p.id}
                href={`/dashboard/proposals/${p.id}`}
                className="flex items-center justify-between p-5 rounded-xl border transition-all hover:border-emerald-800"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ background: "var(--surface-2)" }}
                  >
                    <FileText size={18} style={{ color: "var(--emerald)" }} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{p.clientName}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs" style={{ color: "var(--muted)" }}>
                        <Building2 size={11} />
                        {p.industry}
                      </span>
                      <span className="flex items-center gap-1 text-xs" style={{ color: "var(--muted)" }}>
                        <Clock size={11} />
                        {p.timeline}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <p className="text-xs" style={{ color: "var(--muted)" }}>
                    {p.budget}
                  </p>
                  <span
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{ background: sc.bg, color: sc.color }}
                  >
                    {p.status}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}