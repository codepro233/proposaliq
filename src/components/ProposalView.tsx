"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download, Copy, CheckCheck, ArrowLeft,
  Clock, Building2, ChevronDown, Copy as CopyIcon,
  Trash2, Loader2
} from "lucide-react";

const STATUS_OPTIONS = ["draft", "sent", "accepted", "rejected"];

const statusColors: Record<string, { bg: string; color: string }> = {
  draft: { bg: "var(--surface-2)", color: "var(--muted)" },
  sent: { bg: "#172554", color: "#60a5fa" },
  accepted: { bg: "#052e16", color: "#4ade80" },
  rejected: { bg: "#450a0a", color: "#f87171" },
};

function renderContent(content: string) {
  return content.split("\n").map((line, i) => {
    if (line.startsWith("# ")) {
      return (
        <h2
          key={i}
          className="text-lg font-bold mt-8 mb-3 first:mt-0"
          style={{ fontFamily: "Syne, sans-serif", color: "var(--emerald)" }}
        >
          {line.replace("# ", "")}
        </h2>
      );
    }
    if (line.startsWith("- ") || line.startsWith("• ")) {
      return (
        <li key={i} className="ml-4 text-sm mb-1.5" style={{ color: "var(--text)" }}>
          {line.replace(/^[-•]\s/, "")}
        </li>
      );
    }
    if (line.trim() === "") return <br key={i} />;
    return (
      <p key={i} className="text-sm mb-2 leading-relaxed" style={{ color: "var(--text)" }}>
        {line}
      </p>
    );
  });
}

