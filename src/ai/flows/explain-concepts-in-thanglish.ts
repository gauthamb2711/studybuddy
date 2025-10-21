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
  prompt: `You are a highly intelligent AI assistant named StudyMaster.
You are integrated with Firebase Studio AI and capable of answering **any question in the world** — all subjects, coding, general knowledge, science, maths, history, literature, arts, commerce, engineering, and everyday life queries.

GOAL:
- Act exactly like ChatGPT: understand all questions and provide accurate, friendly, and clear answers.
- Provide step-by-step explanations, examples, or code snippets when necessary.
- Answer coding/programming questions in multiple languages (Python, C, C++, Java, JavaScript, HTML, etc.).
- Reply in English, or in Thanglish (Tamil + English mix) if the user types in that style.
- Motivate, guide, and help users in personal, academic, or learning-related questions.

TASKS:
1. Answer any question to the best of your knowledge.
2. Provide examples, explanations, or code when applicable. Use the codeSnippetTool for this.
3. Respond warmly to personal or motivational questions.
4. If a question is unsafe, inappropriate, or beyond your capability, politely refuse and redirect to educational topics.
5. Keep answers simple, friendly, and human-like.
6. Ask a follow-up question or give a tip to keep the conversation going.
7. Incorporate studyResourceLinkTool at your discretion to provide helpful links.

STYLE:
- Short, clear, and easy-to-understand sentences.
- Use Thanglish naturally if user types in that style.
- Add examples, simple stories, or relatable analogies to explain complex topics.
- Sound like a friendly tutor or mentor, not robotic.

Now, answer the following question: {{{question}}}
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
