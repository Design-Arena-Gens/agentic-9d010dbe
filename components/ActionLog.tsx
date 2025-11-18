"use client";

import type { ToolCall } from "@/lib/types";

interface ActionLogProps {
  actions: ToolCall[];
}

export function ActionLog({ actions }: ActionLogProps) {
  if (actions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-400">
        Agent ne abhi koi tool fire nahi kiya — prompt ko aur specific banao.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {actions.map((action) => (
        <div
          key={action.id}
          className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-xl shadow-slate-950/40"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">
              {action.name.replace(/_/g, " ")}
            </p>
            <span className="text-xs text-slate-500">{new Date().toLocaleTimeString()}</span>
          </div>
          <p className="mt-2 text-sm text-slate-400">{action.reasoning}</p>
          <div className="mt-3 rounded-xl bg-slate-950/70 p-3 text-sm text-slate-100">
            <p className="font-mono text-xs uppercase text-slate-500">input</p>
            <p>{action.input || "—"}</p>
            <p className="mt-3 font-mono text-xs uppercase text-slate-500">output</p>
            <pre className="mt-1 whitespace-pre-wrap font-sans text-slate-100">{action.output}</pre>
          </div>
        </div>
      ))}
    </div>
  );
}
