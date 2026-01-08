"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import type { TFTAugment } from "@/types/tft";

interface AugmentGuideProps {
  augments?: {
    early?: TFTAugment[];
    mid?: TFTAugment[];
    late?: TFTAugment[];
  } | null;
}

const tierColors = {
  silver: "bg-gray-500/20 text-gray-300 border-gray-500/50",
  gold: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
  prismatic: "bg-purple-500/20 text-purple-400 border-purple-500/50",
};

function AugmentList({ augments, label }: { augments: TFTAugment[]; label: string }) {
  if (!augments || augments.length === 0) return null;

  return (
    <div>
      <h4 className="text-sm font-medium text-gray-400 mb-2">{label}</h4>
      <div className="space-y-2">
        {augments.map((augment, index) => (
          <div
            key={index}
            className={`px-3 py-2 rounded-lg border ${tierColors[augment.tier]}`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{augment.name}</span>
              <span className="text-xs capitalize opacity-70">{augment.tier}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AugmentGuide({ augments }: AugmentGuideProps) {
  if (!augments) return null;

  const hasAugments = augments.early?.length || augments.mid?.length || augments.late?.length;
  if (!hasAugments) return null;

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#C8AA6E]" />
          Augment Priorities
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-3 gap-6">
          {augments.early && augments.early.length > 0 && (
            <AugmentList augments={augments.early} label="Stage 2-1 (First Augment)" />
          )}
          {augments.mid && augments.mid.length > 0 && (
            <AugmentList augments={augments.mid} label="Stage 3-2 (Second Augment)" />
          )}
          {augments.late && augments.late.length > 0 && (
            <AugmentList augments={augments.late} label="Stage 4-2 (Third Augment)" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}
