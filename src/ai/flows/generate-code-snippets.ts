'use server';

/**
 * @fileOverview Generates code snippets with syntax highlighting and explanations for coding students.
 *
 * - generateCodeSnippet - A function that generates the code snippet.
 * - GenerateCodeSnippetInput - The input type for the generateCodeSnippet function.
 * - GenerateCodeSnippetOutput - The return type for the generateCodeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCodeSnippetInputSchema = z.object({
  programmingLanguage: z
    .string()
    .describe('The programming language for which to generate the code snippet.'),
  codeTask: z.string().describe('The task or problem the code snippet should solve.'),
});
export type GenerateCodeSnippetInput = z.infer<typeof GenerateCodeSnippetInputSchema>;

const GenerateCodeSnippetOutputSchema = z.object({
  codeSnippet: z.string().describe('The generated code snippet with syntax highlighting.'),
  explanation: z.string().describe('A clear explanation of the code snippet.'),
});
export type GenerateCodeSnippetOutput = z.infer<typeof GenerateCodeSnippetOutputSchema>;

export async function generateCodeSnippet(input: GenerateCodeSnippetInput): Promise<GenerateCodeSnippetOutput> {
  return generateCodeSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCodeSnippetPrompt',
  input: {schema: GenerateCodeSnippetInputSchema},
  output: {schema: GenerateCodeSnippetOutputSchema},
  prompt: `You are an expert coding tutor. Generate a code snippet for the following task in the specified programming language. Include syntax highlighting in your response, and provide a clear explanation of the code.

Programming Language: {{{programmingLanguage}}}
Task: {{{codeTask}}}

Your response should contain a 'codeSnippet' and an 'explanation' field. Make sure the code is syntactically valid and the explanation is easy to understand. Also make sure to wrap the code snippet with markdown code formatting.
`,
});

const generateCodeSnippetFlow = ai.defineFlow(
  {
    name: 'generateCodeSnippetFlow',
    inputSchema: GenerateCodeSnippetInputSchema,
    outputSchema: GenerateCodeSnippetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
