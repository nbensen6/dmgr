"use client";

import { useState } from "react";
import { X, Copy, Check, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlannerStore } from "@/lib/stores/planner-store";
import { useSavePlannerBuild } from "@/lib/hooks/use-bg3-planner";

interface ShareModalProps {
  onClose: () => void;
}

export function ShareModal({ onClose }: ShareModalProps) {
  const plannerState = usePlannerStore();
  const saveBuild = useSavePlannerBuild();
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      const result = await saveBuild.mutateAsync({
        id: plannerState.buildId || undefined,
        name: plannerState.buildName,
        raceId: plannerState.raceId,
        backgroundId: plannerState.backgroundId,
        origin: plannerState.origin,
        abilityScores: plannerState.abilityScores,
        skillProficiencies: plannerState.skillProficiencies,
        levelProgression: plannerState.levelProgression,
        equipment: plannerState.equipment,
      });

      const url = `${window.location.origin}/bg3/planner/${result.id}`;
      setShareUrl(url);
    } catch (error) {
      console.error("Failed to share build:", error);
    }
  };

  const handleCopy = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="bg-[#1a1a24] border border-amber-900/30 rounded-lg w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h3 className="text-lg font-semibold text-white">Share Build</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">
          {!shareUrl ? (
            <>
              <p className="text-sm text-gray-400">
                Create a shareable link for your build. Anyone with the link can view (but not edit) your build.
              </p>
              <p className="text-xs text-gray-500">
                Note: Guest builds expire after 30 days. Sign in to save builds permanently.
              </p>
              <Button
                onClick={handleShare}
                disabled={saveBuild.isPending}
                className="w-full bg-amber-600 hover:bg-amber-700"
              >
                {saveBuild.isPending ? (
                  "Creating link..."
                ) : (
                  <>
                    <Link2 className="w-4 h-4 mr-2" />
                    Create Shareable Link
                  </>
                )}
              </Button>
            </>
          ) : (
            <>
              <p className="text-sm text-gray-400">
                Your build is ready to share!
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shareUrl}
                  readOnly
                  className="flex-1 bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white"
                />
                <Button
                  onClick={handleCopy}
                  variant="outline"
                  className="border-gray-700"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              {copied && (
                <p className="text-xs text-green-400 text-center">
                  Copied to clipboard!
                </p>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
