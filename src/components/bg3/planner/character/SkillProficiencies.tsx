"use client";

import { useBG3Skills } from "@/lib/hooks/use-bg3-planner";
import { usePlannerStore } from "@/lib/stores/planner-store";
import { Check } from "lucide-react";

export function SkillProficiencies() {
  const { skillProficiencies, toggleSkill } = usePlannerStore();
  const { data, isLoading } = useBG3Skills();

  if (isLoading) {
    return <div className="text-sm text-gray-500">Loading skills...</div>;
  }

  return (
    <div className="space-y-2">
      <div className="text-xs text-gray-500 mb-2">
        Select proficient skills
      </div>
      <div className="grid grid-cols-2 gap-1">
        {data?.skills.map((skill) => {
          const isSelected = skillProficiencies.includes(skill.id);
          return (
            <button
              key={skill.id}
              onClick={() => toggleSkill(skill.id)}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs text-left transition-colors ${
                isSelected
                  ? "bg-amber-900/30 text-amber-400 border border-amber-700"
                  : "bg-[#0a0a0f] text-gray-400 border border-gray-800 hover:border-gray-700"
              }`}
            >
              <div className={`w-3 h-3 rounded flex items-center justify-center ${
                isSelected ? "bg-amber-600" : "bg-gray-800"
              }`}>
                {isSelected && <Check className="w-2 h-2 text-white" />}
              </div>
              <span className="truncate">{skill.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
