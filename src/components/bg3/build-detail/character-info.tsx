"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, BookOpen, Scroll } from "lucide-react";

interface CharacterInfoProps {
  raceName?: string | null;
  raceExplanation?: string | null;
  backgroundName?: string | null;
  skillProficiencies?: string[] | null;
}

export function CharacterInfo({
  raceName,
  raceExplanation,
  backgroundName,
  skillProficiencies,
}: CharacterInfoProps) {
  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader>
        <CardTitle className="text-xl">Character Setup</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Race */}
        {raceName && (
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-amber-900/30 flex items-center justify-center text-amber-400">
              <User className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-white">Race</h4>
              <p className="text-amber-500">{raceName}</p>
              {raceExplanation && (
                <p className="text-sm text-gray-400 mt-2">{raceExplanation}</p>
              )}
            </div>
          </div>
        )}

        {/* Background */}
        {backgroundName && (
          <div className="flex items-start gap-3 pt-4 border-t border-gray-800">
            <div className="w-10 h-10 rounded-lg bg-amber-900/30 flex items-center justify-center text-amber-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-white">Background</h4>
              <p className="text-amber-500">{backgroundName}</p>
            </div>
          </div>
        )}

        {/* Skills */}
        {skillProficiencies && skillProficiencies.length > 0 && (
          <div className="flex items-start gap-3 pt-4 border-t border-gray-800">
            <div className="w-10 h-10 rounded-lg bg-amber-900/30 flex items-center justify-center text-amber-400">
              <Scroll className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-white mb-2">Skill Proficiencies</h4>
              <div className="flex flex-wrap gap-2">
                {skillProficiencies.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 text-sm bg-[#0a0a0f] border border-gray-800 rounded text-gray-300"
                  >
                    {skill.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
