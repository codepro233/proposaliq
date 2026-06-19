"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle, X } from "lucide-react";

export default function UpgradeBanner() {
  const params = useSearchParams();
  const router = useRouter();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (params.get("upgraded") === "true") {
      setShow(true);
      setTimeout(() => {
        setShow(false);
        router.replace("/dashboard");
      }, 4000);
    }
  }, [params]);

  if (!show) return null;

  return (
    <div
      className="flex items-center justify-between rounded-xl border p-4 mb-6"
      style={{ background: "#052e16", borderColor: "var(--emerald)" }}
    >
      <div className="flex items-center gap-3">
        <CheckCircle size={18} style={{ color: "var(--emerald)" }} />
        <div>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--emerald)", fontFamily: "Syne, sans-serif" }}
          >
            You're now on Pro 🎉
          </p>
          <p className="text-xs" style={{ color: "#4ade80" }}>
            Unlimited proposals unlocked. Go build.
          </p>
        </div>
      </div>
      <button onClick={() => setShow(false)}>
        <X size={16} style={{ color: "var(--emerald)" }} />
      </button>
    </div>
  );
}