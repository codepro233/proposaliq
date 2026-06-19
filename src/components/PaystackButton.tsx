"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";

declare global {
  interface Window {
    PaystackPop: {
      setup: (config: object) => { openIframe: () => void };
    };
  }
}

export default function PaystackButton({
  email,
  amount,
  plan,
  label,
}: {
  email: string;
  amount: number;
  plan: string;
  label: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handlePayment() {
    const handler = window.PaystackPop.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
      email,
      amount,
      currency: "NGN",
      ref: `ref_${Date.now()}`,
      onClose: function () {
        console.log("Payment closed");
      },
      callback: function (response: { reference: string }) {
        console.log("Payment success:", response);
        setLoading(true);
        fetch("/api/upgrade", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan, reference: response.reference }),
        }).then(() => {
          router.push("/dashboard");
          router.refresh();
        });
      },
    });
    handler.openIframe();
  }

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-lg transition disabled:opacity-50 flex items-center justify-center gap-2"
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {loading ? "Processing..." : label}
    </button>
  );
}
