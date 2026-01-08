"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Search, X, ChevronDown } from "lucide-react";
import type { TFTBuildFilters, TFTBuildSortOption } from "@/types/tft";

// Hardcoded for now - can be fetched from API later
const TFT_TRAITS = [
  "Arcana", "Chrono", "Dragon", "Eldritch", "Frost",
  "Honeymancy", "Portal", "Pyro", "Sugarcraft", "Witchcraft",
  "Bastion", "Blaster", "Hunter", "Incantor", "Mage",
  "Multistriker", "Preserver", "Scholar", "Shapeshifter", "Vanguard", "Warrior"
];

const TFT_PLAYSTYLES = ["reroll", "slowroll", "fastlevel", "standard", "flex"];
const TFT_DIFFICULTIES = ["beginner", "intermediate", "advanced"];

interface BuildFiltersProps {
  filters: TFTBuildFilters;
  sort: TFTBuildSortOption;
  onFiltersChange: (filters: TFTBuildFilters) => void;
  onSortChange: (sort: TFTBuildSortOption) => void;
}

export function BuildFilters({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
}: BuildFiltersProps) {
  const [searchInput, setSearchInput] = useState(filters.search || "");
  const [showTraitDropdown, setShowTraitDropdown] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFiltersChange({ ...filters, search: searchInput || undefined });
  };

  const clearFilters = () => {
    setSearchInput("");
    onFiltersChange({});
  };

  const hasActiveFilters =
    filters.trait ||
    filters.playstyle ||
    filters.difficulty ||
    filters.search;

  return (
    <div className="space-y-4">
      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search comps..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#1a1a24] border border-[#C8AA6E]/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#C8AA6E]/60"
        />
      </form>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-400">Sort:</span>
        <div className="flex gap-1">
          {(["newest", "votes", "views", "updated"] as const).map((s) => (
            <button
              key={s}
              onClick={() => onSortChange(s)}
              className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                sort === s
                  ? "bg-[#C8AA6E]/20 text-[#C8AA6E]"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Row */}
      <div className="flex flex-wrap gap-2">
        {/* Trait Filter */}
        <div className="relative">
          <button
            onClick={() => setShowTraitDropdown(!showTraitDropdown)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm transition-colors ${
              filters.trait
                ? "border-[#C8AA6E]/50 bg-[#C8AA6E]/10 text-[#C8AA6E]"
                : "border-[#C8AA6E]/30 text-gray-400 hover:border-[#C8AA6E]/50"
            }`}
          >
            {filters.trait || "Trait"}
            <ChevronDown className="w-4 h-4" />
          </button>

          {showTraitDropdown && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-[#1a1a24] border border-[#C8AA6E]/30 rounded-lg shadow-xl z-50 max-h-64 overflow-y-auto">
              <button
                onClick={() => {
                  onFiltersChange({ ...filters, trait: undefined });
                  setShowTraitDropdown(false);
                }}
                className="w-full px-3 py-2 text-left text-sm text-gray-400 hover:bg-white/5"
              >
                All Traits
              </button>
              {TFT_TRAITS.map((trait) => (
                <button
                  key={trait}
                  onClick={() => {
                    onFiltersChange({ ...filters, trait: trait.toLowerCase() });
                    setShowTraitDropdown(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-white/5 ${
                    filters.trait === trait.toLowerCase() ? "text-[#C8AA6E]" : "text-white"
                  }`}
                >
                  {trait}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Playstyle Filter */}
        <select
          value={filters.playstyle || ""}
          onChange={(e) =>
            onFiltersChange({ ...filters, playstyle: e.target.value || undefined })
          }
          className="px-3 py-1.5 rounded-lg border border-[#C8AA6E]/30 bg-[#1a1a24] text-sm text-gray-400 focus:outline-none focus:border-[#C8AA6E]/50"
        >
          <option value="">All Playstyles</option>
          {TFT_PLAYSTYLES.map((p) => (
            <option key={p} value={p}>
              {p === "fastlevel" ? "Fast Level" : p === "slowroll" ? "Slow Roll" : p.charAt(0).toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>

        {/* Difficulty Filter */}
        <select
          value={filters.difficulty || ""}
          onChange={(e) =>
            onFiltersChange({ ...filters, difficulty: e.target.value || undefined })
          }
          className="px-3 py-1.5 rounded-lg border border-[#C8AA6E]/30 bg-[#1a1a24] text-sm text-gray-400 focus:outline-none focus:border-[#C8AA6E]/50"
        >
          <option value="">All Difficulties</option>
          {TFT_DIFFICULTIES.map((d) => (
            <option key={d} value={d}>
              {d.charAt(0).toUpperCase() + d.slice(1)}
            </option>
          ))}
        </select>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