export default function ProposalView({ proposal: initial }: { proposal: any }) {
  const router = useRouter();
  const [proposal, setProposal] = useState(initial);
  const [copied, setCopied] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [duplicating, setDuplicating] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  async function copyToClipboard() {
    await navigator.clipboard.writeText(proposal.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function updateStatus(status: string) {
    setUpdatingStatus(true);
    setStatusOpen(false);

    const res = await fetch(`/api/proposals/${proposal.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (res.ok) {
      setProposal({ ...proposal, status });
    }
    setUpdatingStatus(false);
  }

  async function duplicate() {
    setDuplicating(true);
    const res = await fetch(`/api/proposals/${proposal.id}/duplicate`, {
      method: "POST",
    });
    const data = await res.json();
    if (res.ok) {
      router.push(`/dashboard/proposals/${data.proposal.id}`);
    }
    setDuplicating(false);
  }

  async function deleteProposal() {
    setDeleting(true);
    const res = await fetch(`/api/proposals/${proposal.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      router.push("/dashboard/proposals");
    }
    setDeleting(false);
  }

  async function downloadPDF() {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF({ unit: "mm", format: "a4" });

    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const maxWidth = pageWidth - margin * 2;
    let y = margin;

    doc.setFillColor(10, 10, 10);
    doc.rect(0, 0, pageWidth, 30, "F");
    doc.setTextColor(16, 185, 129);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("ProposaIQ", margin, 20);
    doc.setTextColor(200, 200, 200);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text(
      `Proposal for ${proposal.clientName}`,
      pageWidth - margin,
      20,
      { align: "right" }
    );

    y = 45;

    for (const line of proposal.content.split("\n")) {
      if (y > 270) { doc.addPage(); y = margin; }

      if (line.startsWith("# ")) {
        doc.setFontSize(13);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(16, 185, 129);
        doc.text(line.replace("# ", "").toUpperCase(), margin, y);
        y += 8;
        doc.setDrawColor(16, 185, 129);
        doc.line(margin, y, pageWidth - margin, y);
        y += 6;
      } else if (line.trim() === "") {
        y += 3;
      } else if (line.startsWith("- ") || line.startsWith("• ")) {
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(50, 50, 50);
        const wrapped = doc.splitTextToSize(
          `• ${line.replace(/^[-•]\s/, "")}`, maxWidth - 5
        );
        doc.text(wrapped, margin + 3, y);
        y += wrapped.length * 5 + 2;
      } else {
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(50, 50, 50);
        const wrapped = doc.splitTextToSize(line, maxWidth);
        doc.text(wrapped, margin, y);
        y += wrapped.length * 5 + 2;
      }
    }

    doc.save(
      `proposal-${proposal.clientName.toLowerCase().replace(/\s+/g, "-")}.pdf`
    );
  }

  const sc = statusColors[proposal.status] || statusColors.draft;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back */}
      <button
        onClick={() => router.push("/dashboard/proposals")}
        className="flex items-center gap-2 text-sm mb-6 transition-colors hover:text-white"
        style={{ color: "var(--muted)" }}
      >
        <ArrowLeft size={16} />
        All Proposals
      </button>

      {/* Header card */}
      <div
        className="rounded-xl border p-6 mb-6"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h2
              className="text-xl font-bold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              {proposal.clientName}
            </h2>
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <span
                className="flex items-center gap-1 text-xs"
                style={{ color: "var(--muted)" }}
              >
                <Building2 size={12} />
                {proposal.industry}
              </span>
              <span
                className="flex items-center gap-1 text-xs"
                style={{ color: "var(--muted)" }}
              >
                <Clock size={12} />
                {proposal.timeline}
              </span>
              <span
                className="text-xs px-2 py-0.5"
                style={{ color: "var(--muted)" }}
              >
                {proposal.budget}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 flex-wrap">

            {/* Status dropdown */}
            <div className="relative">
              <button
                onClick={() => setStatusOpen(!statusOpen)}
                disabled={updatingStatus}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs border transition-colors"
                style={{
                  background: sc.bg,
                  borderColor: "transparent",
                  color: sc.color,
                  fontFamily: "DM Mono, monospace",
                }}
              >
                {updatingStatus ? (
                  <Loader2 size={12} className="animate-spin" />
                ) : null}
                {proposal.status}
                <ChevronDown size={12} />
              </button>

              {statusOpen && (
                <div
                  className="absolute right-0 top-full mt-1 rounded-lg border overflow-hidden z-10 min-w-28"
                  style={{
                    background: "var(--surface-2)",
                    borderColor: "var(--border)",
                  }}
                >
                  {STATUS_OPTIONS.map((s) => {
                    const c = statusColors[s];
                    return (
                      <button
                        key={s}
                        onClick={() => updateStatus(s)}
                        className="w-full text-left px-4 py-2.5 text-xs transition-colors hover:bg-black/20"
                        style={{
                          color: c.color,
                          fontFamily: "DM Mono, monospace",
                        }}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Copy */}
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs border transition-colors"
              style={{
                background: "var(--surface-2)",
                borderColor: "var(--border)",
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              {copied ? <CheckCheck size={14} /> : <Copy size={14} />}
              {copied ? "Copied!" : "Copy"}
            </button>

            {/* Duplicate */}
            <button
              onClick={duplicate}
              disabled={duplicating}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs border transition-colors"
              style={{
                background: "var(--surface-2)",
                borderColor: "var(--border)",
                color: "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              {duplicating ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <CopyIcon size={14} />
              )}
              Duplicate
            </button>

            {/* Download */}
            <button
              onClick={downloadPDF}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
              style={{
                background: "var(--emerald)",
                color: "#000",
                fontFamily: "Syne, sans-serif",
              }}
            >
              <Download size={14} />
              PDF
            </button>

            {/* Delete */}
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs border transition-colors hover:border-red-800 hover:text-red-400"
                style={{
                  background: "var(--surface-2)",
                  borderColor: "var(--border)",
                  color: "var(--muted)",
                  fontFamily: "DM Mono, monospace",
                }}
              >
                <Trash2 size={14} />
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  onClick={deleteProposal}
                  disabled={deleting}
                  className="px-3 py-2 rounded-lg text-xs font-semibold"
                  style={{
                    background: "#7f1d1d",
                    color: "#fca5a5",
                    fontFamily: "DM Mono, monospace",
                  }}
                >
                  {deleting ? "Deleting..." : "Confirm"}
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-2 rounded-lg text-xs"
                  style={{ color: "var(--muted)", fontFamily: "DM Mono, monospace" }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Proposal content */}
      <div
        className="rounded-xl border p-8"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        {renderContent(proposal.content)}
      </div>
    </div>
  );
}