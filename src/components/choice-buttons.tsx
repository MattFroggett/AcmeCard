"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function ChoiceButtons({
  options,
  multi,
  disabled,
  onAnswer,
}: {
  options: string[];
  multi: boolean;
  disabled?: boolean;
  onAnswer: (answer: string) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);

  return (
    <div className="pl-10 animate-rise">
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button
              key={o}
              type="button"
              disabled={disabled}
              onClick={() => {
                if (!multi) return onAnswer(o);
                setSelected((s) => (on ? s.filter((x) => x !== o) : [...s, o]));
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[15px] font-medium transition active:scale-[0.97] disabled:opacity-50 ${
                on ? "bg-navy text-white" : "bg-white text-navy ring-1 ring-inset ring-cyan/60 hover:bg-cyan-50"
              }`}
            >
              {multi && on && <Check className="h-4 w-4" />}
              {o}
            </button>
          );
        })}
      </div>
      {multi && (
        <button
          type="button"
          disabled={disabled || selected.length === 0}
          onClick={() => onAnswer(selected.join(", "))}
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-cyan px-5 py-2.5 text-[15px] font-semibold text-navy-950 disabled:opacity-40"
        >
          Continue <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
