"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, Eye, ArrowLeft } from "lucide-react";
import type { TFTBuildDetail } from "@/types/tft";

interface BuildHeaderProps {
  build: TFTBuildDetail;
}

const tierColors = {
  S: "bg-gradient-to-r from-yellow-500 to-amber-500 text-black",
  A: "bg-green-500/30 text-green-400 border border-green-500/50",
  B: "bg-blue-500/30 text-blue-400 border border-blue-500/50",
  C: "bg-gray-500/30 text-gray-400 border border-gray-500/50",
};

export function BuildHeader({ build }: BuildHeaderProps) {
  return (
    <div className="border-b border-[#C8AA6E]/30 bg-gradient-to-b from-[#C8AA6E]/10 to-transparent">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/tft/builds"
          className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Comps
        </Link>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Tier Badge */}
          {build.tier && (
            <div
              className={`w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0 ${tierColors[build.tier]}`}
            >
              <span className="text-4xl font-bold">{build.tier}</span>
            </div>
          )}

          {/* Title and Meta */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {build.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-[#C8AA6E] mb-3">
              <span className="font-medium">{build.primaryTrait}</span>
              {build.secondaryTraits && build.secondaryTraits.length > 0 && (
                <>
                  <span className="text-[#C8AA6E]/50">+</span>
                  <span className="text-gray-400">
                    {build.secondaryTraits.join(", ")}
                  </span>
                </>
              )}
            </div>
            <p className="text-gray-400">{build.summary}</p>

            {/* Playstyle and Difficulty */}
            <div className="flex flex-wrap gap-2 mt-3">
              {build.playstyle && (
                <span className="px-3 py-1 text-sm bg-purple-500/20 text-purple-400 rounded-full capitalize">
                  {build.playstyle === "fastlevel" ? "Fast Level" : build.playstyle === "slowroll" ? "Slow Roll" : build.playstyle}
                </span>
              )}
              {build.difficulty && (
                <span
                  className={`px-3 py-1 text-sm rounded-full capitalize ${
                    build.difficulty === "beginner"
                      ? "bg-green-500/20 text-green-400"
                      : build.difficulty === "intermediate"
                      ? "bg-yellow-500/20 text-yellow-400"
                      : "bg-red-500/20 text-red-400"
                  }`}
                >
                  {build.difficulty}
                </span>
              )}
            </div>

            {/* Author and Stats */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
              {build.authorName && (
                <span>
                  by <span className="text-white">{build.authorName}</span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {build.viewCount.toLocaleString()} views
              </span>
              {build.patchVersion && <span>Patch {build.patchVersion}</span>}
            </div>
          </div>

          {/* Voting */}
          <div className="flex md:flex-col items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-gray-400 hover:text-green-400 hover:bg-green-500/10"
            >
              <ThumbsUp className="w-5 h-5" />
            </Button>
            <span
              className={`text-2xl font-bold ${
                build.voteScore > 0
                  ? "text-green-400"
                  : build.voteScore < 0
                  ? "text-red-400"
                  : "text-gray-400"
              }`}
            >
              {build.voteScore}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full text-gray-400 hover:text-red-400 hover:bg-red-500/10"
            >
              <ThumbsDown className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
