"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThumbsUp, Eye } from "lucide-react";
import type { BG3BuildListItem } from "@/types/bg3";

interface BuildCardProps {
  build: BG3BuildListItem;
}

export function BuildCard({ build }: BuildCardProps) {
  const difficultyColors = {
    beginner: "bg-green-500/20 text-green-400",
    intermediate: "bg-yellow-500/20 text-yellow-400",
    advanced: "bg-red-500/20 text-red-400",
  };

  const playstyleColors = {
    melee: "bg-red-500/20 text-red-400",
    ranged: "bg-blue-500/20 text-blue-400",
    caster: "bg-purple-500/20 text-purple-400",
    support: "bg-green-500/20 text-green-400",
    stealth: "bg-gray-500/20 text-gray-400",
    hybrid: "bg-amber-500/20 text-amber-400",
  };

  return (
    <Link href={`/bg3/builds/${build.slug}`}>
      <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30 hover:border-amber-500/50 transition-all hover:shadow-lg hover:shadow-amber-500/10 h-full">
        <CardHeader className="pb-2">
          <div className="flex items-start gap-3">
            {build.classIcon && (
              <div className="w-12 h-12 rounded-lg bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                <Image
                  src={build.classIcon}
                  alt={build.className || "Class"}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <CardTitle className="text-lg leading-tight line-clamp-2">
                {build.title}
              </CardTitle>
              <CardDescription className="text-amber-500 mt-1">
                {build.className}
                {build.subclassName && ` - ${build.subclassName}`}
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
            {build.origin && build.origin !== "Custom" && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400">
                {build.origin}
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
