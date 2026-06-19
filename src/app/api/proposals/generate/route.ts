import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { generateProposal } from "@/app/lib/openrouter";
import { z } from "zod";

const schema = z.object({
  clientName: z.string().min(1),
  industry: z.string().min(1),
  projectType: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  deliverables: z.string().min(1),
});

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  if (user.plan === "free" && user.credits <= 0) {
    return NextResponse.json({ error: "No credits left. Please upgrade." }, { status: 403 });
  }

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid input" }, { status: 400 });

  const content = await generateProposal(parsed.data);

  const proposal = await prisma.proposal.create({
    data: { userId: session.user.id, ...parsed.data, content },
  });

  if (user.plan === "free") {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { credits: { decrement: 1 } },
    });
  }

  return NextResponse.json({ proposal });
}
