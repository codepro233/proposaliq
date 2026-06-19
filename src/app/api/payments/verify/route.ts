import { NextResponse } from "next/server";
import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { reference, plan } = await req.json();

    if (!reference) {
      return NextResponse.json({ error: "No reference" }, { status: 400 });
    }

    // Verify with Paystack
    const verify = await fetch(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        },
      }
    );

    const result = await verify.json();

    if (!result.status || result.data.status !== "success") {
      return NextResponse.json(
        { error: "Payment verification failed" },
        { status: 400 }
      );
    }

    // Upgrade user
    const updateData =
      plan === "pro"
        ? { plan: "pro", credits: 999 }
        : { plan: "agency", credits: 9999 };

    await prisma.user.update({
      where: { id: session.user.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, plan });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Verification error" }, { status: 500 });
  }
}