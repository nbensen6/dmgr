"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, TrendingUp, Target, MapPin } from "lucide-react";

interface GamePhasesProps {
  earlyGame?: string | null;
  midGame?: string | null;
  lateGame?: string | null;
  positioningTips?: string | null;
  levelingGuide?: string | null;
  strengthsWeaknesses?: string | null;
}

export function GamePhases({
  earlyGame,
  midGame,
  lateGame,
  positioningTips,
  levelingGuide,
  strengthsWeaknesses,
}: GamePhasesProps) {
  const hasContent = earlyGame || midGame || lateGame || positioningTips || levelingGuide || strengthsWeaknesses;
  if (!hasContent) return null;

  return (
    <div className="space-y-6">
      {/* Game Phases */}
      {(earlyGame || midGame || lateGame) && (
        <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#C8AA6E]" />
              Game Phases
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {earlyGame && (
              <div>
                <h4 className="text-sm font-medium text-green-400 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  Early Game (Stage 1-2)
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {earlyGame}
                </p>
              </div>
            )}
            {midGame && (
              <div>
                <h4 className="text-sm font-medium text-yellow-400 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  Mid Game (Stage 3-4)
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {midGame}
                </p>
              </div>
            )}
            {lateGame && (
              <div>
                <h4 className="text-sm font-medium text-red-400 mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  Late Game (Stage 5+)
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                  {lateGame}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Leveling Guide */}
      {levelingGuide && (
        <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#C8AA6E]" />
              Leveling Guide
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
              {levelingGuide}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Positioning Tips */}
      {positioningTips && (
        <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#C8AA6E]" />
              Positioning Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
              {positioningTips}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Strengths & Weaknesses */}
      {strengthsWeaknesses && (
        <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#C8AA6E]" />
              Strengths & Weaknesses
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
              {strengthsWeaknesses}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
