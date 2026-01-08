// TFT Build System Types

export interface TFTChampion {
  name: string;
  cost: number;
  traits: string[];
  items?: string[];
  isCarry?: boolean;
  position?: number; // 0-27 for hex positions
}

export interface TFTAugment {
  name: string;
  tier: "silver" | "gold" | "prismatic";
}

export interface TFTBuildFilters {
  trait?: string;
  playstyle?: string;
  difficulty?: string;
  cost?: string; // "low", "mid", "high" based on average champion cost
  search?: string;
}

export type TFTBuildSortOption = "newest" | "updated" | "votes" | "views";

export interface TFTBuildListItem {
  id: string;
  title: string;
  slug: string;
  summary?: string | null;
  primaryTrait?: string | null;
  secondaryTraits?: string[] | null;
  playstyle?: string | null;
  difficulty?: string | null;
  tier?: "S" | "A" | "B" | "C" | null;
  authorId: string;
  authorName?: string | null;
  authorImage?: string | null;
  voteScore: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface TFTBuildDetail {
  id: string;
  title: string;
  slug: string;
  summary?: string | null;

  // Author
  authorId: string;
  authorName?: string | null;
  authorImage?: string | null;

  // Comp Setup
  champions: TFTChampion[];
  primaryTrait?: string | null;
  secondaryTraits?: string[] | null;
  finalTraits?: Record<string, number> | null; // trait name -> level

  // Augments
  augments?: {
    early?: TFTAugment[];
    mid?: TFTAugment[];
    late?: TFTAugment[];
  } | null;

  // Item Priority
  itemPriority?: string[] | null;
  carryItems?: Record<string, string[]> | null; // champion name -> items

  // Guide Content
  earlyGame?: string | null;
  midGame?: string | null;
  lateGame?: string | null;
  positioningTips?: string | null;
  strengthsWeaknesses?: string | null;
  levelingGuide?: string | null;

  // Metadata
  playstyle?: string | null;
  difficulty?: string | null;
  tier?: "S" | "A" | "B" | "C" | null;
  patchVersion?: string | null;

  // Status
  isPublic: boolean;
  isVerified: boolean;
  isFeatured: boolean;
  version: number;
  viewCount: number;

  // Votes
  voteScore: number;
  userVote?: number | null;

  createdAt: Date;
  updatedAt: Date;
}

// Reference data types
export interface TFTTraitOption {
  id: string;
  name: string;
  type: "origin" | "class";
  breakpoints: number[];
}

export interface TFTChampionOption {
  id: string;
  name: string;
  cost: number;
  traits: string[];
  iconUrl?: string | null;
}

export interface TFTItemOption {
  id: string;
  name: string;
  components?: string[] | null;
  iconUrl?: string | null;
}

export interface TFTReferenceData {
  traits: TFTTraitOption[];
  champions: TFTChampionOption[];
  items: TFTItemOption[];
  playstyles: string[];
  difficulties: string[];
}

// Pagination (reuse pattern from BG3)
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
