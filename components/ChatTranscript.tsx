"use client";

import type { ChatMessage } from "@/lib/types";

interface ChatTranscriptProps {
  messages: ChatMessage[];
}

export function ChatTranscript({ messages }: ChatTranscriptProps) {
  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto">
      {messages.map((message) => {
        const isAssistant = message.role === "assistant";
        const bubbleClasses = isAssistant
          ? "ml-0 border-cyan-500/40 bg-cyan-500/10 text-cyan-100"
          : "mr-0 self-end border-slate-800 bg-slate-900/80 text-slate-100";

        return (
          <div key={message.id} className="flex w-full flex-col gap-2">
            <div
              className={`rounded-2xl border p-4 text-sm leading-relaxed backdrop-blur-sm ${bubbleClasses}`}
            >
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {isAssistant ? "Agent" : "You"}
              </p>
              <p className="mt-2 whitespace-pre-wrap">{message.content}</p>
            </div>
            <span className="text-xs text-slate-500">
              {new Date(message.createdAt).toLocaleTimeString()}
            </span>
          </div>
        );
      })}
    </div>
  );
}
