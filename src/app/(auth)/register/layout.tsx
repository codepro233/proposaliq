"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    setError("");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error || "Something went wrong");
      setLoading(false);
      return;
    }

    await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    router.push("/dashboard");
  }

  return (
    <div className="rounded-xl p-8 border"
      style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
      <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "Syne, sans-serif" }}>
        Create your account
      </h2>

      <div className="space-y-4">
        <div>
          <label className="block text-xs mb-1" style={{ color: "var(--muted)" }}>
            Full Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Tomide Yagi"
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
          <label className="block text-xs mb-1" style={{ color: "var(--muted)" }}>
            Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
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
          <label className="block text-xs mb-1" style={{ color: "var(--muted)" }}>
            Password
          </label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg text-sm outline-none border focus:border-emerald-500 transition-colors"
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

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 rounded-lg text-sm font-semibold transition-opacity disabled:opacity-50"
          style={{
            background: "var(--emerald)",
            color: "#000",
            fontFamily: "Syne, sans-serif",
          }}
        >
          {loading ? "Creating account..." : "Get Started Free"}
        </button>
      </div>

      <p className="text-xs text-center mt-6" style={{ color: "var(--muted)" }}>
        Already have an account?{" "}
        <Link href="/login" className="text-emerald-400 hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}