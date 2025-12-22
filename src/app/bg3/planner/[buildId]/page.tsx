"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { PlannerLayout } from "@/components/bg3/planner/PlannerLayout";
import { usePlannerStore } from "@/lib/stores/planner-store";
import { useLoadPlannerBuild } from "@/lib/hooks/use-bg3-planner";

export default function SharedBuildPage() {
  const params = useParams();
  const buildId = params.buildId as string;
  const { data: build, isLoading, error } = useLoadPlannerBuild(buildId);
  const loadBuild = usePlannerStore((state) => state.loadBuild);

  useEffect(() => {
    if (build) {
      loadBuild({
        buildId: build.id,
        buildName: build.name || "Untitled Build",
        raceId: build.raceId,
        backgroundId: build.backgroundId,
        origin: build.origin,
        abilityScores: build.abilityScores || {
          str: 8,
          dex: 8,
          con: 8,
          int: 8,
          wis: 8,
          cha: 8,
        },
        skillProficiencies: build.skillProficiencies || [],
        levelProgression: build.levelProgression || [],
        equipment: build.equipment || { act1: {}, act2: {}, act3: {} },
        activeAct: "act1",
        isDirty: false,
      });
    }
  }, [build, loadBuild]);

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading build...</p>
        </div>
      </div>
    );
  }

  if (error || !build) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-white mb-2">Build Not Found</h2>
          <p className="text-gray-400 mb-4">
            This build may have been deleted or the link is invalid.
          </p>
          <a
            href="/bg3/planner"
            className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
          >
            Create New Build
          </a>
        </div>
      </div>
    );
  }

  return <PlannerLayout />;
}
