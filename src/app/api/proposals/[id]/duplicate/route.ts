import { NextResponse } from "next/server";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const original = await prisma.proposal.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!original) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const duplicate = await prisma.proposal.create({
      data: {
        userId: session.user.id,
        clientName: `${original.clientName} (Copy)`,
        industry: original.industry,
        projectType: original.projectType,
        budget: original.budget,
        timeline: original.timeline,
        deliverables: original.deliverables,
        content: original.content,
        status: "draft",
      },
    });

    return NextResponse.json({ proposal: duplicate });
  } catch (err) {
    return NextResponse.json({ error: "Duplicate failed" }, { status: 500 });
  }
}
