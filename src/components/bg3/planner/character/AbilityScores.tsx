"use client";

import { ChevronUp, ChevronDown, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  usePlannerStore,
  getPointBuyRemaining,
  canIncreaseAbility,
  type AbilityScores as AbilityScoresType,
} from "@/lib/stores/planner-store";

const ABILITIES: { key: keyof AbilityScoresType; label: string; abbr: string }[] = [
  { key: "str", label: "Strength", abbr: "STR" },
  { key: "dex", label: "Dexterity", abbr: "DEX" },
  { key: "con", label: "Constitution", abbr: "CON" },
  { key: "int", label: "Intelligence", abbr: "INT" },
  { key: "wis", label: "Wisdom", abbr: "WIS" },
  { key: "cha", label: "Charisma", abbr: "CHA" },
];

function getModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

function formatModifier(mod: number): string {
  return mod >= 0 ? `+${mod}` : `${mod}`;
}

export function AbilityScores() {
  const { abilityScores, setAbilityScore, resetAbilityScores } = usePlannerStore();
  const pointsRemaining = getPointBuyRemaining(abilityScores);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="text-gray-400">Points: </span>
          <span className={pointsRemaining < 0 ? "text-red-400" : pointsRemaining === 0 ? "text-green-400" : "text-amber-400"}>
            {pointsRemaining}
          </span>
          <span className="text-gray-500"> / 27</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetAbilityScores}
          className="h-6 px-2 text-xs text-gray-500 hover:text-white"
        >
          <RotateCcw className="w-3 h-3 mr-1" />
          Reset
        </Button>
      </div>

      <div className="space-y-2">
        {ABILITIES.map(({ key, label, abbr }) => {
          const score = abilityScores[key];
          const modifier = getModifier(score);
          const canIncrease = canIncreaseAbility(abilityScores, key);
          const canDecrease = score > 8;

          return (
            <div key={key} className="flex items-center gap-2">
              <div className="w-12 text-xs font-medium text-gray-500">{abbr}</div>
              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  disabled={!canDecrease}
                  onClick={() => setAbilityScore(key, score - 1)}
                >
                  <ChevronDown className="w-4 h-4" />
                </Button>
                <div className="w-8 text-center font-bold text-white">{score}</div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  disabled={!canIncrease}
                  onClick={() => setAbilityScore(key, score + 1)}
                >
                  <ChevronUp className="w-4 h-4" />
                </Button>
              </div>
              <div className="w-10 text-right text-sm text-gray-400">
                {formatModifier(modifier)}
              </div>
              <div className="flex-1 text-xs text-gray-500 hidden sm:block">{label}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
