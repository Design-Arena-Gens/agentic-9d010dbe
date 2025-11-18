"use client";

interface AgentStatusProps {
  followUp: string | null;
  latency: number | null;
  isProcessing: boolean;
}

export function AgentStatus({ followUp, latency, isProcessing }: AgentStatusProps) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Agent Status</p>
        <span className="text-xs text-cyan-300">
          {isProcessing ? "Processing" : "Standing by"}
        </span>
      </div>
      <p className="text-sm text-slate-300">
        {followUp ?? "No follow-up recommendations yet."}
      </p>
      {latency !== null && (
        <p className="text-xs text-slate-500">Response latency: {latency.toFixed(0)} ms</p>
      )}
    </div>
  );
}
