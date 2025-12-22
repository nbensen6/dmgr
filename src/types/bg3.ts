// BG3 Build System Types

export interface BG3AbilityScores {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
}

export interface BG3LevelProgression {
  level: number;
  class?: string;
  subclass?: string;
  features?: string[];
  abilityScoreImprovement?: {
    type: "asi" | "feat";
    choices: string[];
  };
  spellsLearned?: string[];
  notes?: string;
}

export interface BG3SpellRecommendations {
  cantrips?: string[];
  level1?: string[];
  level2?: string[];
  level3?: string[];
  level4?: string[];
  level5?: string[];
  level6?: string[];
}

export interface BG3EquipmentSlot {
  slot: string;
  itemName: string;
  notes?: string;
}

export interface BG3Equipment {
  act1?: BG3EquipmentSlot[];
  act2?: BG3EquipmentSlot[];
  act3?: BG3EquipmentSlot[];
}

export interface BG3BuildFilters {
  class?: string;
  subclass?: string;
  origin?: string;
  playstyle?: string;
  difficulty?: string;
  tags?: string[];
  search?: string;
}

export type BG3BuildSortOption = "newest" | "updated" | "votes" | "views";

export interface BG3BuildListItem {
  id: string;
  title: string;
  slug: string;
  summary?: string | null;
  className?: string | null;
  classIcon?: string | null;
  subclassName?: string | null;
  origin?: string | null;
  playstyle?: string | null;
  difficulty?: string | null;
  tags?: string[] | null;
  authorId: string;
  authorName?: string | null;
  authorImage?: string | null;
  voteScore: number;
  viewCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BG3BuildDetail {
  id: string;
  title: string;
  slug: string;
  summary?: string | null;

  // Author
  authorId: string;
  authorName?: string | null;
  authorImage?: string | null;

  // Character Setup
  classId?: string | null;
  className?: string | null;
  classIcon?: string | null;
  subclassId?: string | null;
  subclassName?: string | null;
  raceId?: string | null;
  raceName?: string | null;
  backgroundId?: string | null;
  backgroundName?: string | null;
  origin?: string | null;

  // Stats
  abilityScores?: BG3AbilityScores | null;
  skillProficiencies?: string[] | null;

  // Progression
  levelProgression?: BG3LevelProgression[] | null;
  spellRecommendations?: BG3SpellRecommendations | null;
  equipment?: BG3Equipment | null;

  // Guide Content
  raceExplanation?: string | null;
  abilityExplanation?: string | null;
  gameplayTips?: string | null;

  // Metadata
  playstyle?: string | null;
  difficulty?: string | null;
  tags?: string[] | null;
  isMulticlass?: boolean;
  multiclassInfo?: {
    classes: { classId: string; levels: number }[];
  } | null;

  // Status
  isPublic: boolean;
  isVerified: boolean;
  isFeatured: boolean;
  patchVersion?: string | null;
  version: number;
  viewCount: number;

  // Votes
  voteScore: number;
  userVote?: number | null;

  createdAt: Date;
  updatedAt: Date;
}

// Reference data types
export interface BG3ClassOption {
  id: string;
  name: string;
  iconUrl?: string | null;
  hitDie: number;
  spellcasting?: boolean;
  subclasses: BG3SubclassOption[];
}

export interface BG3SubclassOption {
  id: string;
  name: string;
  levelAvailable: number;
}

export interface BG3RaceOption {
  id: string;
  name: string;
  iconUrl?: string | null;
}

export interface BG3BackgroundOption {
  id: string;
  name: string;
  skillProficiencies?: string[] | null;
}

export interface BG3SkillOption {
  id: string;
  name: string;
  ability: string;
}

export interface BG3ReferenceData {
  classes: BG3ClassOption[];
  races: BG3RaceOption[];
  backgrounds: BG3BackgroundOption[];
  skills: BG3SkillOption[];
  origins: string[];
  playstyles: string[];
  difficulties: string[];
}

// Pagination
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
