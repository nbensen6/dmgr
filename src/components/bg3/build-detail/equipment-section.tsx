"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sword,
  Shield,
  Shirt,
  ChevronDown,
  ChevronUp,
  Crown,
  Hand,
  Footprints,
  CircleDot,
  Gem,
  Wand2,
  Target,
  Scroll,
  Sparkles,
  ExternalLink,
  FlaskConical
} from "lucide-react";
import { useBG3Items } from "@/lib/hooks/use-bg3-planner";
import type { BG3Equipment } from "@/types/bg3";

interface EquipmentSectionProps {
  equipment: BG3Equipment | null | undefined;
}

const RARITY_COLORS: { [key: string]: string } = {
  common: "text-gray-400",
  uncommon: "text-green-400",
  rare: "text-blue-400",
  "very rare": "text-purple-400",
  "very_rare": "text-purple-400",
  legendary: "text-amber-400",
};

// Generate wiki URL from item name
const getWikiUrl = (itemName: string): string => {
  // Handle special cases where item name might have special characters
  const formatted = itemName
    .replace(/['']/g, "'")
    .replace(/ /g, "_")
    .replace(/\(spell\)/gi, "")
    .trim();
  return `https://bg3.wiki/wiki/${encodeURIComponent(formatted)}`;
};

export function EquipmentSection({ equipment }: EquipmentSectionProps) {
  const [activeAct, setActiveAct] = useState<"act1" | "act2" | "act3">("act3");
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const { data: itemsData } = useBG3Items();

  if (!equipment) return null;

  const acts = [
    { id: "act1" as const, label: "Act 1", items: equipment.act1 },
    { id: "act2" as const, label: "Act 2", items: equipment.act2 },
    { id: "act3" as const, label: "Act 3", items: equipment.act3 },
  ].filter((act) => act.items && act.items.length > 0);

  if (acts.length === 0) return null;

  const currentItems = equipment[activeAct] || [];

  const getSlotIcon = (slot: string) => {
    const lowerSlot = slot.toLowerCase();
    // Weapons
    if (lowerSlot.includes("melee") || lowerSlot === "weapon") return <Sword className="w-4 h-4" />;
    if (lowerSlot.includes("ranged") || lowerSlot.includes("bow") || lowerSlot.includes("crossbow")) return <Target className="w-4 h-4" />;
    if (lowerSlot.includes("staff")) return <Wand2 className="w-4 h-4" />;
    if (lowerSlot.includes("offhand") && !lowerSlot.includes("shield")) return <Sword className="w-4 h-4" />;
    // Defense
    if (lowerSlot.includes("shield")) return <Shield className="w-4 h-4" />;
    if (lowerSlot.includes("armor") || lowerSlot.includes("armour")) return <Shirt className="w-4 h-4" />;
    // Accessories
    if (lowerSlot.includes("head") || lowerSlot.includes("helm") || lowerSlot.includes("hat") || lowerSlot.includes("circlet")) return <Crown className="w-4 h-4" />;
    if (lowerSlot.includes("hand") || lowerSlot.includes("glove")) return <Hand className="w-4 h-4" />;
    if (lowerSlot.includes("feet") || lowerSlot.includes("boot") || lowerSlot.includes("shoe")) return <Footprints className="w-4 h-4" />;
    if (lowerSlot.includes("cloak") || lowerSlot.includes("cape") || lowerSlot.includes("mantle")) return <Scroll className="w-4 h-4" />;
    if (lowerSlot.includes("amulet") || lowerSlot.includes("necklace")) return <Gem className="w-4 h-4" />;
    if (lowerSlot.includes("ring")) return <CircleDot className="w-4 h-4" />;
    // Special
    if (lowerSlot.includes("consumable") || lowerSlot.includes("elixir") || lowerSlot.includes("potion")) return <FlaskConical className="w-4 h-4" />;
    if (lowerSlot.includes("special")) return <Sparkles className="w-4 h-4" />;
    // Default
    return <Shirt className="w-4 h-4" />;
  };

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader>
        <CardTitle className="text-xl">Equipment</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Act Tabs */}
        <div className="flex gap-1 mb-4 border-b border-gray-800">
          {acts.map((act) => (
            <button
              key={act.id}
              onClick={() => setActiveAct(act.id)}
              className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                activeAct === act.id
                  ? "text-amber-400"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {act.label}
              {activeAct === act.id && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
              )}
            </button>
          ))}
        </div>

        {/* Equipment Grid */}
        <div className="grid gap-3">
          {currentItems.map((item, index) => {
            // Try to find matching item in database
            const dbItem = itemsData?.items.find(
              (i) => i.name.toLowerCase() === item.itemName.toLowerCase() ||
                     i.name.toLowerCase().replace(/['']/g, "'") === item.itemName.toLowerCase().replace(/['']/g, "'")
            );
            const isExpanded = expandedItems.has(index);
            const rarityColor = dbItem ? RARITY_COLORS[dbItem.rarity] || "text-white" : "text-white";

            return (
              <div
                key={index}
                className="bg-[#0a0a0f] rounded-lg border border-gray-800 overflow-hidden"
              >
                <div className="flex items-start gap-3 p-3">
                  <div className="w-8 h-8 rounded bg-amber-900/30 flex items-center justify-center text-amber-400 flex-shrink-0">
                    {getSlotIcon(item.slot)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 uppercase">{item.slot}</span>
                      {dbItem && (
                        <span className={`text-xs capitalize ${rarityColor}`}>
                          {dbItem.rarity}
                        </span>
                      )}
                    </div>
                    <a
                      href={getWikiUrl(item.itemName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`font-medium ${rarityColor} hover:underline inline-flex items-center gap-1 group`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {item.itemName}
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                    {item.notes && (
                      <p className="text-sm text-gray-400 mt-1">{item.notes}</p>
                    )}
                  </div>
                  {dbItem && dbItem.effects && dbItem.effects.length > 0 && (
                    <button
                      onClick={() => {
                        const newExpanded = new Set(expandedItems);
                        if (isExpanded) {
                          newExpanded.delete(index);
                        } else {
                          newExpanded.add(index);
                        }
                        setExpandedItems(newExpanded);
                      }}
                      className="flex-shrink-0 text-gray-500 hover:text-white p-1 rounded hover:bg-gray-800 transition-colors"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  )}
                </div>

                {isExpanded && dbItem && (
                  <div className="px-3 pb-3 pt-0 border-t border-gray-800 mt-0">
                    {dbItem.description && (
                      <p className="text-sm text-gray-400 mt-2 italic">{dbItem.description}</p>
                    )}
                    {dbItem.effects && dbItem.effects.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {dbItem.effects.map((effect, i) => (
                          <p key={i} className="text-sm text-amber-400/80">• {effect}</p>
                        ))}
                      </div>
                    )}
                    {dbItem.location && (
                      <p className="text-xs text-gray-500 mt-2">📍 {dbItem.location}</p>
                    )}
                    <a
                      href={getWikiUrl(item.itemName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 mt-2"
                    >
                      View on BG3 Wiki <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
