"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sword, Shield, Shirt } from "lucide-react";
import type { BG3Equipment } from "@/types/bg3";

interface EquipmentSectionProps {
  equipment: BG3Equipment | null | undefined;
}

export function EquipmentSection({ equipment }: EquipmentSectionProps) {
  const [activeAct, setActiveAct] = useState<"act1" | "act2" | "act3">("act1");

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
    if (lowerSlot.includes("weapon")) return <Sword className="w-4 h-4" />;
    if (lowerSlot.includes("shield")) return <Shield className="w-4 h-4" />;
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
          {currentItems.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 p-3 bg-[#0a0a0f] rounded-lg border border-gray-800"
            >
              <div className="w-8 h-8 rounded bg-amber-900/30 flex items-center justify-center text-amber-400">
                {getSlotIcon(item.slot)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 uppercase">{item.slot}</span>
                </div>
                <p className="text-white font-medium">{item.itemName}</p>
                {item.notes && (
                  <p className="text-sm text-gray-400 mt-1">{item.notes}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
