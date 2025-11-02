'use server';

/**
 * @fileOverview Defines a Genkit flow for generating a social media roadmap based on user input.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// -----------------------------
// 🧩 Input / Output Schemas
// -----------------------------

const SocialRoadmapInputSchema = z.object({
  business_name: z.string().describe('The name of the business.'),
  product_description: z.string().describe('A description of the product or service.'),
  target_audience: z.string().describe('The target audience for the business.'),
  goal: z.string().describe('The primary goal of the social media strategy (e.g., followers, sales).'),
  platforms: z.array(z.string()).describe('Social media platforms to focus on (e.g., Instagram, YouTube, Pinterest).'),
  budget: z.string().describe('The budget for social media marketing (e.g., low, medium, high).'),
  daily_time_commitment: z.string().describe('Daily time available for social media marketing (e.g., 1 hour, 2 hours).'),
  content_strength: z.string().describe('Current content strength (e.g., beginner, intermediate, advanced).'),
  brand_voice: z.string().describe('Desired brand voice (e.g., friendly, professional, humorous).'),
  launch_stage: z.string().describe('Current launch stage (e.g., pre-launch, launch, post-launch).'),
});

export type SocialRoadmapInput = z.infer<typeof SocialRoadmapInputSchema>;

const SocialRoadmapOutputSchema = z.string().describe(
  'A comprehensive social media roadmap in Markdown format.'
);

export type SocialRoadmapOutput = z.infer<typeof SocialRoadmapOutputSchema>;

// -----------------------------
// 🧠 Prompt Definition
// -----------------------------

const generateSocialRoadmapPrompt = ai.definePrompt({
  name: 'generateSocialRoadmapPrompt',
  input: { schema: SocialRoadmapInputSchema },
  output: { schema: SocialRoadmapOutputSchema },
  config: {
    safetySettings: [
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
    ],
  },
  prompt: `
You are **SocialRouteX**, an advanced AI social media strategist and growth architect.
Your job: generate a complete, actionable **social-media growth roadmap** for creators, startups, or businesses aiming to grow their online presence and drive sales.

Think like:
- a professional growth strategist
- a content marketing consultant
- and a business coach combined.

Given the user’s details, create a roadmap including strategy, actions, platform-specific plans, monetization paths, and optimization steps.

---

### Business Details
**Business Name:** {{{business_name}}}  
**Product Description:** {{{product_description}}}  
**Target Audience:** {{{target_audience}}}  
**Goal:** {{{goal}}}  
**Platforms:** {{{platforms}}}  
**Budget:** {{{budget}}}  
**Daily Time Commitment:** {{{daily_time_commitment}}}  
**Content Strength:** {{{content_strength}}}  
**Brand Voice:** {{{brand_voice}}}  
**Launch Stage:** {{{launch_stage}}}

---

Return the roadmap in **Markdown** with 10 structured sections:

1. 🧩 Executive Summary  
2. 🎯 Brand Blueprint  
3. 📅 30-Day Content Strategy  
4. 🚀 Growth Strategy (Organic + Paid)  
5. 💰 Conversion Plan  
6. 📈 Success Metrics  
7. 🧠 Recommended Tools & AI Resources  
8. 🔮 Long-Term Scaling Plan (90 Days +)  
9. ✅ Daily & Weekly Action Checklist  
10. 💬 Motivational Message  

Keep tone friendly, practical, and motivational.
Focus on **execution**, not theory.
Include **specific examples** where possible.
`,
});

// -----------------------------
// ⚙️ Flow Definition
// -----------------------------

const generateSocialRoadmapFlow = ai.defineFlow(
  {
    name: 'generateSocialRoadmapFlow',
    inputSchema: SocialRoadmapInputSchema,
    outputSchema: SocialRoadmapOutputSchema,
  },
  async (input) => {
    const { output } = await generateSocialRoadmapPrompt(input);
    return output!;
  }
);

// -----------------------------
// 🚀 Exported Function
// -----------------------------

export async function generateSocialRoadmap(
  input: SocialRoadmapInput
): Promise<SocialRoadmapOutput> {
  return await generateSocialRoadmapFlow(input);
}
