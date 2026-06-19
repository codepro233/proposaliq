export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--bg)" }}>
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold" style={{ fontFamily: "Syne, sans-serif" }}>
            Proposa<span style={{ color: "var(--emerald)" }}>IQ</span>
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
            AI-powered proposals for African freelancers
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}