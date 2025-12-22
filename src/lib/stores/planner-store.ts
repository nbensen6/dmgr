import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

export interface AbilityScores {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface LevelChoice {
  level: number;
  classId: string;
  subclassId?: string;
  featId?: string;
  asiChoices?: { ability: string; points: number }[];
  spellsLearned?: string[];
  notes?: string;
}

export interface EquipmentByAct {
  act1: { [slot: string]: string };
  act2: { [slot: string]: string };
  act3: { [slot: string]: string };
}

export type ActiveAct = "act1" | "act2" | "act3";

interface PlannerState {
  // Hydration state for SSR safety
  _hasHydrated: boolean;

  // Build identification
  buildId: string | null;
  buildName: string;

  // Character info
  raceId: string | null;
  backgroundId: string | null;
  origin: string | null;

  // Ability scores (point buy: 27 points, 8-15 range)
  abilityScores: AbilityScores;

  // Skills
  skillProficiencies: string[];

  // Level progression
  levelProgression: LevelChoice[];

  // Equipment by act
  equipment: EquipmentByAct;
  activeAct: ActiveAct;

  // UI state
  isDirty: boolean;
}

interface PlannerActions {
  // Hydration
  setHasHydrated: (state: boolean) => void;

  // Build actions
  newBuild: () => void;
  loadBuild: (build: Partial<PlannerState>) => void;
  setBuildName: (name: string) => void;

  // Character actions
  setRace: (raceId: string | null) => void;
  setBackground: (backgroundId: string | null) => void;
  setOrigin: (origin: string | null) => void;

  // Ability score actions
  setAbilityScore: (ability: keyof AbilityScores, value: number) => void;
  resetAbilityScores: () => void;

  // Skill actions
  toggleSkill: (skillId: string) => void;
  setSkillProficiencies: (skills: string[]) => void;

  // Level progression actions
  setLevelClass: (level: number, classId: string) => void;
  setLevelSubclass: (level: number, subclassId: string | undefined) => void;
  setLevelFeat: (level: number, featId: string | undefined) => void;
  setLevelASI: (level: number, asiChoices: { ability: string; points: number }[] | undefined) => void;
  setLevelSpells: (level: number, spells: string[] | undefined) => void;
  setLevelNotes: (level: number, notes: string | undefined) => void;

  // Equipment actions
  setEquipment: (act: ActiveAct, slot: string, itemId: string | null) => void;
  setActiveAct: (act: ActiveAct) => void;
  copyEquipmentToAct: (fromAct: ActiveAct, toAct: ActiveAct) => void;

