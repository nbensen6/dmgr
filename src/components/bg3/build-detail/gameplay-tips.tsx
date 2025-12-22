"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

interface GameplayTipsProps {
  tips: string | null | undefined;
}

export function GameplayTips({ tips }: GameplayTipsProps) {
  if (!tips) return null;

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-yellow-400" />
          Gameplay Tips
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="prose prose-invert prose-amber max-w-none">
          <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">{tips}</p>
        </div>
      </CardContent>
    </Card>
  );
}
