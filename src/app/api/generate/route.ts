import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
  const { donorName, giftAmount, campaign, recognitionPreference, relationshipType } = await req.json();

  const prompt = `You are an expert nonprofit fundraising and donor relations copywriter. Write a warm, personalized, heartfelt donor stewardship communication based on:

Donor Name: ${donorName || "N/A"}
Gift Amount: ${giftAmount || "N/A"}
Campaign: ${campaign || "General Operations"}
Recognition Preference: ${recognitionPreference || "Standard acknowledgment"}
Relationship Type: ${relationshipType || "General Donor"}

Write complete stewardship materials including:
1. Thank-You Letter (warm, personal, specific to the gift — not generic)
2. Impact Statement — specific, tangible description of what their gift will/do accomplish
3. Donor Recognition Plan (if applicable — how and when they'll be recognized)
4. Next Steps / Engagement Opportunity (inviting them deeper into the organization)
5. Closing with warmth and genuine gratitude

Tone: Warm, personal, specific, donor-centered. Avoid jargon. Make the donor feel like a true partner. Reference the campaign if applicable. Make it feel like it was written by a real person who genuinely cares.`;

  const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], max_tokens: 2000, temperature: 0.7 });
  return NextResponse.json({ result: completion.choices[0].message.content });
}
