"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePlannerStore } from "@/lib/stores/planner-store";
import { LevelEditor } from "./LevelEditor";
import { useBG3Classes } from "@/lib/hooks/use-bg3-planner";

export function LevelProgressionBar() {
  const { levelProgression } = usePlannerStore();
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const { data: classesData } = useBG3Classes();

  const getClassName = (classId: string) => {
    return classesData?.classes.find((c) => c.id === classId)?.name || "";
  };

  const getClassColor = (classId: string) => {
    const colors: { [key: string]: string } = {
      barbarian: "bg-red-600",
      bard: "bg-pink-500",
      cleric: "bg-yellow-500",
      druid: "bg-green-600",
      fighter: "bg-orange-600",
      monk: "bg-cyan-500",
      paladin: "bg-amber-400",
      ranger: "bg-emerald-500",
      rogue: "bg-gray-500",
      sorcerer: "bg-purple-500",
      warlock: "bg-violet-600",
      wizard: "bg-blue-500",
    };
    const className = getClassName(classId).toLowerCase();
    return colors[className] || "bg-gray-600";
  };

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Level Progression</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {levelProgression.map((level) => {
            const hasClass = !!level.classId;
            const isSelected = selectedLevel === level.level;
            const bgColor = hasClass ? getClassColor(level.classId) : "bg-gray-800";

            return (
              <button
                key={level.level}
                onClick={() => setSelectedLevel(isSelected ? null : level.level)}
                className={`flex-shrink-0 w-12 h-12 rounded-lg flex flex-col items-center justify-center transition-all ${bgColor} ${
                  isSelected
                    ? "ring-2 ring-amber-400 ring-offset-2 ring-offset-[#1a1a24]"
                    : "hover:ring-1 hover:ring-gray-600"
                }`}
              >
                <span className="text-xs font-bold text-white">{level.level}</span>
                {hasClass && (
                  <span className="text-[8px] text-white/80 truncate max-w-[40px]">
                    {getClassName(level.classId).slice(0, 4)}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {selectedLevel !== null && (
          <div className="mt-4 pt-4 border-t border-gray-800">
            <LevelEditor
              level={selectedLevel}
              onClose={() => setSelectedLevel(null)}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
