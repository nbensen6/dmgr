"use client";

import type { ActiveAct } from "@/lib/stores/planner-store";

interface ActTabsProps {
  activeAct: ActiveAct;
  onActChange: (act: ActiveAct) => void;
}

const ACTS: { id: ActiveAct; label: string }[] = [
  { id: "act1", label: "Act 1" },
  { id: "act2", label: "Act 2" },
  { id: "act3", label: "Act 3" },
];

export function ActTabs({ activeAct, onActChange }: ActTabsProps) {
  return (
    <div className="flex rounded-lg overflow-hidden border border-gray-700">
      {ACTS.map((act) => (
        <button
          key={act.id}
          onClick={() => onActChange(act.id)}
          className={`px-3 py-1 text-xs font-medium transition-colors ${
            activeAct === act.id
              ? "bg-amber-600 text-white"
              : "bg-[#0a0a0f] text-gray-400 hover:text-white hover:bg-gray-800"
          }`}
        >
          {act.label}
        </button>
      ))}
    </div>
  );
}
