"use client";

import { useState, Suspense, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { BuildCard } from "@/components/tft/build-card";
import { BuildFilters } from "@/components/tft/build-filters";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import type { TFTBuildFilters, TFTBuildSortOption, TFTBuildListItem } from "@/types/tft";

// Mock data - replace with API call later
const MOCK_BUILDS: TFTBuildListItem[] = [
  {
    id: "1",
    title: "Arcana Xerath Carry",
    slug: "arcana-xerath-carry",
    summary: "Hyperroll for 3-star Xerath with Arcana vertical. High damage mage comp that dominates mid game.",
    primaryTrait: "Arcana",
    secondaryTraits: ["Mage", "Incantor"],
    playstyle: "reroll",
    difficulty: "intermediate",
    tier: "S",
    authorId: "1",
    authorName: "TFTGamer",
    voteScore: 234,
    viewCount: 12500,
    createdAt: new Date("2026-01-05"),
    updatedAt: new Date("2026-01-07"),
  },
  {
    id: "2",
    title: "Frost Vertical",
    slug: "frost-vertical",
    summary: "Standard level 8 comp focusing on Frost trait for consistent CC and tankiness. Great for top 4.",
    primaryTrait: "Frost",
    secondaryTraits: ["Bastion", "Warrior"],
    playstyle: "standard",
    difficulty: "beginner",
    tier: "A",
    authorId: "2",
    authorName: "ChillPlayer",
    voteScore: 189,
    viewCount: 8900,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-06"),
  },
  {
    id: "3",
    title: "Dragon Reroll",
    slug: "dragon-reroll",
    summary: "Slow roll at level 6 for 3-star dragons. Extremely strong when you hit but requires good econ.",
    primaryTrait: "Dragon",
    secondaryTraits: ["Shapeshifter"],
    playstyle: "slowroll",
    difficulty: "advanced",
    tier: "A",
    authorId: "3",
    authorName: "DragonMaster",
    voteScore: 156,
    viewCount: 7200,
    createdAt: new Date("2026-01-02"),
    updatedAt: new Date("2026-01-05"),
  },
  {
    id: "4",
    title: "Honeymancy Fast 9",
    slug: "honeymancy-fast-9",
    summary: "Greed for level 9 and slam 5-cost carries. Honeymancy provides sustain through the mid game.",
    primaryTrait: "Honeymancy",
    secondaryTraits: ["Preserver", "Scholar"],
    playstyle: "fastlevel",
    difficulty: "advanced",
    tier: "S",
    authorId: "4",
    authorName: "EconKing",
    voteScore: 298,
    viewCount: 15600,
    createdAt: new Date("2026-01-01"),
    updatedAt: new Date("2026-01-07"),
  },
  {
    id: "5",
    title: "Witchcraft Reroll",
    slug: "witchcraft-reroll",
    summary: "Hyperroll comp that spikes hard at 3-star. Great damage and utility from Witchcraft debuffs.",
    primaryTrait: "Witchcraft",
    secondaryTraits: ["Mage"],
    playstyle: "reroll",
    difficulty: "intermediate",
    tier: "B",
    authorId: "5",
    authorName: "WitchFan",
    voteScore: 87,
    viewCount: 4300,
    createdAt: new Date("2025-12-28"),
    updatedAt: new Date("2026-01-04"),
  },
  {
    id: "6",
    title: "Eldritch Flex",
    slug: "eldritch-flex",
    summary: "Flexible comp that can pivot based on items. Eldritch provides scaling damage for late game.",
    primaryTrait: "Eldritch",
    secondaryTraits: ["Hunter", "Multistriker"],
    playstyle: "flex",
    difficulty: "advanced",
    tier: "A",
    authorId: "6",
    authorName: "FlexGod",
    voteScore: 145,
    viewCount: 6800,
    createdAt: new Date("2025-12-25"),
    updatedAt: new Date("2026-01-03"),
  },
  {
    id: "7",
    title: "Portal Assassins",
    slug: "portal-assassins",
    summary: "Backline access comp with Portal mobility. Delete enemy carries before they can cast.",
    primaryTrait: "Portal",
    secondaryTraits: ["Multistriker"],
    playstyle: "standard",
    difficulty: "intermediate",
    tier: "B",
    authorId: "7",
    authorName: "ShadowStrike",
    voteScore: 92,
    viewCount: 5100,
    createdAt: new Date("2025-12-22"),
    updatedAt: new Date("2026-01-02"),
  },
  {
    id: "8",
    title: "Pyro Blasters",
    slug: "pyro-blasters",
    summary: "Aggressive comp that burns through frontlines. Stack attack speed items on your carry.",
    primaryTrait: "Pyro",
    secondaryTraits: ["Blaster"],
    playstyle: "standard",
    difficulty: "beginner",
    tier: "A",
    authorId: "8",
    authorName: "BurnItDown",
    voteScore: 167,
    viewCount: 7800,
    createdAt: new Date("2025-12-20"),
    updatedAt: new Date("2026-01-01"),
  },
  {
    id: "9",
    title: "Sugarcraft Reroll",
    slug: "sugarcraft-reroll",
    summary: "Sweet and deadly reroll comp. 3-star units with Sugarcraft buffs are nearly unstoppable.",
    primaryTrait: "Sugarcraft",
    secondaryTraits: ["Preserver"],
    playstyle: "reroll",
    difficulty: "intermediate",
    tier: "S",
    authorId: "9",
    authorName: "SweetTooth",
    voteScore: 256,
    viewCount: 13200,
    createdAt: new Date("2025-12-18"),
    updatedAt: new Date("2026-01-06"),
  },
  {
    id: "10",
    title: "Chrono Mages",
    slug: "chrono-mages",
    summary: "Time manipulation comp with rapid spell casts. Chrono accelerates your team's damage output.",
    primaryTrait: "Chrono",
    secondaryTraits: ["Mage", "Scholar"],
    playstyle: "standard",
    difficulty: "beginner",
    tier: "B",
    authorId: "10",
    authorName: "TimeLord",
    voteScore: 78,
    viewCount: 3900,
    createdAt: new Date("2025-12-15"),
    updatedAt: new Date("2025-12-30"),
  },
  {
    id: "11",
    title: "Bastion Wall",
    slug: "bastion-wall",
    summary: "Ultra-tanky frontline that never dies. Pair with backline carries for a balanced comp.",
    primaryTrait: "Bastion",
    secondaryTraits: ["Vanguard", "Warrior"],
    playstyle: "slowroll",
    difficulty: "beginner",
    tier: "B",
    authorId: "11",
    authorName: "TankMain",
    voteScore: 65,
    viewCount: 2800,
    createdAt: new Date("2025-12-12"),
    updatedAt: new Date("2025-12-28"),
  },
  {
    id: "12",
    title: "Hunter's Mark",
    slug: "hunters-mark",
    summary: "Execute comp that shreds high HP targets. Hunters gain bonus damage to marked enemies.",
    primaryTrait: "Hunter",
    secondaryTraits: ["Frost"],
    playstyle: "standard",
    difficulty: "intermediate",
    tier: "A",
    authorId: "12",
    authorName: "HeadShot",
    voteScore: 134,
    viewCount: 6100,
    createdAt: new Date("2025-12-10"),
    updatedAt: new Date("2025-12-27"),
  },
];

function TFTBuildsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse initial filters from URL
  const initialFilters: TFTBuildFilters = {
    trait: searchParams.get("trait") || undefined,
    playstyle: searchParams.get("playstyle") || undefined,
    difficulty: searchParams.get("difficulty") || undefined,
    search: searchParams.get("search") || undefined,
  };

  const initialSort = (searchParams.get("sort") as TFTBuildSortOption) || "newest";
  const initialPage = parseInt(searchParams.get("page") || "1");

  const [filters, setFilters] = useState<TFTBuildFilters>(initialFilters);
  const [sort, setSort] = useState<TFTBuildSortOption>(initialSort);
  const [page, setPage] = useState(initialPage);

  const pageSize = 12;

  // Filter and sort mock data
  const filteredBuilds = useMemo(() => {
    let result = [...MOCK_BUILDS];

    // Apply filters
    if (filters.trait) {
      result = result.filter(
        (b) =>
          b.primaryTrait?.toLowerCase() === filters.trait ||
          b.secondaryTraits?.some((t) => t.toLowerCase() === filters.trait)
      );
    }
    if (filters.playstyle) {
      result = result.filter((b) => b.playstyle === filters.playstyle);
    }
    if (filters.difficulty) {
      result = result.filter((b) => b.difficulty === filters.difficulty);
    }
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(searchLower) ||
          b.summary?.toLowerCase().includes(searchLower) ||
          b.primaryTrait?.toLowerCase().includes(searchLower)
      );
    }

    // Apply sort
    switch (sort) {
      case "newest":
        result.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
        break;
      case "updated":
        result.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());
        break;
      case "votes":
        result.sort((a, b) => b.voteScore - a.voteScore);
        break;
      case "views":
        result.sort((a, b) => b.viewCount - a.viewCount);
        break;
    }

    return result;
  }, [filters, sort]);

  // Paginate
  const totalPages = Math.ceil(filteredBuilds.length / pageSize);
  const paginatedBuilds = filteredBuilds.slice((page - 1) * pageSize, page * pageSize);

  // Update URL when filters change
  const updateUrl = (newFilters: TFTBuildFilters, newSort: TFTBuildSortOption, newPage: number) => {
    const params = new URLSearchParams();
    if (newFilters.trait) params.set("trait", newFilters.trait);
    if (newFilters.playstyle) params.set("playstyle", newFilters.playstyle);
    if (newFilters.difficulty) params.set("difficulty", newFilters.difficulty);
    if (newFilters.search) params.set("search", newFilters.search);
    if (newSort !== "newest") params.set("sort", newSort);
    if (newPage > 1) params.set("page", newPage.toString());

    const queryString = params.toString();
    router.push(`/tft/builds${queryString ? `?${queryString}` : ""}`);
  };

  const handleFiltersChange = (newFilters: TFTBuildFilters) => {
    setFilters(newFilters);
    setPage(1);
    updateUrl(newFilters, sort, 1);
  };

  const handleSortChange = (newSort: TFTBuildSortOption) => {
    setSort(newSort);
    setPage(1);
    updateUrl(filters, newSort, 1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    updateUrl(filters, sort, newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1510] via-[#0a0a0f] to-[#0f1a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C8AA6E]/5 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/tft"
              className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to TFT
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              TFT Team Comps
            </h1>
            <p className="text-gray-400">
              Discover the best team compositions for climbing ranked
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <BuildFilters
              filters={filters}
              sort={sort}
              onFiltersChange={handleFiltersChange}
              onSortChange={handleSortChange}
            />
          </div>

          {/* Empty State */}
          {paginatedBuilds.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-400 mb-4">No comps found matching your criteria</p>
              <Button variant="outline" onClick={() => handleFiltersChange({})}>
                Clear Filters
              </Button>
            </div>
          )}

          {/* Builds Grid */}
          {paginatedBuilds.length > 0 && (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {paginatedBuilds.map((build) => (
                  <BuildCard key={build.id} build={build} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>
                  <span className="px-4 text-gray-400">
                    Page {page} of {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === totalPages}
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TFTBuildsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[#C8AA6E] animate-spin" />
        </div>
      }
    >
      <TFTBuildsContent />
    </Suspense>
  );
}
