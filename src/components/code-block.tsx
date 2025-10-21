"use client";

import { useState } from "react";
import { Check, Clipboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
}

// Simple regex to extract code from markdown-like block
const extractCode = (code: string): string => {
  const match = code.match(/```(?:\w+)?\n([\s\S]+)```/);
  return match ? match[1].trim() : code.trim();
};

export function CodeBlock({ code }: CodeBlockProps) {
  const { toast } = useToast();
  const [hasCopied, setHasCopied] = useState(false);
  const codeToDisplay = extractCode(code);

  const onCopy = () => {
    navigator.clipboard.writeText(codeToDisplay).then(() => {
      setHasCopied(true);
      toast({
        title: "Copied!",
        description: "Code has been copied to your clipboard.",
      });
      setTimeout(() => setHasCopied(false), 2000);
    });
  };

  return (
    <div className="relative my-4 rounded-lg bg-secondary font-code text-secondary-foreground shadow-inner">
      <div className="absolute top-2 right-2">
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onCopy}
        >
          {hasCopied ? (
            <Check className="h-4 w-4 text-green-500" />
          ) : (
            <Clipboard className="h-4 w-4" />
          )}
          <span className="sr-only">Copy code</span>
        </Button>
      </div>
      <pre className="overflow-x-auto p-4 pt-12 text-sm">
        <code>{codeToDisplay}</code>
      </pre>
    </div>
  );
}
