"use client";

import { useState, useMemo } from "react";
import { X, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBG3Items } from "@/lib/hooks/use-bg3-planner";
import { usePlannerStore } from "@/lib/stores/planner-store";

interface ItemSelectorProps {
  slot: string;
  onSelect: (itemId: string | null) => void;
  onClose: () => void;
}

// Map equipment slot IDs to database slot values
const SLOT_TO_DB_SLOT: { [key: string]: string[] } = {
  head: ["head"],
  amulet: ["amulet"],
  cloak: ["cloak"],
  armor: ["body"],
  hands: ["hands"],
  ring1: ["ring"],
  ring2: ["ring"],
  feet: ["feet"],
  mainhand: ["mainhand", "weapon"],
  offhand: ["offhand", "shield"],
  ranged: ["ranged"],
};

const RARITY_ORDER = ["common", "uncommon", "rare", "very rare", "legendary"];
const RARITY_COLORS: { [key: string]: string } = {
  common: "text-gray-400 border-gray-600",
  uncommon: "text-green-400 border-green-600",
  rare: "text-blue-400 border-blue-600",
  "very rare": "text-purple-400 border-purple-600",
  legendary: "text-amber-400 border-amber-600",
};

export function ItemSelector({ slot, onSelect, onClose }: ItemSelectorProps) {
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState<string>("");
  const { activeAct } = usePlannerStore();

  const dbSlots = SLOT_TO_DB_SLOT[slot] || [];
  const { data, isLoading } = useBG3Items();

  const filteredItems = useMemo(() => {
    if (!data?.items) return [];

    return data.items
      .filter((item) => {
        // Filter by slot
        if (dbSlots.length > 0 && item.slot && !dbSlots.includes(item.slot)) return false;

        // Filter by rarity
        if (rarityFilter && item.rarity !== rarityFilter) return false;

        // Filter by act (show items from current act or earlier)
        const actNum = parseInt(activeAct.replace("act", ""));
        if (item.act && item.act > actNum) return false;

        // Filter by search
        if (search) {
          const searchLower = search.toLowerCase();
          return (
            item.name.toLowerCase().includes(searchLower) ||
            item.description?.toLowerCase().includes(searchLower) ||
            item.effects?.some((e) => e.toLowerCase().includes(searchLower))
          );
        }

        return true;
      })
      .sort((a, b) => {
        // Sort by rarity (legendary first), then name
        const rarityA = RARITY_ORDER.indexOf(a.rarity);
        const rarityB = RARITY_ORDER.indexOf(b.rarity);
        if (rarityA !== rarityB) return rarityB - rarityA;
        return a.name.localeCompare(b.name);
      });
  }, [data?.items, slotTypes, rarityFilter, activeAct, search]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80">
      <div className="bg-[#1a1a24] border border-amber-900/30 rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          <h3 className="text-lg font-semibold text-white">
            Select {slot.replace(/[0-9]/g, "")} Item
          </h3>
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
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setRarityFilter("")}
              className={`px-3 py-1 text-xs rounded-full border transition-colors ${
                !rarityFilter
                  ? "bg-amber-600 border-amber-600 text-white"
                  : "border-gray-600 text-gray-400 hover:border-gray-500"
              }`}
            >
              All
            </button>
            {RARITY_ORDER.map((rarity) => (
              <button
                key={rarity}
                onClick={() => setRarityFilter(rarity)}
                className={`px-3 py-1 text-xs rounded-full border transition-colors capitalize ${
                  rarityFilter === rarity
                    ? `${RARITY_COLORS[rarity]} bg-opacity-20`
                    : "border-gray-600 text-gray-400 hover:border-gray-500"
                }`}
              >
                {rarity}
              </button>
            ))}
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="text-center text-gray-500 py-8">Loading items...</div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center text-gray-500 py-8">No items found</div>
          ) : (
            <div className="space-y-2">
              {/* Clear option */}
              <button
                onClick={() => onSelect(null)}
                className="w-full flex items-center gap-3 p-3 rounded-lg bg-[#0a0a0f] border border-gray-700 hover:border-red-600 transition-colors group"
              >
                <div className="w-10 h-10 rounded flex items-center justify-center bg-red-900/20">
                  <Trash2 className="w-5 h-5 text-red-400" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium text-red-400">Clear Slot</div>
                  <div className="text-xs text-gray-500">Remove equipped item</div>
                </div>
              </button>

              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg bg-[#0a0a0f] border transition-colors text-left ${RARITY_COLORS[item.rarity]} hover:bg-gray-900/50`}
                >
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${RARITY_COLORS[item.rarity].split(" ")[0]}`}>
                      {item.name}
                    </div>
                    {item.description && (
                      <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                        {item.description}
                      </div>
                    )}
                    {item.effects && item.effects.length > 0 && (
                      <div className="mt-2 space-y-0.5">
                        {item.effects.slice(0, 3).map((effect, i) => (
                          <div key={i} className="text-xs text-amber-400/80">
                            • {effect}
                          </div>
                        ))}
                        {item.effects.length > 3 && (
                          <div className="text-xs text-gray-500">
                            +{item.effects.length - 3} more effects
                          </div>
                        )}
                      </div>
                    )}
                    {item.location && (
                      <div className="text-xs text-gray-600 mt-1">
                        📍 {item.location}
                      </div>
                    )}
                  </div>
                  {item.act && (
                    <div className="text-xs text-gray-500 shrink-0">
                      Act {item.act}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
