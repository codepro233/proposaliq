import { auth } from "@/app/lib/auth";
import { redirect } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { prisma } from "@/app/lib/prisma";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { id: session.user.id as string },
    select: { name: true, email: true, credits: true, plan: true },
  });

  return (
    <div className="flex min-h-screen" style={{ background: "var(--bg)" }}>
      <Sidebar user={{ ...session.user, ...user }} />
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto pt-16 lg:pt-8">
        {children}
      </main>
    </div>
  );
}
