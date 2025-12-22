"use client";

import { useState, useMemo } from "react";
import { X, Search, BookOpen, Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBG3Spells } from "@/lib/hooks/use-bg3-planner";

interface SpellSelectorProps {
  className: string; // e.g., "wizard", "cleric"
  maxSpellLevel: number; // Maximum spell level available at this class level
  selectedSpells: string[];
  onSelectSpell: (spellId: string) => void;
  onRemoveSpell: (spellId: string) => void;
  onClose: () => void;
  maxSpells?: number; // Maximum number of spells that can be selected
}

const SCHOOL_COLORS: { [key: string]: string } = {
  abjuration: "text-blue-400 border-blue-600",
  conjuration: "text-yellow-400 border-yellow-600",
  divination: "text-cyan-400 border-cyan-600",
  enchantment: "text-pink-400 border-pink-600",
  evocation: "text-red-400 border-red-600",
  illusion: "text-purple-400 border-purple-600",
  necromancy: "text-green-400 border-green-600",
  transmutation: "text-orange-400 border-orange-600",
};

const SCHOOL_ICONS: { [key: string]: string } = {
  abjuration: "shield",
  conjuration: "portal",
  divination: "eye",
  enchantment: "heart",
  evocation: "fire",
  illusion: "mask",
  necromancy: "skull",
  transmutation: "wand",
};

// Generate wiki URL from spell name
const getWikiUrl = (spellName: string): string => {
  const formatted = spellName
    .replace(/['']/g, "'")
    .replace(/ /g, "_")
    .trim();
  return `https://bg3.wiki/wiki/${encodeURIComponent(formatted)}`;
};

