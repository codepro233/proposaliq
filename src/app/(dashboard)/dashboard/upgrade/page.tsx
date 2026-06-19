import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { redirect } from "next/navigation";
import { Check, Zap, Crown } from "lucide-react";
import PaystackButton from "@/components/PaystackButton";

const FREE_FEATURES = [
  "5 AI-generated proposals",
  "PDF download",
  "Basic proposal templates",
  "Email support",
];

const PRO_FEATURES = [
  "Unlimited proposals",
  "PDF download",
  "Status tracking",
  "Duplicate & manage proposals",
  "Priority support",
  "All future features",
];

const AGENCY_FEATURES = [
  "Everything in Pro",
  "White-label PDF (your brand)",
  "Up to 5 team members",
  "Client portal (coming soon)",
  "Dedicated support",
  "Early access to new features",
];

export default async function UpgradePage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (user?.plan === "agency") redirect("/dashboard");

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2
          className="text-3xl font-bold mb-3"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Upgrade Your Plan
        </h2>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Stop losing clients to better-looking proposals. Upgrade and close more deals.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6">

        {/* Free */}
        <div
          className="rounded-xl border p-6 flex flex-col"
          style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
          <div className="mb-6">
            <p
              className="text-xs font-semibold mb-3 uppercase tracking-widest"
              style={{ color: "var(--muted)" }}
            >
              Free
            </p>
            <div className="flex items-end gap-1">
              <span
                className="text-4xl font-bold"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                ₦0
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
              forever
            </p>
          </div>

          <ul className="space-y-3 flex-1 mb-6">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-2 text-xs"
                style={{ color: "var(--muted)" }}>
                <Check size={14} className="mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <div
            className="w-full py-3 rounded-lg text-sm text-center"
            style={{
              background: "var(--surface-2)",
              color: "var(--muted)",
              fontFamily: "Syne, sans-serif",
            }}
          >
            {user?.plan === "free" ? "Current Plan" : "Downgraded"}
          </div>
        </div>

        {/* Pro */}
        <div
          className="rounded-xl border p-6 flex flex-col relative"
          style={{
            background: "var(--surface)",
            borderColor: "var(--emerald)",
          }}
        >
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
            style={{
              background: "var(--emerald)",
              color: "#000",
              fontFamily: "Syne, sans-serif",
            }}
          >
            <Zap size={12} />
            Most Popular
          </div>

          <div className="mb-6">
            <p
              className="text-xs font-semibold mb-3 uppercase tracking-widest"
              style={{ color: "var(--emerald)" }}
            >
              Pro
            </p>
            <div className="flex items-end gap-1">
              <span
                className="text-4xl font-bold"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                ₦3,000
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
              per month
            </p>
          </div>

          <ul className="space-y-3 flex-1 mb-6">
            {PRO_FEATURES.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-xs"
                style={{ color: "var(--text)" }}
              >
                <Check
                  size={14}
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--emerald)" }}
                />
                {f}
              </li>
            ))}
          </ul>

          {user?.plan === "pro" ? (
            <div
              className="w-full py-3 rounded-lg text-sm text-center"
              style={{
                background: "#052e16",
                color: "var(--emerald)",
                fontFamily: "Syne, sans-serif",
              }}
            >
              ✓ Current Plan
            </div>
          ) : (
            <PaystackButton
              email={session.user.email!}
              plan="pro"
              amount={300000}
              label="Upgrade to Pro — ₦3,000/mo"
            />
          )}
        </div>

        {/* Agency */}
        <div
          className="rounded-xl border p-6 flex flex-col"
          style={{ background: "var(--surface)", borderColor: "#4c1d95" }}
        >
          <div className="mb-6">
            <p
              className="text-xs font-semibold mb-3 uppercase tracking-widest flex items-center gap-1"
              style={{ color: "#a78bfa" }}
            >
              <Crown size={12} />
              Agency
            </p>
            <div className="flex items-end gap-1">
              <span
                className="text-4xl font-bold"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                ₦8,000
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
              per month
            </p>
          </div>

          <ul className="space-y-3 flex-1 mb-6">
            {AGENCY_FEATURES.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-xs"
                style={{ color: "var(--text)" }}
              >
                <Check
                  size={14}
                  className="mt-0.5 shrink-0"
                  style={{ color: "#a78bfa" }}
                />
                {f}
              </li>
            ))}
          </ul>

          <PaystackButton
            email={session.user.email!}
            plan="agency"
            amount={800000}
            label="Upgrade to Agency — ₦8,000/mo"
          />
        </div>
      </div>

      {/* FAQ */}
      <div
        className="mt-10 rounded-xl border p-6"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <h3
          className="font-bold mb-5"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          Common Questions
        </h3>
        <div className="grid grid-cols-2 gap-6">
          {[
            {
              q: "Can I cancel anytime?",
              a: "Yes. No contracts, no lock-in. Cancel from your account settings at any time.",
            },
            {
              q: "What payment methods are accepted?",
              a: "Card, bank transfer, and USSD via Paystack. All Nigerian banks supported.",
            },
            {
              q: "What happens to my proposals if I downgrade?",
              a: "Your proposals are never deleted. You just won't be able to generate new ones until you upgrade again.",
            },
            {
              q: "Is my payment secure?",
              a: "Yes. All payments are processed by Paystack, the leading payment provider in Africa.",
            },
          ].map(({ q, a }) => (
            <div key={q}>
              <p
                className="text-sm font-semibold mb-1"
                style={{ fontFamily: "Syne, sans-serif" }}
              >
                {q}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
                {a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}