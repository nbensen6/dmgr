"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wand2 } from "lucide-react";
import type { BG3SpellRecommendations } from "@/types/bg3";

interface SpellRecommendationsProps {
  spells: BG3SpellRecommendations | null | undefined;
}

export function SpellRecommendations({ spells }: SpellRecommendationsProps) {
  if (!spells) return null;

  const spellLevels = [
    { key: "cantrips", label: "Cantrips", spells: spells.cantrips },
    { key: "level1", label: "1st Level", spells: spells.level1 },
    { key: "level2", label: "2nd Level", spells: spells.level2 },
    { key: "level3", label: "3rd Level", spells: spells.level3 },
    { key: "level4", label: "4th Level", spells: spells.level4 },
    { key: "level5", label: "5th Level", spells: spells.level5 },
    { key: "level6", label: "6th Level", spells: spells.level6 },
  ].filter((level) => level.spells && level.spells.length > 0);

  if (spellLevels.length === 0) return null;

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-blue-400" />
          Spell Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {spellLevels.map((level) => (
          <div key={level.key}>
            <h4 className="text-sm font-medium text-blue-400 mb-2">{level.label}</h4>
            <div className="flex flex-wrap gap-2">
              {level.spells?.map((spell) => (
                <span
                  key={spell}
                  className="px-3 py-1 text-sm bg-blue-900/20 border border-blue-900/30 rounded-full text-blue-300"
                >
                  {spell}
                </span>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
