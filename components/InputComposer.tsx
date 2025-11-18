"use client";

import { useState } from "react";

interface InputComposerProps {
  isLoading: boolean;
  onSend: (message: string) => void;
}

export function InputComposer({ isLoading, onSend }: InputComposerProps) {
  const [value, setValue] = useState("Tum mujhe ai agent banake de saktey ho?");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    onSend(trimmed);
    setValue("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 shadow-2xl shadow-black/40"
    >
      <label htmlFor="composer" className="text-xs uppercase tracking-[0.3em] text-slate-400">
        Prompt
      </label>
      <textarea
        id="composer"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Drop your goal, blockers, ya koi idea aur agent ko kaam pe lagao."
        className="min-h-[110px] resize-none rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-400/70 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? "Agent Thinking..." : "Deploy Agent"}
      </button>
    </form>
  );
}
