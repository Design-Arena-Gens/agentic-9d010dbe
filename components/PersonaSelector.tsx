"use client";

import { personas } from "@/lib/personas";
import type { PersonaId } from "@/lib/types";

interface PersonaSelectorProps {
  value: PersonaId;
  onChange: (value: PersonaId) => void;
}

export function PersonaSelector({ value, onChange }: PersonaSelectorProps) {
  return (
    <div className="w-full rounded-2xl border border-slate-800 bg-slate-900/60 p-4 shadow-lg shadow-slate-950/40">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Agent Persona</p>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {personas.map((persona) => {
          const isActive = persona.id === value;
          return (
            <button
              key={persona.id}
              type="button"
              onClick={() => onChange(persona.id)}
              className={`rounded-xl border px-4 py-3 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/80 ${
                isActive
                  ? "border-cyan-400 bg-cyan-400/10"
                  : "border-slate-800 hover:border-slate-700/80"
              }`}
            >
              <p className="font-semibold text-slate-100">{persona.label}</p>
              <p className="text-sm text-slate-400">{persona.tagline}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
