import { generateText, Output } from "ai";
import { z } from "zod";

const analysisSchema = z.object({
  verdict: z.enum(["likely_real", "likely_fake", "uncertain", "satire", "misleading"]),
  confidenceScore: z.number().min(0).max(100),
  summary: z.string(),
  factors: z.array(
    z.object({
      label: z.string(),
      score: z.number().min(0).max(100),
      detail: z.string(),
    })
  ),
  redFlags: z.array(z.string()),
  recommendations: z.array(z.string()),
});

export async function POST(req: Request) {
  const { text } = await req.json();

  if (!text || typeof text !== "string" || text.trim().length < 20) {
    return Response.json(
      { error: "Please provide at least 20 characters of text to analyze." },
      { status: 400 }
    );
  }

  const result = await generateText({
    model: "openai/gpt-4o-mini",
    output: Output.object({ schema: analysisSchema }),
    system: `You are an expert fact-checker and media literacy analyst. Analyze the given news text for indicators of fake or misleading news. 

Evaluate across these dimensions:
- Source credibility indicators (writing quality, professional tone)
- Emotional manipulation (sensationalism, fear-mongering, outrage bait)
- Factual consistency (logical coherence, verifiable claims)
- Language analysis (clickbait patterns, ALL CAPS, excessive punctuation)
- Bias indicators (one-sided reporting, missing context)

Provide a verdict, confidence score (0-100), a brief summary, individual factor scores, red flags found, and actionable recommendations. Be balanced and fair in your analysis.`,
    prompt: `Analyze this news text for credibility:\n\n${text.slice(0, 5000)}`,
  });

  return Response.json(result.object);
}
