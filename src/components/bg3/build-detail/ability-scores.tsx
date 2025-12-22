"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BG3AbilityScores } from "@/types/bg3";

interface AbilityScoresProps {
  scores: BG3AbilityScores | null | undefined;
  explanation?: string | null;
}

const ABILITY_CONFIG = {
  strength: { label: "STR", color: "bg-red-500" },
  dexterity: { label: "DEX", color: "bg-green-500" },
  constitution: { label: "CON", color: "bg-orange-500" },
  intelligence: { label: "INT", color: "bg-blue-500" },
  wisdom: { label: "WIS", color: "bg-cyan-500" },
  charisma: { label: "CHA", color: "bg-pink-500" },
};

function getModifier(score: number): string {
  const mod = Math.floor((score - 10) / 2);
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function AbilityScores({ scores, explanation }: AbilityScoresProps) {
  if (!scores) return null;

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader>
        <CardTitle className="text-xl">Ability Scores</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mb-4">
          {(Object.entries(scores) as [keyof BG3AbilityScores, number][]).map(
            ([ability, score]) => {
              const config = ABILITY_CONFIG[ability];
              return (
                <div
                  key={ability}
                  className="flex flex-col items-center p-3 bg-[#0a0a0f] rounded-lg border border-gray-800"
                >
                  <span className="text-xs text-gray-500 mb-1">{config.label}</span>
                  <span className="text-2xl font-bold text-white">{score}</span>
                  <span className="text-sm text-amber-400">{getModifier(score)}</span>
                  <div className="w-full mt-2 h-1 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${config.color}`}
                      style={{ width: `${Math.min(100, (score / 20) * 100)}%` }}
                    />
                  </div>
                </div>
              );
            }
          )}
        </div>

        {explanation && (
          <div className="pt-4 border-t border-gray-800">
            <h4 className="text-sm font-medium text-amber-500 mb-2">Why these stats?</h4>
            <p className="text-gray-400 text-sm whitespace-pre-wrap">{explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
