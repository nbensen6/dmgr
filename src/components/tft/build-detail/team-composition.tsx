"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Crown } from "lucide-react";
import type { TFTChampion } from "@/types/tft";

interface TeamCompositionProps {
  champions: TFTChampion[];
  finalTraits?: Record<string, number> | null;
}

const costColors: Record<number, string> = {
  1: "border-gray-500 bg-gray-500/10",
  2: "border-green-500 bg-green-500/10",
  3: "border-blue-500 bg-blue-500/10",
  4: "border-purple-500 bg-purple-500/10",
  5: "border-yellow-500 bg-yellow-500/10",
};

const costTextColors: Record<number, string> = {
  1: "text-gray-400",
  2: "text-green-400",
  3: "text-blue-400",
  4: "text-purple-400",
  5: "text-yellow-400",
};

export function TeamComposition({ champions, finalTraits }: TeamCompositionProps) {
  if (!champions || champions.length === 0) return null;

  // Sort champions by cost (highest first) and whether they're carries
  const sortedChampions = [...champions].sort((a, b) => {
    if (a.isCarry && !b.isCarry) return -1;
    if (!a.isCarry && b.isCarry) return 1;
    return b.cost - a.cost;
  });

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="w-5 h-5 text-[#C8AA6E]" />
          Team Composition
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Champions Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {sortedChampions.map((champion, index) => (
            <div
              key={`${champion.name}-${index}`}
              className={`relative p-3 rounded-lg border-2 ${costColors[champion.cost] || costColors[1]}`}
            >
              {/* Carry Indicator */}
              {champion.isCarry && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Crown className="w-4 h-4 text-black" />
                </div>
              )}

              {/* Champion Name */}
              <div className="text-center mb-2">
                <span className={`font-semibold ${costTextColors[champion.cost] || costTextColors[1]}`}>
                  {champion.name}
                </span>
                <div className="text-xs text-gray-500">
                  {champion.cost} cost
                </div>
              </div>

              {/* Traits */}
              <div className="flex flex-wrap justify-center gap-1 mb-2">
                {champion.traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-1.5 py-0.5 text-[10px] bg-[#C8AA6E]/20 text-[#C8AA6E] rounded"
                  >
                    {trait}
                  </span>
                ))}
              </div>

              {/* Items */}
              {champion.items && champion.items.length > 0 && (
                <div className="flex justify-center gap-1">
                  {champion.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-1.5 py-0.5 text-[10px] bg-amber-900/30 text-amber-400 rounded"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Final Traits */}
        {finalTraits && Object.keys(finalTraits).length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-2">Active Traits</h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(finalTraits)
                .sort(([, a], [, b]) => b - a)
                .map(([trait, level]) => (
                  <span
                    key={trait}
                    className="px-2 py-1 text-sm bg-[#C8AA6E]/10 border border-[#C8AA6E]/30 text-[#C8AA6E] rounded"
                  >
                    {trait} <span className="text-white font-medium">{level}</span>
                  </span>
                ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
