"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, ChevronLeft, Loader2, Sparkles } from "lucide-react";

const STEPS = [
  { id: 1, label: "Client Info" },
  { id: 2, label: "Project Details" },
  { id: 3, label: "Scope & Budget" },
];

const INDUSTRIES = [
  "Technology", "E-commerce", "Finance / Fintech",
  "Real Estate", "Healthcare", "Education",
  "Fashion & Retail", "Food & Beverage", "Media & Entertainment",
  "Logistics", "Agriculture", "Other",
];

const PROJECT_TYPES = [
  "Website Design & Development",
  "Mobile App Development",
  "Brand Identity & Logo Design",
  "Social Media Management",
  "Content Writing & Copywriting",
  "SEO & Digital Marketing",
  "UI/UX Design",
  "Video Production",
  "Consulting & Strategy",
  "Custom Software Development",
];

const TIMELINES = [
  "1 week", "2 weeks", "3 weeks",
  "1 month", "6 weeks", "2 months",
  "3 months", "6 months", "Ongoing",
];

const BUDGETS = [
  "Under ₦50,000", "₦50,000 – ₦100,000",
  "₦100,000 – ₦250,000", "₦250,000 – ₦500,000",
  "₦500,000 – ₦1,000,000", "Above ₦1,000,000",
  "To be discussed",
];

export default function NewProposalPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    clientName: "",
    industry: "",
    projectType: "",
    budget: "",
    timeline: "",
    deliverables: "",
  });

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function canProceed() {
    if (step === 1) return form.clientName && form.industry;
    if (step === 2) return form.projectType && form.timeline;
    if (step === 3) return form.budget && form.deliverables;
    return false;
  }

  async function handleGenerate() {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/proposals/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Generation failed");
        setLoading(false);
        return;
      }

      router.push(`/dashboard/proposals/${data.proposal.id}`);
    } catch (err) {
      setError("Something went wrong. Try again.");
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
          New Proposal
        </h2>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          Fill in the details and AI will write your proposal
        </p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center gap-2">
            <div
              className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-full transition-all"
              style={{
                background: step >= s.id ? "var(--emerald)" : "var(--surface)",
                color: step >= s.id ? "#000" : "var(--muted)",
                fontFamily: "DM Mono, monospace",
              }}
            >
              <span>{s.id}</span>
              <span>{s.label}</span>
            </div>
            {i < STEPS.length - 1 && (
              <div className="w-6 h-px" style={{ background: "var(--border)" }} />
            )}
          </div>
        ))}
      </div>

      <div
        className="rounded-xl border p-6"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-5">
            <h3 className="font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Who is this proposal for?
            </h3>

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--muted)" }}>
                Client Name / Company
              </label>
              <input
                type="text"
                value={form.clientName}
                onChange={(e) => update("clientName", e.target.value)}
                placeholder="e.g. Jumia Nigeria Ltd"
                className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-emerald-500 transition-colors"
                style={{
                  background: "var(--surface-2)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                  fontFamily: "DM Mono, monospace",
                }}
              />
            </div>

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--muted)" }}>
                Industry
              </label>
              <div className="grid grid-cols-3 gap-2">
                {INDUSTRIES.map((ind) => (
                  <button
                    key={ind}
                    onClick={() => update("industry", ind)}
                    className="px-3 py-2 rounded-lg text-xs border transition-all text-left"
                    style={{
                      background: form.industry === ind ? "#052e16" : "var(--surface-2)",
                      borderColor: form.industry === ind ? "var(--emerald)" : "var(--border)",
                      color: form.industry === ind ? "var(--emerald)" : "var(--muted)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {ind}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-5">
            <h3 className="font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              What's the project?
            </h3>

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--muted)" }}>
                Project Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {PROJECT_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => update("projectType", type)}
                    className="px-3 py-2.5 rounded-lg text-xs border transition-all text-left"
                    style={{
                      background: form.projectType === type ? "#052e16" : "var(--surface-2)",
                      borderColor: form.projectType === type ? "var(--emerald)" : "var(--border)",
                      color: form.projectType === type ? "var(--emerald)" : "var(--muted)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--muted)" }}>
                Timeline
              </label>
              <div className="grid grid-cols-3 gap-2">
                {TIMELINES.map((t) => (
                  <button
                    key={t}
                    onClick={() => update("timeline", t)}
                    className="px-3 py-2 rounded-lg text-xs border transition-all"
                    style={{
                      background: form.timeline === t ? "#052e16" : "var(--surface-2)",
                      borderColor: form.timeline === t ? "var(--emerald)" : "var(--border)",
                      color: form.timeline === t ? "var(--emerald)" : "var(--muted)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-5">
            <h3 className="font-bold mb-4" style={{ fontFamily: "Syne, sans-serif" }}>
              Scope & Budget
            </h3>

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--muted)" }}>
                Budget Range
              </label>
              <div className="grid grid-cols-2 gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    onClick={() => update("budget", b)}
                    className="px-3 py-2.5 rounded-lg text-xs border transition-all text-left"
                    style={{
                      background: form.budget === b ? "#052e16" : "var(--surface-2)",
                      borderColor: form.budget === b ? "var(--emerald)" : "var(--border)",
                      color: form.budget === b ? "var(--emerald)" : "var(--muted)",
                      fontFamily: "DM Mono, monospace",
                    }}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs mb-2" style={{ color: "var(--muted)" }}>
                Key Deliverables
              </label>
              <textarea
                value={form.deliverables}
                onChange={(e) => update("deliverables", e.target.value)}
                placeholder="e.g. 5-page website, admin dashboard, mobile responsive design, 3 months support, SEO setup..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-emerald-500 transition-colors resize-none"
                style={{
                  background: "var(--surface-2)",
                  borderColor: "var(--border)",
                  color: "var(--text)",
                  fontFamily: "DM Mono, monospace",
                }}
              />
            </div>

            {error && (
              <p className="text-xs text-red-400">{error}</p>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t"
          style={{ borderColor: "var(--border)" }}>
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 1}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm disabled:opacity-30 transition-opacity"
            style={{ color: "var(--muted)", fontFamily: "DM Mono, monospace" }}
          >
            <ChevronLeft size={16} />
            Back
          </button>

          {step < 3 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-40 transition-opacity"
              style={{
                background: "var(--emerald)",
                color: "#fff",
                fontFamily: "Syne, sans-serif",
              }}
            >
              Next
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleGenerate}
              disabled={!canProceed() || loading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold disabled:opacity-40 transition-opacity"
              style={{
                background: "var(--emerald)",
                color: "#fff",
                fontFamily: "Syne, sans-serif",
              }}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  Generate Proposal
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}