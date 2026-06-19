import { auth } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { notFound } from "next/navigation";
import ProposalView from "@/components/ProposalView";

export default async function ProposalPage({
  params,
}: {
  params: { id: string };
}) {
  const session = await auth();

  const proposal = await prisma.proposal.findFirst({
    where: {
      id: params.id,
      userId: session?.user?.id as string,
    },
  });

  if (!proposal) notFound();

  return <ProposalView proposal={proposal} />;
}