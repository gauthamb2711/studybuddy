"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { useToast } from "@/hooks/use-toast";
import { getAIResponse } from "@/app/actions";
import type { ExplainConceptOutput } from "@/ai/flows/explain-concepts-in-thanglish";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { SendHorizontal } from "lucide-react";
import { ChatMessage, type Message } from "@/components/chat-message";

const initialMessage: Message = {
  id: "init",
  role: "ai",
  content: {
    answer:
      "Vanakkam! I'm StudyMaster, your personal AI tutor. You can ask me anything from any subject, from science and math to coding and history. How can I help you learn today? 😊",
  },
};

export function ChatInterface() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await getAIResponse(input);
      if ("error" in response) {
        throw new Error(response.error);
      }
      const aiMessage: Message = {
        id: Date.now().toString() + "-ai",
        role: "ai",
        content: response as ExplainConceptOutput,
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred.";
      toast({
        variant: "destructive",
        title: "Error",
        description: errorMessage,
      });
      // remove the user message if AI fails
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative h-full flex flex-col">
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 sm:p-6 space-y-6">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}
          {isLoading && (
            <ChatMessage
              message={{
                id: "loading",
                role: "ai",
                content: { answer: "..." },
              }}
              isLoading={true}
            />
          )}
        </div>
      </ScrollArea>
      <div className="border-t bg-background/80 backdrop-blur-sm p-4">
        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 max-w-4xl mx-auto"
        >
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e as unknown as FormEvent<HTMLFormElement>);
              }
            }}
            placeholder="Ask anything..."
            className="flex-1 resize-none rounded-xl shadow-sm min-h-[40px]"
            rows={1}
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            className="rounded-full shrink-0"
            disabled={isLoading || !input.trim()}
          >
            <SendHorizontal className="h-5 w-5" />
            <span className="sr-only">Send</span>
          </Button>
        </form>
      </div>
    </div>
  );
}
