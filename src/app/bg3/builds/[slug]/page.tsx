"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { useBG3Build } from "@/lib/hooks/use-bg3-builds";
import {
  BuildHeader,
  AbilityScores,
  CharacterInfo,
  LevelProgression,
  SpellRecommendations,
  EquipmentSection,
  GameplayTips,
} from "@/components/bg3/build-detail";
import { Loader2 } from "lucide-react";

interface BuildPageProps {
  params: Promise<{ slug: string }>;
}

export default function BG3BuildPage({ params }: BuildPageProps) {
  const { slug } = use(params);
  const { data: build, isLoading, error } = useBG3Build(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    );
  }

  if (error || !build) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/bg3/bg-act2.webp')] bg-cover bg-center bg-fixed opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <BuildHeader build={build} />

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Character Info */}
              <CharacterInfo
                raceName={build.raceName}
                raceExplanation={build.raceExplanation}
                backgroundName={build.backgroundName}
                skillProficiencies={build.skillProficiencies}
              />

              {/* Ability Scores */}
              <AbilityScores
                scores={build.abilityScores}
                explanation={build.abilityExplanation}
              />

              {/* Level Progression */}
              <LevelProgression progression={build.levelProgression} />

              {/* Spells (for spellcasters) */}
              <SpellRecommendations spells={build.spellRecommendations} />

              {/* Equipment */}
              <EquipmentSection equipment={build.equipment} />

              {/* Gameplay Tips */}
              <GameplayTips tips={build.gameplayTips} />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Build Info Card */}
              <div className="bg-[#1a1a24]/80 backdrop-blur border border-amber-900/30 rounded-lg p-4">
                <h3 className="font-medium text-white mb-3">Build Info</h3>
                <dl className="space-y-2 text-sm">
                  {build.difficulty && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Difficulty</dt>
                      <dd className="text-amber-400 capitalize">{build.difficulty}</dd>
                    </div>
                  )}
                  {build.playstyle && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Playstyle</dt>
                      <dd className="text-amber-400 capitalize">{build.playstyle}</dd>
                    </div>
                  )}
                  {build.patchVersion && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Patch</dt>
                      <dd className="text-white">{build.patchVersion}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Views</dt>
                    <dd className="text-white">{build.viewCount.toLocaleString()}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Updated</dt>
                    <dd className="text-white">
                      {new Date(build.updatedAt).toLocaleDateString()}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Tags */}
              {build.tags && build.tags.length > 0 && (
                <div className="bg-[#1a1a24]/80 backdrop-blur border border-amber-900/30 rounded-lg p-4">
                  <h3 className="font-medium text-white mb-3">Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {build.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-amber-900/20 text-amber-400 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
