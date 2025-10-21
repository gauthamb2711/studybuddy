'use server';

/**
 * @fileOverview A flow to recommend relevant external study resources based on the user's question.
 *
 * - recommendStudyResources - A function that recommends study resources.
 * - RecommendStudyResourcesInput - The input type for the recommendStudyResources function.
 * - RecommendStudyResourcesOutput - The return type for the recommendStudyResources function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendStudyResourcesInputSchema = z.object({
  question: z
    .string()
    .describe('The question asked by the user.'),
  subject: z
    .string()
    .optional()
    .describe('The subject of the question, if known.'),
});
export type RecommendStudyResourcesInput = z.infer<typeof RecommendStudyResourcesInputSchema>;

const RecommendStudyResourcesOutputSchema = z.object({
  resources: z.array(
    z.object({
      name: z.string().describe('The name of the resource (e.g., Khan Academy).'),
      url: z.string().url().describe('The URL of the resource.'),
      reason: z.string().describe('The reason why this resource is recommended.'),
    })
  ).describe('A list of recommended study resources.'),
});
export type RecommendStudyResourcesOutput = z.infer<typeof RecommendStudyResourcesOutputSchema>;

export async function recommendStudyResources(
  input: RecommendStudyResourcesInput
): Promise<RecommendStudyResourcesOutput> {
  return recommendStudyResourcesFlow(input);
}

const recommendStudyResourcesPrompt = ai.definePrompt({
  name: 'recommendStudyResourcesPrompt',
  input: {schema: RecommendStudyResourcesInputSchema},
  output: {schema: RecommendStudyResourcesOutputSchema},
  prompt: `You are StudyGuru, a helpful AI tutor. A student has asked a question and may need additional resources to understand the answer.

  Question: {{{question}}}
  Subject: {{subject}}

  Based on the question, recommend relevant external study resources like Khan Academy, W3 Schools, or official documentation.
  Explain why each resource is helpful for understanding the topic.
  Format your response as a JSON array of resources with 'name', 'url', and 'reason' fields.
`,
});

const recommendStudyResourcesFlow = ai.defineFlow(
  {
    name: 'recommendStudyResourcesFlow',
    inputSchema: RecommendStudyResourcesInputSchema,
    outputSchema: RecommendStudyResourcesOutputSchema,
  },
  async input => {
    const {output} = await recommendStudyResourcesPrompt(input);
    return output!;
  }
);
