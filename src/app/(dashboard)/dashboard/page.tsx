import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import {
  FileText, Zap, TrendingUp,
  CheckCircle, Clock, Send
} from "lucide-react";
import Link from "next/link";
import UpgradeBanner from "@/components/UpgradeBanner";
import { Suspense } from "react";

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id as string;

  const [proposals, user] = await Promise.all([
    prisma.proposal.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findUnique({ where: { id: userId } }),
  ]);

  const total = proposals.length;
  const accepted = proposals.filter((p) => p.status === "accepted").length;
  const sent = proposals.filter((p) => p.status === "sent").length;
  const drafts = proposals.filter((p) => p.status === "draft").length;
  const recent = proposals.slice(0, 5);

  const winRate = sent + accepted > 0
    ? Math.round((accepted / (sent + accepted)) * 100)
    : 0;

  const stats = [
    { label: "Total Proposals", value: total, icon: FileText, color: "var(--emerald)" },
    { label: "Credits Left", value: user?.credits ?? 5, icon: Zap, color: "#facc15" },
    { label: "Win Rate", value: `${winRate}%`, icon: TrendingUp, color: "#60a5fa" },
    { label: "Accepted", value: accepted, icon: CheckCircle, color: "#4ade80" },
    { label: "Sent", value: sent, icon: Send, color: "#a78bfa" },
    { label: "Drafts", value: drafts, icon: Clock, color: "var(--muted)" },
  ];

  const statusColors: Record<string, { bg: string; color: string }> = {
    draft: { bg: "var(--surface-2)", color: "var(--muted)" },
    sent: { bg: "#172554", color: "#60a5fa" },
    accepted: { bg: "#052e16", color: "#4ade80" },
    rejected: { bg: "#450a0a", color: "#f87171" },
  };

  return (
    <div>
      {/* Greeting */}
      <div className="mb-8">
        <h2
          className="text-2xl font-bold"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Welcome back, {session?.user?.name?.split(" ")[0]} 👋
        </h2>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          {total === 0
            ? "Create your first proposal and start winning clients."
            : `You have ${drafts} draft${drafts !== 1 ? "s" : ""} and ${sent} proposal${sent !== 1 ? "s" : ""} awaiting response.`}
        </p>
      </div>
      <Suspense fallback={null}>
  <UpgradeBanner />
</Suspense>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {stats.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="rounded-xl p-5 border"
            style={{ background: "var(--surface)", borderColor: "var(--border)" }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs" style={{ color: "var(--muted)" }}>
                {label}
              </p>
              <Icon size={15} style={{ color }} />
            </div>
            <p
              className="text-3xl font-bold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Credits warning */}
      {(user?.credits ?? 5) <= 2 && user?.plan === "free" && (
        <div
          className="rounded-xl border p-4 mb-6 flex items-center justify-between"
          style={{ background: "#1c1007", borderColor: "#92400e" }}
        >
          <div>
            <p className="text-sm font-semibold" style={{ color: "#fbbf24" }}>
              Running low on credits
            </p>
            <p className="text-xs mt-0.5" style={{ color: "#d97706" }}>
              You have {user?.credits} credit{user?.credits !== 1 ? "s" : ""} left on the free plan.
            </p>
          </div>
          <Link
            href="/dashboard/upgrade"
            className="px-4 py-2 rounded-lg text-xs font-semibold"
            style={{ background: "#92400e", color: "#fbbf24", fontFamily: "Syne, sans-serif" }}
          >
            Upgrade to Pro
          </Link>
        </div>
      )}

      {/* Recent proposals */}
      <div
        className="rounded-xl border p-6"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
            Recent Proposals
          </h3>
          <Link
            href="/dashboard/proposals/new"
            className="text-xs px-4 py-2 rounded-lg font-semibold"
            style={{
              background: "var(--emerald)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
            }}
          >
            + New
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="text-center py-12">
            <FileText
              size={32}
              className="mx-auto mb-3"
              style={{ color: "var(--muted)" }}
            />
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              No proposals yet. Create your first one.
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {recent.map((p) => {
              const sc = statusColors[p.status] || statusColors.draft;
              return (
                <Link
                  key={p.id}
                  href={`/dashboard/proposals/${p.id}`}
                  className="flex items-center justify-between p-4 rounded-lg border transition-all hover:border-emerald-800"
                  style={{
                    background: "var(--surface-2)",
                    borderColor: "var(--border)",
                  }}
                >
                  <div>
                    <p className="text-sm font-medium">{p.clientName}</p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "var(--muted)" }}
                    >
                      {p.projectType} · {p.timeline}
                    </p>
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

            {proposals.length > 5 && (
              <Link
                href="/dashboard/proposals"
                className="block text-center text-xs pt-3 transition-colors hover:text-white"
                style={{ color: "var(--muted)" }}
              >
                View all {proposals.length} proposals →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}