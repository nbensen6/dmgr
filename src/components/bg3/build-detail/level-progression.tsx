"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Star, Sparkles } from "lucide-react";
import type { BG3LevelProgression } from "@/types/bg3";

interface LevelProgressionProps {
  progression: BG3LevelProgression[] | null | undefined;
}

export function LevelProgression({ progression }: LevelProgressionProps) {
  // Expand all levels by default
  const [expandedLevels, setExpandedLevels] = useState<number[]>(
    () => progression?.map((p) => p.level) ?? []
  );

  if (!progression || progression.length === 0) return null;

  const toggleLevel = (level: number) => {
    setExpandedLevels((prev) =>
      prev.includes(level) ? prev.filter((l) => l !== level) : [...prev, level]
    );
  };

  const expandAll = () => {
    setExpandedLevels(progression.map((p) => p.level));
  };

  const collapseAll = () => {
    setExpandedLevels([]);
  };

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl">Level Progression</CardTitle>
        <div className="flex gap-2">
          <button
            onClick={expandAll}
            className="text-sm text-amber-500 hover:text-amber-400"
          >
            Expand All
          </button>
          <span className="text-gray-600">|</span>
          <button
            onClick={collapseAll}
            className="text-sm text-amber-500 hover:text-amber-400"
          >
            Collapse All
          </button>
        </div>
      </CardHeader>
      <CardContent className="space-y-2">
        {progression.map((level) => {
          const isExpanded = expandedLevels.includes(level.level);
          const hasASI = level.abilityScoreImprovement;

          return (
            <div
              key={level.level}
              className="border border-gray-800 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleLevel(level.level)}
                className="w-full flex items-center justify-between px-4 py-3 bg-[#0a0a0f] hover:bg-[#0f0f15] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 flex items-center justify-center bg-amber-900/30 text-amber-400 font-bold rounded-full">
                    {level.level}
                  </span>
                  <div className="text-left">
                    <span className="text-white font-medium">
                      {level.class}
                      {level.subclass && ` (${level.subclass})`}
                    </span>
                    {hasASI && (
                      <span className="ml-2 inline-flex items-center gap-1 text-xs text-violet-400">
                        <Star className="w-3 h-3" />
                        {level.abilityScoreImprovement?.type === "feat" ? "Feat" : "ASI"}
                      </span>
                    )}
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>

              {isExpanded && (
                <div className="px-4 py-3 border-t border-gray-800 space-y-3">
                  {/* Features */}
                  {level.features && level.features.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-amber-500 mb-1">Features</h4>
                      <ul className="space-y-1">
                        {level.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                            <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* ASI/Feat */}
                  {hasASI && (
                    <div>
                      <h4 className="text-sm font-medium text-violet-400 mb-1">
                        {level.abilityScoreImprovement?.type === "feat"
                          ? "Feat Choice"
                          : "Ability Score Improvement"}
                      </h4>
                      <ul className="space-y-1">
                        {level.abilityScoreImprovement?.choices.map((choice, i) => (
                          <li key={i} className="text-sm text-gray-300">
                            {choice}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Spells */}
                  {level.spellsLearned && level.spellsLearned.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium text-blue-400 mb-1">Spells Learned</h4>
                      <p className="text-sm text-gray-300">
                        {level.spellsLearned.join(", ")}
                      </p>
                    </div>
                  )}

                  {/* Notes */}
                  {level.notes && (
                    <div className="pt-2 border-t border-gray-800">
                      <p className="text-sm text-gray-400 italic">{level.notes}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
