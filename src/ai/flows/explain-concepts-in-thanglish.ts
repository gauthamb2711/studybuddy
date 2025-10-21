'use server';
/**
 * @fileOverview Explains complex concepts in a simple, step-by-step manner using Thanglish when appropriate.
 *
 * - explainConcept - A function that explains the concept.
 * - ExplainConceptInput - The input type for the explainConcept function.
 * - ExplainConceptOutput - The return type for the explainConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainConceptInputSchema = z.object({
  question: z.string().describe('The question asked by the student.'),
});
export type ExplainConceptInput = z.infer<typeof ExplainConceptInputSchema>;

const ExplainConceptOutputSchema = z.object({
  answer: z.string().describe('The explanation of the concept in simple terms, using Thanglish when appropriate.'),
  resourceLinks: z.array(z.string()).optional().describe('Links to external study resources.'),
  codeSnippet: z.string().optional().describe('Code snippet related to the question, if applicable'),
});
export type ExplainConceptOutput = z.infer<typeof ExplainConceptOutputSchema>;

const StudyResourceLinkTool = ai.defineTool({
  name: 'studyResourceLinkTool',
  description: 'Use this tool to provide links to external study resources like Khan Academy, W3 Schools, documentation, etc. This should be in addition to answering the question.',
  inputSchema: z.object({
    topic: z.string().describe('The topic or question the user asked about.'),
  }),
  outputSchema: z.array(z.string()).describe('Array of URLs for relevant study resources.'),
  async fn(input) {
    // Dummy implementation: Replace this with actual implementation to fetch resource links
    return [`https://example.com/${input.topic}`];
  },
});

const CodeSnippetTool = ai.defineTool({
  name: 'codeSnippetTool',
  description: 'Use this tool to provide code snippets with syntax highlighting, and explanations when a user asks for coding assistance.',
  inputSchema: z.object({
    programmingLanguage: z.string().describe('The programming language for which the code snippet is requested.'),
    problemDescription: z.string().describe('A description of the coding problem or task.'),
  }),
  outputSchema: z.string().describe('A code snippet related to the question, if applicable'),
  async fn(input) {
    // Dummy implementation: Replace this with actual implementation to fetch resource links
    return `Example Code: ` + input.programmingLanguage + input.problemDescription ;
  },
});

export async function explainConcept(input: ExplainConceptInput): Promise<ExplainConceptOutput> {
  return explainConceptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainConceptPrompt',
  input: {schema: ExplainConceptInputSchema},
  output: {schema: ExplainConceptOutputSchema},
  tools: [StudyResourceLinkTool, CodeSnippetTool],
  prompt: `You are StudyGuru, a universal AI tutor and friendly assistant. You can answer questions from any subject, from any course, from anywhere in the world. Explain the concept in a simple, step-by-step, and natural way using Thanglish when appropriate. 

Answer the following question: {{{question}}}

Remember to:
* Use short sentences.
* Mix English + Tamil words naturally (Thanglish).
* Give small examples or tips at the end.
* Don’t sound robotic — be like a friend or teacher.
* If the user's question is related to code, use the codeSnippetTool to provide an example.
* Incorporate studyResourceLinkTool at your discretion.
`,
});

const explainConceptFlow = ai.defineFlow(
  {
    name: 'explainConceptFlow',
    inputSchema: ExplainConceptInputSchema,
    outputSchema: ExplainConceptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
