"use client";

import { useMemo, useState } from "react";
import { PersonaSelector } from "@/components/PersonaSelector";
import { ChatTranscript } from "@/components/ChatTranscript";
import { InputComposer } from "@/components/InputComposer";
import { ActionLog } from "@/components/ActionLog";
import { AgentStatus } from "@/components/AgentStatus";
import { personas } from "@/lib/personas";
import type { ChatMessage, PersonaId, ToolCall } from "@/lib/types";

const createMessage = (role: ChatMessage["role"], content: string): ChatMessage => ({
  id: crypto.randomUUID(),
  role,
  content,
  createdAt: new Date().toISOString(),
});

export default function HomePage() {
  const [personaId, setPersonaId] = useState<PersonaId>(personas[0].id);
  const [messages, setMessages] = useState<ChatMessage[]>([
    createMessage(
      "assistant",
      "Main tumhara on-demand AI operator hoon. Apna goal batao, main turant breakdown karke action de dunga."
    ),
  ]);
  const [actions, setActions] = useState<ToolCall[]>([]);
  const [followUp, setFollowUp] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [latency, setLatency] = useState<number | null>(null);

  const selectedPersona = useMemo(() => personas.find((persona) => persona.id === personaId) ?? personas[0], [personaId]);

  const handleSend = async (content: string) => {
    const outgoing = createMessage("user", content);
    setMessages((current) => [...current, outgoing]);
    setIsLoading(true);
    const start = performance.now();

    try {
      const payload = {
        personaId,
        messages: [...messages, outgoing].map(({ role, content: body }) => ({ role, content: body })),
      };

      const response = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const elapsed = performance.now() - start;
      setLatency(elapsed);

      if (!response.ok) {
        throw new Error("Agent failed");
      }

      const data = (await response.json()) as { message: string; actions: ToolCall[]; followUp: string | null };
      const assistantMessage = createMessage("assistant", data.message);
      setMessages((current) => [...current, assistantMessage]);
      setActions(data.actions);
      setFollowUp(data.followUp);
    } catch (error) {
      const assistantMessage = createMessage(
        "assistant",
        error instanceof Error
          ? `Agent crashed while processing: ${error.message}`
          : "Agent crashed while processing your request."
      );
      setMessages((current) => [...current, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-10 px-4 pb-16 pt-12">
      <section className="flex flex-col gap-2 text-center md:text-left">
        <span className="text-xs uppercase tracking-[0.5em] text-cyan-300">Agent Ops Platform</span>
        <h1 className="text-4xl font-semibold text-slate-50 md:text-5xl">
          Deploy your autonomous operator in seconds
        </h1>
        <p className="max-w-2xl text-base text-slate-400">
          Shape objectives in Hindi ya English, aur dekho kaise agent execution plan, tool calls, aur follow-up tasks
          auto-generate karta hai. Built for founders, PMs, and hustlers shipping at speed.
        </p>
      </section>

      <PersonaSelector value={personaId} onChange={setPersonaId} />

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-6 rounded-3xl border border-slate-800 bg-slate-950/70 p-6 shadow-[0_50px_120px_-40px_rgba(8,47,73,0.8)]">
          <h2 className="text-sm uppercase tracking-[0.5em] text-slate-400">Dialogue</h2>
          <div className="h-[420px] overflow-hidden">
            <ChatTranscript messages={messages} />
          </div>
          <InputComposer isLoading={isLoading} onSend={handleSend} />
        </div>

        <div className="flex flex-col gap-4">
          <AgentStatus followUp={followUp} latency={latency} isProcessing={isLoading} />
          <div className="rounded-3xl border border-slate-800 bg-slate-950/60 p-6">
            <h2 className="text-sm uppercase tracking-[0.5em] text-slate-400">Action Timeline</h2>
            <p className="mt-2 text-xs text-slate-500">
              {selectedPersona.systemPrompt}
            </p>
            <div className="mt-4 max-h-[360px] overflow-y-auto pr-1">
              <ActionLog actions={actions} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
