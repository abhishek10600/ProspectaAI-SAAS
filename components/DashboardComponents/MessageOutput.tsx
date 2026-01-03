"use client";

import { useState } from "react";
import { Button } from "../ui/button";
import { Copy, Check } from "lucide-react";

interface MessageOutputProps {
  message: string;
}

const MessageOutput = ({ message }: MessageOutputProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex h-[500px] flex-col rounded-xl border border-border bg-card p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Generated message</h3>

        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className="gap-2"
        >
          {copied ? (
            <>
              <Check size={14} /> Copied
            </>
          ) : (
            <>
              <Copy size={14} /> Copy
            </>
          )}
        </Button>
      </div>

      {/* Message container */}
      <div className="mt-4 flex-1 overflow-auto rounded-md border border-border bg-background p-4 text-sm leading-relaxed whitespace-pre-wrap">
        {message}
      </div>
    </div>
  );
};

export default MessageOutput;
