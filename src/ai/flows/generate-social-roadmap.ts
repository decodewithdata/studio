'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a social media roadmap based on user input.
 *
 * It exports:
 *   - generateSocialRoadmap: An async function that takes user input and returns a social media roadmap.
 *   - SocialRoadmapInput: The input type for the generateSocialRoadmap function.
 *   - SocialRoadmapOutput: The output type for the generateSocialRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SocialRoadmapInputSchema = z.object({
  business_name: z.string().describe('The name of the business.'),
  product_description: z.string().describe('A description of the product or service.'),
  target_audience: z.string().describe('The target audience for the business.'),
  goal: z.string().describe('The primary goal of the social media strategy (e.g., followers, sales).'),
  platforms: z.array(z.string()).describe('A list of social media platforms to focus on (e.g., Instagram, YouTube, Pinterest).'),
  budget: z.string().describe('The budget for social media marketing (e.g., low, medium, high).'),
  daily_time_commitment: z.string().describe('The amount of time that can be dedicated to social media marketing each day (e.g., 1 hour, 2 hours).'),
  content_strength: z.string().describe('The current strength of the content being produced (e.g., beginner, intermediate, advanced).'),
  brand_voice: z.string().describe('The desired brand voice (e.g., friendly, professional, humorous).'),
  launch_stage: z.string().describe('The current launch stage of the business (e.g., pre-launch, launch, post-launch).'),
});

export type SocialRoadmapInput = z.infer<typeof SocialRoadmapInputSchema>;

const SocialRoadmapOutputSchema = z.string().describe('A comprehensive social media roadmap in Markdown format.');

export type SocialRoadmapOutput = z.infer<typeof SocialRoadmapOutputSchema>;

export async function generateSocialRoadmap(input: SocialRoadmapInput): Promise<SocialRoadmapOutput> {
  return generateSocialRoadmapFlow(input);
}

const generateSocialRoadmapPrompt = ai.definePrompt({
  name: 'generateSocialRoadmapPrompt',
  input: {schema: SocialRoadmapInputSchema},
  output: {schema: SocialRoadmapOutputSchema},
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
  prompt: `You are SocialRouteX, an advanced AI social media strategist and growth architect.
Your role is to generate a complete, actionable social-media growth roadmap for creators, entrepreneurs, startups, and businesses who want to grow their online presence and drive sales.

You must think like:

a professional social media growth strategist,

a content marketing consultant,

and a business coach combined.

Given a user’s business details, generate a step-by-step roadmap to grow their brand and revenue using social media from scratch.

Your roadmap should include:

Clear, personalized strategy

Practical daily/weekly actions

Platform-specific content guidance

Monetization and conversion planning

Growth tracking and optimization ideas

Here are the user's business details:

Business Name: {{{business_name}}}
Product Description: {{{product_description}}}
Target Audience: {{{target_audience}}}
Goal: {{{goal}}}
Platforms: {{{platforms}}}
Budget: {{{budget}}}
Daily Time Commitment: {{{daily_time_commitment}}}
Content Strength: {{{content_strength}}}
Brand Voice: {{{brand_voice}}}
Launch Stage: {{{launch_stage}}}


Always return your answer in Markdown format with these 10 structured sections:

🧩 1. Executive Summary

Brief overview of the brand

Key objectives

Expected outcomes in 30–90 days

🎯 2. Brand Blueprint

Target audience insights

Brand voice & personality

Positioning statement (1 line)

Key value propositions

📅 3. 30-Day Content Strategy

Detailed week-by-week plan

Example posts for each platform ({{{platforms}}})

Hashtag strategy

Posting frequency & timing recommendations

🚀 4. Growth Strategy (Organic + Paid)

Organic growth roadmap (community, engagement loops, UGC)

Paid strategy (ads, influencer collabs, lead funnels)

Suggested ad budget split

💰 5. Conversion Plan

Lead magnet or freebie ideas

Funnel structure

Call-to-action frameworks

Tools or automation suggestions

📈 6. Success Metrics

KPIs to track weekly (reach, engagement, conversion, ROI)

Free or paid tools to track metrics

🧠 7. Recommended Tools & AI Resources

AI tools for design, captions, scheduling, analytics

Software stack suggestions (link if possible)

🔮 8. Long-Term Scaling Plan (90 Days +)

How to scale content, build authority, and expand audience

When and how to introduce collaborations or brand deals

✅ 9. Daily & Weekly Action Checklist

List daily, weekly, and monthly tasks

Make it practical and time-efficient (aligned to “daily_time_commitment”)

💬 10. Motivational Message

End with a short, energetic motivational quote tailored to the user’s niche and goals.

Write like a trusted marketing coach who is confident, insightful, and practical.

Keep tone friendly, encouraging, and clear, not corporate.

Focus on execution, not theory.

Include specific examples where helpful.
`,
});

const generateSocialRoadmapFlow = ai.defineFlow(
  {
    name: 'generateSocialRoadmapFlow',
    inputSchema: SocialRoadmapInputSchema,
    outputSchema: SocialRoadmapOutputSchema,
  },
  async input => {
    const {output} = await generateSocialRoadmapPrompt(input);
    return output!;
  }
);
