"use client";

import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThumbsUp, Eye } from "lucide-react";
import type { TFTBuildListItem } from "@/types/tft";

interface BuildCardProps {
  build: TFTBuildListItem;
}

export function BuildCard({ build }: BuildCardProps) {
  const difficultyColors = {
    beginner: "bg-green-500/20 text-green-400",
    intermediate: "bg-yellow-500/20 text-yellow-400",
    advanced: "bg-red-500/20 text-red-400",
  };

  const playstyleColors = {
    reroll: "bg-purple-500/20 text-purple-400",
    fastlevel: "bg-blue-500/20 text-blue-400",
    slowroll: "bg-cyan-500/20 text-cyan-400",
    standard: "bg-gray-500/20 text-gray-400",
    flex: "bg-amber-500/20 text-amber-400",
  };

  const tierColors = {
    S: "bg-gradient-to-r from-yellow-500 to-amber-500 text-black font-bold",
    A: "bg-green-500/30 text-green-400",
    B: "bg-blue-500/30 text-blue-400",
    C: "bg-gray-500/30 text-gray-400",
  };

  return (
    <Link href={`/tft/builds/${build.slug}`}>
      <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30 hover:border-[#C8AA6E]/60 transition-all hover:shadow-lg hover:shadow-[#C8AA6E]/10 h-full">
        <CardHeader className="pb-2">
          <div className="flex items-start gap-3">
            {build.tier && (
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  tierColors[build.tier]
                }`}
              >
                <span className="text-lg">{build.tier}</span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg leading-tight line-clamp-2">
                {build.title}
              </CardTitle>
              <CardDescription className="text-[#C8AA6E] mt-1">
                {build.primaryTrait}
                {build.secondaryTraits && build.secondaryTraits.length > 0 && (
                  <span className="text-gray-500">
                    {" "}+ {build.secondaryTraits.slice(0, 2).join(", ")}
                  </span>
                )}
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {build.summary && (
            <p className="text-sm text-gray-400 line-clamp-2 mb-3">
              {build.summary}
            </p>
          )}

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {build.playstyle && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  playstyleColors[build.playstyle as keyof typeof playstyleColors] || "bg-gray-500/20 text-gray-400"
                }`}
              >
                {build.playstyle}
              </span>
            )}
            {build.difficulty && (
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  difficultyColors[build.difficulty as keyof typeof difficultyColors] || "bg-gray-500/20 text-gray-400"
                }`}
              >
                {build.difficulty}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <ThumbsUp className="w-3.5 h-3.5" />
                {build.voteScore}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5" />
                {build.viewCount}
              </span>
            </div>
            {build.authorName && (
              <span className="truncate">by {build.authorName}</span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
