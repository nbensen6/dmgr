"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RaceSelector } from "./RaceSelector";
import { BackgroundSelector } from "./BackgroundSelector";
import { AbilityScores } from "./AbilityScores";
import { SkillProficiencies } from "./SkillProficiencies";

export function CharacterPanel() {
  return (
    <div className="space-y-4">
      <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Character</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RaceSelector />
          <BackgroundSelector />
        </CardContent>
      </Card>

      <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Ability Scores</CardTitle>
        </CardHeader>
        <CardContent>
          <AbilityScores />
        </CardContent>
      </Card>

      <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Skill Proficiencies</CardTitle>
        </CardHeader>
        <CardContent>
          <SkillProficiencies />
        </CardContent>
      </Card>
    </div>
  );
}
