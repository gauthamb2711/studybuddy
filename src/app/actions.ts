
"use server";

import {
  explainConcept,
  type ExplainConceptOutput,
} from "@/ai/flows/explain-concepts-in-thanglish";

export async function getAIResponse(
  question: string
): Promise<ExplainConceptOutput | { error: string }> {
  if (!question) {
    return { error: "Question cannot be empty." };
  }

  try {
    const response = await explainConcept({ question });
    return response;
  } catch (e) {
    console.error(e);
    return {
      error: "Failed to get a response from the AI. Please try again.",
    };
  }
}
