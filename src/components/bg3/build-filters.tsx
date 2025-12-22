"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useBG3Reference } from "@/lib/hooks/use-bg3-builds";
import { Search, X, ChevronDown } from "lucide-react";
import type { BG3BuildFilters, BG3BuildSortOption } from "@/types/bg3";

interface BuildFiltersProps {
  filters: BG3BuildFilters;
  sort: BG3BuildSortOption;
  onFiltersChange: (filters: BG3BuildFilters) => void;
  onSortChange: (sort: BG3BuildSortOption) => void;
}

export function BuildFilters({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
}: BuildFiltersProps) {
  const { data: reference } = useBG3Reference();
  const [searchInput, setSearchInput] = useState(filters.search || "");
  const [showClassDropdown, setShowClassDropdown] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFiltersChange({ ...filters, search: searchInput || undefined });
  };

  const clearFilters = () => {
    setSearchInput("");
    onFiltersChange({});
  };

  const hasActiveFilters =
    filters.class ||
    filters.subclass ||
    filters.origin ||
    filters.playstyle ||
    filters.difficulty ||
    filters.search;

  const selectedClass = reference?.classes.find((c) => c.id === filters.class);

  return (
    <div className="space-y-4">
      {/* Search */}
      <form onSubmit={handleSearchSubmit} className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Search builds..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-[#1a1a24] border border-amber-900/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50"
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
                  ? "bg-amber-500/20 text-amber-400"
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
        {/* Class Filter */}
        <div className="relative">
          <button
            onClick={() => setShowClassDropdown(!showClassDropdown)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm transition-colors ${
              filters.class
                ? "border-amber-500/50 bg-amber-500/10 text-amber-400"
                : "border-amber-900/30 text-gray-400 hover:border-amber-500/30"
            }`}
          >
            {selectedClass?.name || "Class"}
            <ChevronDown className="w-4 h-4" />
          </button>

          {showClassDropdown && (
            <div className="absolute top-full left-0 mt-1 w-48 bg-[#1a1a24] border border-amber-900/30 rounded-lg shadow-xl z-50 max-h-64 overflow-y-auto">
              <button
                onClick={() => {
                  onFiltersChange({ ...filters, class: undefined, subclass: undefined });
                  setShowClassDropdown(false);
                }}
                className="w-full px-3 py-2 text-left text-sm text-gray-400 hover:bg-white/5"
              >
                All Classes
              </button>
              {reference?.classes.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => {
                    onFiltersChange({ ...filters, class: cls.id, subclass: undefined });
                    setShowClassDropdown(false);
                  }}
                  className={`w-full px-3 py-2 text-left text-sm hover:bg-white/5 ${
                    filters.class === cls.id ? "text-amber-400" : "text-white"
                  }`}
                >
                  {cls.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Subclass Filter (if class selected) */}
        {selectedClass && selectedClass.subclasses.length > 0 && (
          <select
            value={filters.subclass || ""}
            onChange={(e) =>
              onFiltersChange({ ...filters, subclass: e.target.value || undefined })
            }
            className="px-3 py-1.5 rounded-lg border border-amber-900/30 bg-[#1a1a24] text-sm text-gray-400 focus:outline-none focus:border-amber-500/50"
          >
            <option value="">All Subclasses</option>
            {selectedClass.subclasses.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
        )}

        {/* Origin Filter */}
        <select
          value={filters.origin || ""}
          onChange={(e) =>
            onFiltersChange({ ...filters, origin: e.target.value || undefined })
          }
          className="px-3 py-1.5 rounded-lg border border-amber-900/30 bg-[#1a1a24] text-sm text-gray-400 focus:outline-none focus:border-amber-500/50"
        >
          <option value="">All Origins</option>
          {reference?.origins.map((origin) => (
            <option key={origin} value={origin}>
              {origin}
            </option>
          ))}
        </select>

        {/* Playstyle Filter */}
        <select
          value={filters.playstyle || ""}
          onChange={(e) =>
            onFiltersChange({ ...filters, playstyle: e.target.value || undefined })
          }
          className="px-3 py-1.5 rounded-lg border border-amber-900/30 bg-[#1a1a24] text-sm text-gray-400 focus:outline-none focus:border-amber-500/50"
        >
          <option value="">All Playstyles</option>
          {reference?.playstyles.map((p) => (
            <option key={p} value={p}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </option>
          ))}
        </select>

        {/* Difficulty Filter */}
        <select
          value={filters.difficulty || ""}
          onChange={(e) =>
            onFiltersChange({ ...filters, difficulty: e.target.value || undefined })
          }
          className="px-3 py-1.5 rounded-lg border border-amber-900/30 bg-[#1a1a24] text-sm text-gray-400 focus:outline-none focus:border-amber-500/50"
        >
          <option value="">All Difficulties</option>
          {reference?.difficulties.map((d) => (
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