export function SpellSelector({
  className,
  maxSpellLevel,
  selectedSpells,
  onSelectSpell,
  onRemoveSpell,
  onClose,
  maxSpells,
}: SpellSelectorProps) {
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<number | null>(null);
  const [schoolFilter, setSchoolFilter] = useState<string>("");

  const { data, isLoading } = useBG3Spells({
    class: className.toLowerCase(),
    maxLevel: maxSpellLevel,
  });

  const filteredSpells = useMemo(() => {
    if (!data?.spells) return [];

    return data.spells
      .filter((spell) => {
        // Filter by level
        if (levelFilter !== null && spell.level !== levelFilter) return false;

        // Filter by school
        if (schoolFilter && spell.school !== schoolFilter) return false;

        // Filter by search
        if (search) {
          const searchLower = search.toLowerCase();
          return (
            spell.name.toLowerCase().includes(searchLower) ||
            spell.description?.toLowerCase().includes(searchLower)
          );
        }

        return true;
      })
      .sort((a, b) => {
        // Sort by level, then name
        if (a.level !== b.level) return a.level - b.level;
        return a.name.localeCompare(b.name);
      });
  }, [data?.spells, levelFilter, schoolFilter, search]);

  const isSelected = (spellId: string) => selectedSpells.includes(spellId);
  const canSelectMore = !maxSpells || selectedSpells.length < maxSpells;

  // Get unique schools from available spells
  const availableSchools = useMemo(() => {
    if (!data?.spells) return [];
    const schools = [...new Set(data.spells.map((s) => s.school))];
    return schools.sort();
  }, [data?.spells]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="bg-[#1a1a24] border border-amber-900/30 rounded-lg w-full max-w-3xl max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-lg font-semibold text-white">
                Select Spells
              </h3>
              <p className="text-sm text-gray-400">
                {className} - Up to Level {maxSpellLevel} spells
                {maxSpells && ` (${selectedSpells.length}/${maxSpells})`}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-gray-800 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search spells..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {/* Level filters */}
            <button
              onClick={() => setLevelFilter(null)}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                levelFilter === null
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "border-gray-600 text-gray-400 hover:border-gray-500"
              }`}
            >
              All Levels
            </button>
            {Array.from({ length: maxSpellLevel + 1 }, (_, i) => i).map((level) => (
              <button
                key={level}
                onClick={() => setLevelFilter(level)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                  levelFilter === level
                    ? "bg-amber-600 border-amber-600 text-white"
                    : "border-gray-600 text-gray-400 hover:border-gray-500"
                }`}
              >
                {level === 0 ? "Cantrip" : `Level ${level}`}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSchoolFilter("")}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                !schoolFilter
                  ? "bg-purple-600 border-purple-600 text-white"
                  : "border-gray-600 text-gray-400 hover:border-gray-500"
              }`}
            >
              All Schools
            </button>
            {availableSchools.map((school) => (
              <button
                key={school}
                onClick={() => setSchoolFilter(school)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors capitalize ${
                  schoolFilter === school
                    ? `${SCHOOL_COLORS[school]} bg-opacity-20`
                    : "border-gray-600 text-gray-400 hover:border-gray-500"
                }`}
              >
                {school}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Spells */}
        {selectedSpells.length > 0 && (
          <div className="p-4 border-b border-gray-800 bg-[#0a0a0f]/50">
            <p className="text-xs text-gray-400 mb-2">Selected Spells</p>
            <div className="flex flex-wrap gap-2">
              {selectedSpells.map((spellId) => {
                const spell = data?.spells.find((s) => s.id === spellId);
                return (
                  <span
                    key={spellId}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-amber-600/20 border border-amber-600 rounded text-xs text-amber-400"
                  >
                    {spell?.name || spellId}
                    <button
                      onClick={() => onRemoveSpell(spellId)}
                      className="hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Spells List */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="text-center text-gray-500 py-8">Loading spells...</div>
          ) : filteredSpells.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No spells found for {className}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredSpells.map((spell) => {
                const selected = isSelected(spell.id);
                const schoolColor = SCHOOL_COLORS[spell.school] || "text-gray-400 border-gray-600";

                return (
                  <button
                    key={spell.id}
                    onClick={() => {
                      if (selected) {
                        onRemoveSpell(spell.id);
                      } else if (canSelectMore) {
                        onSelectSpell(spell.id);
                      }
                    }}
                    disabled={!selected && !canSelectMore}
                    className={`w-full flex items-start gap-3 p-3 rounded-lg border transition-colors text-left ${
                      selected
                        ? "bg-amber-600/20 border-amber-600"
                        : `bg-[#0a0a0f] ${schoolColor} hover:bg-gray-900/50`
                    } ${!selected && !canSelectMore ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    {/* Spell Icon */}
                    <div className={`w-10 h-10 rounded flex items-center justify-center ${
                      selected ? "bg-amber-600/30" : "bg-gray-800"
                    }`}>
                      {spell.iconUrl ? (
                        <img
                          src={spell.iconUrl}
                          alt={spell.name}
                          className="w-8 h-8 object-contain"
                        />
                      ) : (
                        <Sparkles className={`w-5 h-5 ${selected ? "text-amber-400" : schoolColor.split(" ")[0]}`} />
                      )}
                    </div>

                    {/* Spell Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${selected ? "text-amber-400" : "text-white"}`}>
                          {spell.name}
                        </span>
                        <a
                          href={getWikiUrl(spell.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-gray-500 hover:text-blue-400"
                        >
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={`text-xs capitalize ${schoolColor.split(" ")[0]}`}>
                          {spell.school}
                        </span>
                        <span className="text-xs text-gray-500">
                          {spell.level === 0 ? "Cantrip" : `Level ${spell.level}`}
                        </span>
                        {spell.concentration && (
                          <span className="text-xs text-yellow-500">Concentration</span>
                        )}
                        {spell.ritual && (
                          <span className="text-xs text-cyan-500">Ritual</span>
                        )}
                      </div>
                      {spell.description && (
                        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                          {spell.description}
                        </p>
                      )}
                    </div>

                    {/* Selection indicator */}
                    <div className="flex-shrink-0">
                      {selected && (
                        <div className="w-5 h-5 rounded-full bg-amber-600 flex items-center justify-center">
                          <span className="text-xs text-white">&#10003;</span>
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800">
          <Button
            onClick={onClose}
            className="w-full bg-amber-600 hover:bg-amber-700 text-white"
          >
            Done ({selectedSpells.length} selected)
          </Button>
        </div>
      </div>
    </div>
  );
}
