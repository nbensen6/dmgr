"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, Eye, ArrowLeft } from "lucide-react";
import { useBG3BuildVote } from "@/lib/hooks/use-bg3-builds";
import { useSession } from "next-auth/react";
import type { BG3BuildDetail } from "@/types/bg3";

interface BuildHeaderProps {
  build: BG3BuildDetail;
}

export function BuildHeader({ build }: BuildHeaderProps) {
  const { data: session } = useSession();
  const voteMutation = useBG3BuildVote();

  const handleVote = (value: 1 | -1) => {
    if (!session) return;

    // If clicking the same vote, remove it
    const newValue = build.userVote === value ? 0 : value;
    voteMutation.mutate({ slug: build.slug, value: newValue as 1 | -1 | 0 });
  };

  return (
    <div className="border-b border-amber-900/30 bg-gradient-to-b from-amber-900/10 to-transparent">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/bg3/builds"
          className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Builds
        </Link>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Class Icon */}
          {build.classIcon && (
            <div className="w-24 h-24 rounded-xl bg-amber-900/30 flex items-center justify-center flex-shrink-0">
              <Image
                src={build.classIcon}
                alt={build.className || "Class"}
                width={64}
                height={64}
                className="object-contain"
              />
            </div>
          )}

          {/* Title and Meta */}
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              {build.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-amber-500 mb-3">
              <span className="font-medium">{build.className}</span>
              {build.subclassName && (
                <>
                  <span className="text-amber-900">•</span>
                  <span>{build.subclassName}</span>
                </>
              )}
              {build.origin && build.origin !== "Custom" && (
                <>
                  <span className="text-amber-900">•</span>
                  <span className="text-violet-400">{build.origin}</span>
                </>
              )}
            </div>
            <p className="text-gray-400">{build.summary}</p>

            {/* Author and Stats */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
              {build.authorName && (
                <span>
                  by <span className="text-white">{build.authorName}</span>
                </span>
              )}
              <span className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                {build.viewCount} views
              </span>
              {build.patchVersion && <span>Patch {build.patchVersion}</span>}
            </div>
          </div>

          {/* Voting */}
          <div className="flex md:flex-col items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => handleVote(1)}
              disabled={!session || voteMutation.isPending}
              className={`rounded-full ${
                build.userVote === 1
                  ? "bg-green-500/20 text-green-400"
                  : "text-gray-400 hover:text-green-400 hover:bg-green-500/10"
              }`}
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
              onClick={() => handleVote(-1)}
              disabled={!session || voteMutation.isPending}
              className={`rounded-full ${
                build.userVote === -1
                  ? "bg-red-500/20 text-red-400"
                  : "text-gray-400 hover:text-red-400 hover:bg-red-500/10"
              }`}
            >
              <ThumbsDown className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Tags */}
        {build.tags && build.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {build.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-sm bg-amber-900/20 text-amber-400 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
