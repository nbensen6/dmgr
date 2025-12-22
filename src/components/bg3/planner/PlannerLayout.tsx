"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Save, Share2, Plus, Loader2 } from "lucide-react";
import { usePlannerStore, usePlannerStoreHydrated } from "@/lib/stores/planner-store";
import { CharacterPanel } from "./character/CharacterPanel";
import { EquipmentPanel } from "./equipment/EquipmentPanel";
import { LevelProgressionBar } from "./progression/LevelProgressionBar";
import { ShareModal } from "./actions/ShareModal";

export function PlannerLayout() {
  const hydrated = usePlannerStoreHydrated();
  const { buildName, setBuildName, isDirty, newBuild } = usePlannerStore();
  const [showShareModal, setShowShareModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // Show loading state until store is hydrated from localStorage
  if (!hydrated) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-[#0a0a0f] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Loading build planner...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-[#0a0a0f]">
      {/* Header */}
      <div className="border-b border-amber-900/30 bg-[#1a1a24]/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {isEditing ? (
              <input
                type="text"
                value={buildName}
                onChange={(e) => setBuildName(e.target.value)}
                onBlur={() => setIsEditing(false)}
                onKeyDown={(e) => e.key === "Enter" && setIsEditing(false)}
                className="bg-transparent border-b border-amber-500 text-xl font-bold text-white focus:outline-none"
                autoFocus
              />
            ) : (
              <h1
                onClick={() => setIsEditing(true)}
                className="text-xl font-bold text-white cursor-pointer hover:text-amber-400 transition-colors"
              >
                {buildName}
                {isDirty && <span className="text-amber-500 ml-1">*</span>}
              </h1>
            )}
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => newBuild()}
              className="border-gray-700 hover:border-amber-500"
            >
              <Plus className="w-4 h-4 mr-2" />
              New
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowShareModal(true)}
              className="border-gray-700 hover:border-amber-500"
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
            <Button
              size="sm"
              className="bg-amber-600 hover:bg-amber-700 text-white"
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Sidebar - Character Panel */}
          <div className="lg:col-span-3">
            <CharacterPanel />
          </div>

          {/* Center - Equipment Panel */}
          <div className="lg:col-span-6">
            <EquipmentPanel />
          </div>

          {/* Right Sidebar - Summary */}
          <div className="lg:col-span-3">
            <div className="sticky top-6">
              <div className="bg-[#1a1a24]/80 backdrop-blur border border-amber-900/30 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-white mb-4">Build Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Points Used</span>
                    <span className="text-white">0 / 27</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Classes</span>
                    <span className="text-white">-</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Levels</span>
                    <span className="text-white">0 / 12</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Level Progression Bar */}
        <div className="mt-6">
          <LevelProgressionBar />
        </div>
      </div>

      {showShareModal && (
        <ShareModal onClose={() => setShowShareModal(false)} />
      )}
    </div>
  );
}
