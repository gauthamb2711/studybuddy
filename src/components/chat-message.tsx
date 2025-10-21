"use client";

import type { ExplainConceptOutput } from "@/ai/flows/explain-concepts-in-thanglish";
import { cn } from "@/lib/utils";
import { Bot, User, Link as LinkIcon } from "lucide-react";
import { CodeBlock } from "@/components/code-block";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export type Message = {
  id: string;
  role: "user" | "ai";
  content: string | ExplainConceptOutput;
};

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

export function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const isAi = message.role === "ai";
  const { content } = message;

  const aiContent = isAi ? (content as ExplainConceptOutput) : null;
  const userContent = !isAi ? (content as string) : "";

  return (
    <div
      className={cn(
        "flex items-start gap-3 animate-in fade-in-0 slide-in-from-bottom-2",
        isAi ? "justify-start" : "justify-end"
      )}
    >
      {isAi && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback className="bg-primary/20 text-primary">
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          "max-w-xl w-full p-4 rounded-2xl shadow-md",
          isAi
            ? "bg-card rounded-tl-none"
            : "bg-primary/20 rounded-tr-none text-right"
        )}
      >
        <div className="prose prose-sm dark:prose-invert max-w-none text-left whitespace-pre-wrap">
          {isLoading && <div className="w-4 h-4 rounded-full bg-foreground/50 animate-pulse" />}
          {isAi && aiContent && <p>{aiContent.answer}</p>}
          {!isAi && <p>{userContent}</p>}

          {isAi && aiContent?.codeSnippet && (
            <CodeBlock code={aiContent.codeSnippet} />
          )}

          {isAi &&
            aiContent?.resourceLinks &&
            aiContent.resourceLinks.length > 0 && (
              <div className="mt-4">
                <h4 className="font-semibold text-sm mb-2">
                  Here are some helpful resources:
                </h4>
                <ul className="space-y-2">
                  {aiContent.resourceLinks.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-primary text-sm hover:underline"
                      >
                        <LinkIcon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{link}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      </div>

      {!isAi && (
        <Avatar className="h-8 w-8 shrink-0">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
