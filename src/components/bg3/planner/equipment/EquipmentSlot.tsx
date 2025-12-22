"use client";

import { useBG3Items } from "@/lib/hooks/use-bg3-planner";
import { Package } from "lucide-react";

interface EquipmentSlotProps {
  slotId: string;
  label: string;
  itemId: string | null;
  onClick: () => void;
}

const RARITY_COLORS: { [key: string]: string } = {
  common: "border-gray-600 hover:border-gray-500",
  uncommon: "border-green-700 hover:border-green-600",
  rare: "border-blue-600 hover:border-blue-500",
  "very rare": "border-purple-600 hover:border-purple-500",
  legendary: "border-amber-600 hover:border-amber-500",
};

export function EquipmentSlot({ slotId, label, itemId, onClick }: EquipmentSlotProps) {
  const { data } = useBG3Items();
  const item = itemId ? data?.items.find((i) => i.id === itemId) : null;

  const borderColor = item ? RARITY_COLORS[item.rarity] || RARITY_COLORS.common : "border-gray-700 hover:border-amber-600";

  return (
    <button
      onClick={onClick}
      className={`w-full aspect-square bg-[#0a0a0f] border-2 ${borderColor} rounded-lg flex flex-col items-center justify-center gap-1 transition-colors group`}
    >
      {item ? (
        <>
          <div className="text-2xl">
            {getSlotIcon(slotId)}
          </div>
          <div className="text-[10px] text-center text-gray-300 px-1 truncate w-full">
            {item.name}
          </div>
        </>
      ) : (
        <>
          <Package className="w-6 h-6 text-gray-600 group-hover:text-gray-400" />
          <div className="text-[10px] text-gray-600 group-hover:text-gray-400">
            {label}
          </div>
        </>
      )}
    </button>
  );
}

function getSlotIcon(slot: string): string {
  const icons: { [key: string]: string } = {
    head: "🪖",
    amulet: "📿",
    cloak: "🧣",
    armor: "🎽",
    hands: "🧤",
    ring1: "💍",
    ring2: "💍",
    feet: "👢",
    mainhand: "⚔️",
    offhand: "🛡️",
    ranged: "🏹",
  };
  return icons[slot] || "📦";
}