  // State management
  markClean: () => void;
}

const DEFAULT_ABILITY_SCORES: AbilityScores = {
  str: 8,
  dex: 8,
  con: 8,
  int: 8,
  wis: 8,
  cha: 8,
};

const createDefaultLevelProgression = (): LevelChoice[] => {
  return Array.from({ length: 12 }, (_, i) => ({
    level: i + 1,
    classId: "",
  }));
};

const createDefaultEquipment = (): EquipmentByAct => ({
  act1: {},
  act2: {},
  act3: {},
});

export const usePlannerStore = create<PlannerState & PlannerActions>()(
  persist(
    (set, get) => ({
      // Initial state
      _hasHydrated: false,
      buildId: null,
      buildName: "Untitled Build",
      raceId: null,
      backgroundId: null,
      origin: null,
      abilityScores: { ...DEFAULT_ABILITY_SCORES },
      skillProficiencies: [],
      levelProgression: createDefaultLevelProgression(),
      equipment: createDefaultEquipment(),
      activeAct: "act1",
      isDirty: false,

      // Hydration action
      setHasHydrated: (state) => set({ _hasHydrated: state }),

      // Build actions
      newBuild: () =>
        set({
          buildId: nanoid(10),
          buildName: "Untitled Build",
          raceId: null,
          backgroundId: null,
          origin: null,
          abilityScores: { ...DEFAULT_ABILITY_SCORES },
          skillProficiencies: [],
          levelProgression: createDefaultLevelProgression(),
          equipment: createDefaultEquipment(),
          activeAct: "act1",
          isDirty: false,
        }),

      loadBuild: (build) =>
        set({
          ...build,
          isDirty: false,
        }),

      setBuildName: (name) => set({ buildName: name, isDirty: true }),

      // Character actions
      setRace: (raceId) => set({ raceId, isDirty: true }),
      setBackground: (backgroundId) => set({ backgroundId, isDirty: true }),
      setOrigin: (origin) => set({ origin, isDirty: true }),

      // Ability score actions
      setAbilityScore: (ability, value) => {
        const clampedValue = Math.min(15, Math.max(8, value));
        set((state) => ({
          abilityScores: {
            ...state.abilityScores,
            [ability]: clampedValue,
          },
          isDirty: true,
        }));
      },

      resetAbilityScores: () =>
        set({
          abilityScores: { ...DEFAULT_ABILITY_SCORES },
          isDirty: true,
        }),

      // Skill actions
      toggleSkill: (skillId) =>
        set((state) => {
          const skills = state.skillProficiencies.includes(skillId)
            ? state.skillProficiencies.filter((s) => s !== skillId)
            : [...state.skillProficiencies, skillId];
          return { skillProficiencies: skills, isDirty: true };
        }),

      setSkillProficiencies: (skills) =>
        set({ skillProficiencies: skills, isDirty: true }),

      // Level progression actions
      setLevelClass: (level, classId) =>
        set((state) => {
          const progression = state.levelProgression.map((l) =>
            l.level === level ? { ...l, classId, subclassId: undefined } : l
          );
          return { levelProgression: progression, isDirty: true };
        }),

      setLevelSubclass: (level, subclassId) =>
        set((state) => {
          const progression = state.levelProgression.map((l) =>
            l.level === level ? { ...l, subclassId } : l
          );
          return { levelProgression: progression, isDirty: true };
        }),

      setLevelFeat: (level, featId) =>
        set((state) => {
          const progression = state.levelProgression.map((l) =>
            l.level === level ? { ...l, featId } : l
          );
          return { levelProgression: progression, isDirty: true };
        }),

      setLevelASI: (level, asiChoices) =>
        set((state) => {
          const progression = state.levelProgression.map((l) =>
            l.level === level ? { ...l, asiChoices } : l
          );
          return { levelProgression: progression, isDirty: true };
        }),

      setLevelSpells: (level, spells) =>
        set((state) => {
          const progression = state.levelProgression.map((l) =>
            l.level === level ? { ...l, spellsLearned: spells } : l
          );
          return { levelProgression: progression, isDirty: true };
        }),

      setLevelNotes: (level, notes) =>
        set((state) => {
          const progression = state.levelProgression.map((l) =>
            l.level === level ? { ...l, notes } : l
          );
          return { levelProgression: progression, isDirty: true };
        }),

      // Equipment actions
      setEquipment: (act, slot, itemId) =>
        set((state) => {
          const actEquipment = { ...state.equipment[act] };
          if (itemId === null) {
            delete actEquipment[slot];
          } else {
            actEquipment[slot] = itemId;
          }
          return {
            equipment: {
              ...state.equipment,
              [act]: actEquipment,
            },
            isDirty: true,
          };
        }),

      setActiveAct: (act) => set({ activeAct: act }),

      copyEquipmentToAct: (fromAct, toAct) =>
        set((state) => ({
          equipment: {
            ...state.equipment,
            [toAct]: { ...state.equipment[fromAct] },
          },
          isDirty: true,
        })),

      // State management
      markClean: () => set({ isDirty: false }),
    }),
    {
      name: "bg3-planner-storage",
      partialize: (state) => ({
        buildId: state.buildId,
        buildName: state.buildName,
        raceId: state.raceId,
        backgroundId: state.backgroundId,
        origin: state.origin,
        abilityScores: state.abilityScores,
        skillProficiencies: state.skillProficiencies,
        levelProgression: state.levelProgression,
        equipment: state.equipment,
        activeAct: state.activeAct,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

// Utility functions
export function calculatePointBuyTotal(scores: AbilityScores): number {
  const costs: { [key: number]: number } = {
    8: 0,
    9: 1,
    10: 2,
    11: 3,
    12: 4,
    13: 5,
    14: 7,
    15: 9,
  };
  return Object.values(scores).reduce((total, score) => total + (costs[score] || 0), 0);
}

export function getPointBuyRemaining(scores: AbilityScores): number {
  return 27 - calculatePointBuyTotal(scores);
}

export function canIncreaseAbility(scores: AbilityScores, ability: keyof AbilityScores): boolean {
  const currentScore = scores[ability];
  if (currentScore >= 15) return false;

  const testScores = { ...scores, [ability]: currentScore + 1 };
  return calculatePointBuyTotal(testScores) <= 27;
}

// Custom hook to wait for hydration - prevents SSR hydration mismatch
export function usePlannerStoreHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Wait for Zustand to rehydrate from localStorage
    const unsubscribe = usePlannerStore.persist.onFinishHydration(() => {
      setHydrated(true);
    });

    // Check if already hydrated
    if (usePlannerStore.persist.hasHydrated()) {
      setHydrated(true);
    }

    return () => unsubscribe();
  }, []);

  return hydrated;
}
