const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY!;

interface ProposalInput {
  clientName: string;
  industry: string;
  projectType: string;
  budget: string;
  timeline: string;
  deliverables: string;
}

export async function generateProposal(input: ProposalInput): Promise<string> {
  const prompt = `You are an expert business proposal writer. Write a professional, compelling client proposal based on the following details:

Client Name: ${input.clientName}
Industry: ${input.industry}
Project Type: ${input.projectType}
Budget: ${input.budget}
Timeline: ${input.timeline}
Deliverables: ${input.deliverables}

Write a complete proposal with these sections:
1. Executive Summary
2. Understanding of Requirements
3. Proposed Solution
4. Deliverables & Scope
5. Timeline & Milestones
6. Investment (Budget Breakdown)
7. Why Choose Us
8. Next Steps

Be professional, specific, and persuasive. Format it cleanly.`;

  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "mistralai/mistral-7b-instruct",
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "Failed to generate proposal.";
}
