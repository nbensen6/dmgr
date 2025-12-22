"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { BG3Item, BG3Class, BG3Subclass, BG3Race, BG3Background, BG3Skill, BG3Feat, BG3PlannerBuild } from "@/lib/db/schema";

// Items
interface ItemsResponse {
  items: BG3Item[];
  count: number;
}

interface ItemFilters {
  slot?: string;
  rarity?: string;
  act?: number;
  search?: string;
  type?: string;
}

export function useBG3Items(filters: ItemFilters = {}) {
  const params = new URLSearchParams();
  if (filters.slot) params.set("slot", filters.slot);
  if (filters.rarity) params.set("rarity", filters.rarity);
  if (filters.act) params.set("act", String(filters.act));
  if (filters.search) params.set("search", filters.search);
  if (filters.type) params.set("type", filters.type);

  const queryString = params.toString();
  const url = `/api/bg3/items${queryString ? `?${queryString}` : ""}`;

  return useQuery<ItemsResponse>({
    queryKey: ["bg3-items", filters],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch items");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
  });
}

// Classes
interface ClassesResponse {
  classes: BG3Class[];
}

export function useBG3Classes() {
  return useQuery<ClassesResponse>({
    queryKey: ["bg3-classes"],
    queryFn: async () => {
      const res = await fetch("/api/bg3/classes");
      if (!res.ok) throw new Error("Failed to fetch classes");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// Subclasses
interface SubclassesResponse {
  subclasses: BG3Subclass[];
}

export function useBG3Subclasses(classId?: string) {
  return useQuery<SubclassesResponse>({
    queryKey: ["bg3-subclasses", classId],
    queryFn: async () => {
      const url = classId
        ? `/api/bg3/subclasses?classId=${classId}`
        : "/api/bg3/subclasses";
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch subclasses");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
    enabled: !!classId,
  });
}

// Races
interface RacesResponse {
  races: BG3Race[];
}

export function useBG3Races() {
  return useQuery<RacesResponse>({
    queryKey: ["bg3-races"],
    queryFn: async () => {
      const res = await fetch("/api/bg3/races");
      if (!res.ok) throw new Error("Failed to fetch races");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// Backgrounds
interface BackgroundsResponse {
  backgrounds: BG3Background[];
}

export function useBG3Backgrounds() {
  return useQuery<BackgroundsResponse>({
    queryKey: ["bg3-backgrounds"],
    queryFn: async () => {
      const res = await fetch("/api/bg3/backgrounds");
      if (!res.ok) throw new Error("Failed to fetch backgrounds");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// Skills
interface SkillsResponse {
  skills: BG3Skill[];
}

export function useBG3Skills() {
  return useQuery<SkillsResponse>({
    queryKey: ["bg3-skills"],
    queryFn: async () => {
      const res = await fetch("/api/bg3/skills");
      if (!res.ok) throw new Error("Failed to fetch skills");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// Feats
interface FeatsResponse {
  feats: BG3Feat[];
}

export function useBG3Feats() {
  return useQuery<FeatsResponse>({
    queryKey: ["bg3-feats"],
    queryFn: async () => {
      const res = await fetch("/api/bg3/feats");
      if (!res.ok) throw new Error("Failed to fetch feats");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// Spells
interface SpellsResponse {
  spells: {
    id: string;
    name: string;
    level: number;
    school: string;
    castingTime: string | null;
    range: string | null;
    components: string | null;
    duration: string | null;
    concentration: boolean;
    ritual: boolean;
    description: string | null;
    higherLevels: string | null;
    iconUrl: string | null;
    classes: string[] | null;
  }[];
  count: number;
}

interface SpellFilters {
  class?: string;
  maxLevel?: number;
  level?: number;
  school?: string;
  search?: string;
}

export function useBG3Spells(filters: SpellFilters = {}) {
  const params = new URLSearchParams();
  if (filters.class) params.set("class", filters.class);
  if (filters.maxLevel !== undefined) params.set("maxLevel", String(filters.maxLevel));
  if (filters.level !== undefined) params.set("level", String(filters.level));
  if (filters.school) params.set("school", filters.school);
  if (filters.search) params.set("search", filters.search);

  const queryString = params.toString();
  const url = `/api/bg3/spells${queryString ? `?${queryString}` : ""}`;

  return useQuery<SpellsResponse>({
    queryKey: ["bg3-spells", filters],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch spells");
      return res.json();
    },
    staleTime: 24 * 60 * 60 * 1000,
  });
}

// Planner Builds
interface PlannerBuildInput {
  id?: string;
  name: string;
  raceId: string | null;
  backgroundId: string | null;
  origin: string | null;
  abilityScores: {
    str: number;
    dex: number;
    con: number;
    int: number;
    wis: number;
    cha: number;
  };
  skillProficiencies: string[];
  levelProgression: {
    level: number;
    classId: string;
    subclassId?: string;
    featId?: string;
    asiChoices?: { ability: string; points: number }[];
    spellsLearned?: string[];
    notes?: string;
  }[];
  equipment: {
    act1: { [slot: string]: string };
    act2: { [slot: string]: string };
    act3: { [slot: string]: string };
  };
}

export function useSavePlannerBuild() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (build: PlannerBuildInput) => {
      const res = await fetch("/api/bg3/planner/builds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(build),
      });
      if (!res.ok) throw new Error("Failed to save build");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bg3-planner-builds"] });
    },
  });
}

export function useLoadPlannerBuild(buildId: string | null) {
  return useQuery<BG3PlannerBuild>({
    queryKey: ["bg3-planner-build", buildId],
    queryFn: async () => {
      const res = await fetch(`/api/bg3/planner/builds/${buildId}`);
      if (!res.ok) throw new Error("Failed to load build");
      return res.json();
    },
    enabled: !!buildId,
  });
}

export function useUserPlannerBuilds() {
  return useQuery<{ builds: BG3PlannerBuild[] }>({
    queryKey: ["bg3-planner-builds"],
    queryFn: async () => {
      const res = await fetch("/api/bg3/planner/builds");
      if (!res.ok) throw new Error("Failed to fetch builds");
      return res.json();
    },
  });
}
