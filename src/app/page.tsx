import Link from "next/link";
import { auth } from "@/app/lib/auth";
import { redirect } from "next/navigation";
import {
  Sparkles, FileText, Download,
  CheckCircle, ArrowRight, Zap,
  Clock, TrendingUp
} from "lucide-react";

export default async function HomePage() {
  const session = await auth();
  if (session) redirect("/dashboard");

  return (
    <div style={{ background: "var(--bg)", color: "var(--text)" }}>

      {/* Nav */}
      <nav
        className="flex items-center justify-between px-6 lg:px-16 py-5 border-b sticky top-0 z-50"
        style={{ background: "var(--bg)", borderColor: "var(--border)" }}
      >
        <h1 className="text-xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
          Proposa<span style={{ color: "var(--emerald)" }}>IQ</span>
        </h1>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm transition-colors hover:text-white"
            style={{ color: "var(--muted)", fontFamily: "DM Mono, monospace" }}
          >
            Sign in
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-lg text-sm font-semibold"
            style={{
              background: "var(--emerald)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
            }}
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 lg:px-16 pt-24 pb-20 text-center max-w-4xl mx-auto">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs mb-8 border"
          style={{
            background: "#052e16",
            borderColor: "#14532d",
            color: "var(--emerald)",
            fontFamily: "DM Mono, monospace",
          }}
        >
          <Sparkles size={12} />
          AI-powered proposals for African freelancers
        </div>

        <h2
          className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Win more clients with{" "}
          <span style={{ color: "var(--emerald)" }}>proposals that close.</span>
        </h2>

        <p
          className="text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: "var(--muted)" }}
        >
          Stop spending hours writing proposals. ProposaIQ generates professional,
          persuasive client proposals in under 60 seconds — tailored to your
          project, your client, and your budget.
        </p>

        <div className="flex items-center justify-center gap-4 flex-wrap">
          <Link
            href="/register"
            className="flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm font-semibold"
            style={{
              background: "var(--emerald)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
            }}
          >
            Generate Your First Proposal Free
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/login"
            className="flex items-center gap-2 px-6 py-3.5 rounded-lg text-sm border transition-colors hover:border-emerald-800"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted)",
              fontFamily: "DM Mono, monospace",
            }}
          >
            Sign in
          </Link>
        </div>

        <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>
          Free to start · No credit card required · 5 proposals on us
        </p>
      </section>

      {/* Stats bar */}
      <div
        className="border-y px-6 lg:px-16 py-8"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { value: "60s", label: "Average generation time" },
            { value: "8+", label: "Proposal sections generated" },
            { value: "₦0", label: "To get started" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p
                className="text-3xl font-bold mb-1"
                style={{ fontFamily: "Syne, sans-serif", color: "var(--emerald)" }}
              >
                {value}
              </p>
              <p className="text-xs" style={{ color: "var(--muted)" }}>
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* How it works */}
      <section className="px-6 lg:px-16 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "var(--emerald)", fontFamily: "DM Mono, monospace" }}
          >
            How it works
          </p>
          <h3
            className="text-3xl font-bold"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            From brief to proposal in 3 steps
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              step: "01",
              icon: FileText,
              title: "Fill the brief",
              desc: "Tell us your client's name, industry, project type, budget, and timeline. Takes under 2 minutes.",
            },
            {
              step: "02",
              icon: Sparkles,
              title: "AI writes your proposal",
              desc: "Our AI generates a full 8-section proposal — executive summary, approach, deliverables, timeline, and more.",
            },
            {
              step: "03",
              icon: Download,
              title: "Download & send",
              desc: "Download a branded PDF or copy the text. Send it to your client and start closing.",
            },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="rounded-xl border p-6 relative"
              style={{ background: "var(--surface)", borderColor: "var(--border)" }}
            >
              <p
                className="text-4xl font-bold mb-4 opacity-20"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {step}
              </p>
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                style={{ background: "#052e16" }}
              >
                <Icon size={18} style={{ color: "var(--emerald)" }} />
              </div>
              <h4
                className="font-bold mb-2"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {title}
              </h4>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section
        className="px-6 lg:px-16 py-24 border-t"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p
              className="text-xs uppercase tracking-widest mb-3"
              style={{ color: "var(--emerald)", fontFamily: "DM Mono, monospace" }}
            >
              Features
            </p>
            <h3
              className="text-3xl font-bold"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Everything you need to close deals
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[
              {
                icon: Sparkles,
                title: "AI that writes like a pro",
                desc: "Trained on winning proposal structures. Every proposal includes an executive summary, approach, deliverables, milestones, and a compelling close.",
              },
              {
                icon: Download,
                title: "Branded PDF export",
                desc: "Download a professionally formatted A4 PDF instantly. Clean, client-ready, and designed to impress.",
              },
              {
                icon: TrendingUp,
                title: "Track your win rate",
                desc: "Mark proposals as draft, sent, accepted, or rejected. See your win rate on your dashboard and improve over time.",
              },
              {
                icon: Clock,
                title: "Built for African freelancers",
                desc: "Naira pricing, Nigerian business context, and local industry understanding built into every proposal generated.",
              },
              {
                icon: Zap,
                title: "Duplicate & reuse",
                desc: "Won a client in a similar space? Duplicate the proposal, update the details, and send. Half the work, same result.",
              },
              {
                icon: CheckCircle,
                title: "Proposal history",
                desc: "All your proposals saved in one place. Search, filter by status, and access any past proposal in seconds.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-xl border"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: "#052e16" }}
                >
                  <Icon size={16} style={{ color: "var(--emerald)" }} />
                </div>
                <div>
                  <h4
                    className="font-bold mb-1 text-sm"
                    style={{ fontFamily: "Syne, sans-serif" }}
                  >
                    {title}
                  </h4>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 lg:px-16 py-24 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p
            className="text-xs uppercase tracking-widest mb-3"
            style={{ color: "var(--emerald)", fontFamily: "DM Mono, monospace" }}
          >
            Pricing
          </p>
          <h3
            className="text-3xl font-bold"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Simple, honest pricing
          </h3>
          <p className="text-sm mt-3" style={{ color: "var(--muted)" }}>
            Start free. Upgrade when you're ready.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              name: "Free",
              price: "₦0",
              period: "forever",
              color: "var(--muted)",
              border: "var(--border)",
              features: [
                "5 AI proposals",
                "PDF download",
                "Proposal history",
                "Status tracking",
              ],
              cta: "Get Started Free",
              href: "/register",
              highlight: false,
            },
            {
              name: "Pro",
              price: "₦3,000",
              period: "per month",
              color: "var(--emerald)",
              border: "var(--emerald)",
              features: [
                "Unlimited proposals",
                "PDF download",
                "Proposal history",
                "Status tracking",
                "Duplicate proposals",
                "Priority support",
              ],
              cta: "Start Pro",
              href: "/register",
              highlight: true,
            },
            {
              name: "Agency",
              price: "₦8,000",
              period: "per month",
              color: "#a78bfa",
              border: "#4c1d95",
              features: [
                "Everything in Pro",
                "White-label PDF",
                "5 team members",
                "Client portal (soon)",
                "Dedicated support",
                "Early access",
              ],
              cta: "Start Agency",
              href: "/register",
              highlight: false,
            },
          ].map(({ name, price, period, color, border, features, cta, href, highlight }) => (
            <div
              key={name}
              className="rounded-xl border p-6 flex flex-col"
              style={{
                background: "var(--surface)",
                borderColor: border,
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color, fontFamily: "DM Mono, monospace" }}
              >
                {name}
              </p>
              <div className="mb-6">
                <span
                  className="text-4xl font-bold"
                  style={{ fontFamily: "Syne, sans-serif" }}
                >
                  {price}
                </span>
                <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
                  {period}
                </p>
              </div>

              <ul className="space-y-3 flex-1 mb-6">
                {features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-2 text-xs"
                    style={{ color: "var(--text)" }}
                  >
                    <CheckCircle size={13} style={{ color }} />
                    {f}
                  </li>
                ))}
              </ul>

              <Link
                href={href}
                className="w-full py-3 rounded-lg text-sm font-semibold text-center block transition-opacity hover:opacity-90"
                style={{
                  background: highlight ? "var(--emerald)" : "var(--surface-2)",
                  color: highlight ? "#000" : "var(--muted)",
                  fontFamily: "Syne, sans-serif",
                }}
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="px-6 lg:px-16 py-24 border-t text-center"
        style={{ borderColor: "var(--border)", background: "var(--surface)" }}
      >
        <div className="max-w-2xl mx-auto">
          <h3
            className="text-4xl font-bold mb-4"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Your next client is waiting.
          </h3>
          <p className="text-sm mb-8 leading-relaxed" style={{ color: "var(--muted)" }}>
            Every day without a great proposal is a deal lost. Start free,
            generate your first proposal in 60 seconds, and see the difference.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg text-sm font-semibold"
            style={{
              background: "var(--emerald)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
            }}
          >
            Get Started — It's Free
            <ArrowRight size={16} />
          </Link>
          <p className="text-xs mt-4" style={{ color: "var(--muted)" }}>
            No credit card · 5 free proposals · Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="px-6 lg:px-16 py-8 border-t"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <p className="text-sm font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
            Proposa<span style={{ color: "var(--emerald)" }}>IQ</span>
          </p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            Built for African freelancers. Powered by AI.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/login"
              className="text-xs transition-colors hover:text-white"
              style={{ color: "var(--muted)" }}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="text-xs transition-colors hover:text-white"
              style={{ color: "var(--muted)" }}
            >
              Register
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
}