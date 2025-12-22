"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  BG3BuildFilters,
  BG3BuildSortOption,
  BG3BuildListItem,
  BG3BuildDetail,
  BG3ReferenceData,
  PaginatedResponse,
} from "@/types/bg3";

// Fetch builds list
export function useBG3Builds(
  filters: BG3BuildFilters = {},
  sort: BG3BuildSortOption = "newest",
  page: number = 1,
  limit: number = 12
) {
  return useQuery({
    queryKey: ["bg3-builds", filters, sort, page, limit],
    queryFn: async (): Promise<PaginatedResponse<BG3BuildListItem>> => {
      const params = new URLSearchParams();
      params.set("page", page.toString());
      params.set("limit", limit.toString());
      params.set("sort", sort);

      if (filters.class) params.set("class", filters.class);
      if (filters.subclass) params.set("subclass", filters.subclass);
      if (filters.origin) params.set("origin", filters.origin);
      if (filters.playstyle) params.set("playstyle", filters.playstyle);
      if (filters.difficulty) params.set("difficulty", filters.difficulty);
      if (filters.search) params.set("search", filters.search);

      const res = await fetch(`/api/bg3/builds?${params}`);
      if (!res.ok) throw new Error("Failed to fetch builds");
      return res.json();
    },
  });
}

// Fetch single build detail
export function useBG3Build(slug: string) {
  return useQuery({
    queryKey: ["bg3-build", slug],
    queryFn: async (): Promise<BG3BuildDetail> => {
      const res = await fetch(`/api/bg3/builds/${slug}`);
      if (!res.ok) {
        if (res.status === 404) throw new Error("Build not found");
        throw new Error("Failed to fetch build");
      }
      return res.json();
    },
    enabled: !!slug,
  });
}

// Vote on a build
export function useBG3BuildVote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      slug,
      value,
    }: {
      slug: string;
      value: 1 | -1 | 0;
    }): Promise<{ success: boolean; voteScore: number; userVote: number | null }> => {
      const res = await fetch(`/api/bg3/builds/${slug}/vote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
      });
      if (!res.ok) throw new Error("Failed to vote");
      return res.json();
    },
    onSuccess: (data, { slug }) => {
      // Update the build detail cache
      queryClient.setQueryData(["bg3-build", slug], (old: BG3BuildDetail | undefined) => {
        if (!old) return old;
        return {
          ...old,
          voteScore: data.voteScore,
          userVote: data.userVote,
        };
      });
      // Invalidate builds list to update vote counts
      queryClient.invalidateQueries({ queryKey: ["bg3-builds"] });
    },
  });
}

// Fetch reference data (classes, races, etc.)
export function useBG3Reference() {
  return useQuery({
    queryKey: ["bg3-reference"],
    queryFn: async (): Promise<BG3ReferenceData> => {
      const res = await fetch("/api/bg3/reference");
      if (!res.ok) throw new Error("Failed to fetch reference data");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000, // 24 hours - reference data rarely changes
  });
}

// Comment types
interface CommentData {
  id: string;
  authorId: string;
  authorName: string | null;
  authorImage: string | null;
  content: string;
  isEdited: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  replies?: CommentData[];
}

// Fetch comments for a build
export function useBG3BuildComments(slug: string) {
  return useQuery({
    queryKey: ["bg3-build-comments", slug],
    queryFn: async (): Promise<{ comments: CommentData[] }> => {
      const res = await fetch(`/api/bg3/builds/${slug}/comments`);
      if (!res.ok) throw new Error("Failed to fetch comments");
      return res.json();
    },
    enabled: !!slug,
  });
}

// Add a comment
export function useBG3AddComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      slug,
      content,
      parentId,
    }: {
      slug: string;
      content: string;
      parentId?: string;
    }): Promise<{ comment: CommentData }> => {
      const res = await fetch(`/api/bg3/builds/${slug}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, parentId }),
      });
      if (!res.ok) throw new Error("Failed to add comment");
      return res.json();
    },
    onSuccess: (_, { slug }) => {
      queryClient.invalidateQueries({ queryKey: ["bg3-build-comments", slug] });
    },
  });
}
