"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { usePlannerStore, type ActiveAct } from "@/lib/stores/planner-store";
import { EquipmentSlot } from "./EquipmentSlot";
import { ItemSelector } from "./ItemSelector";
import { ActTabs } from "./ActTabs";

const EQUIPMENT_SLOTS = [
  { id: "head", label: "Head", row: 0, col: 1 },
  { id: "amulet", label: "Amulet", row: 0, col: 2 },
  { id: "cloak", label: "Cloak", row: 0, col: 3 },
  { id: "armor", label: "Armor", row: 1, col: 0 },
  { id: "hands", label: "Hands", row: 1, col: 1 },
  { id: "ring1", label: "Ring", row: 1, col: 2 },
  { id: "ring2", label: "Ring", row: 1, col: 3 },
  { id: "feet", label: "Feet", row: 2, col: 0 },
  { id: "mainhand", label: "Weapon", row: 2, col: 1 },
  { id: "offhand", label: "Shield/OH", row: 2, col: 2 },
  { id: "ranged", label: "Ranged", row: 2, col: 3 },
];

export function EquipmentPanel() {
  const { equipment, activeAct, setActiveAct, setEquipment } = usePlannerStore();
  const [selectorSlot, setSelectorSlot] = useState<string | null>(null);

  const currentEquipment = equipment[activeAct];

  const handleSlotClick = (slotId: string) => {
    setSelectorSlot(slotId);
  };

  const handleItemSelect = (itemId: string | null) => {
    if (selectorSlot) {
      setEquipment(activeAct, selectorSlot, itemId);
      setSelectorSlot(null);
    }
  };

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Equipment</CardTitle>
          <ActTabs activeAct={activeAct} onActChange={setActiveAct} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {EQUIPMENT_SLOTS.map((slot) => (
            <div
              key={slot.id}
              style={{
                gridRow: slot.row + 1,
                gridColumn: slot.col + 1,
              }}
            >
              <EquipmentSlot
                slotId={slot.id}
                label={slot.label}
                itemId={currentEquipment[slot.id] || null}
                onClick={() => handleSlotClick(slot.id)}
              />
            </div>
          ))}
        </div>

        {selectorSlot && (
          <ItemSelector
            slot={selectorSlot}
            onSelect={handleItemSelect}
            onClose={() => setSelectorSlot(null)}
          />
        )}
      </CardContent>
    </Card>
  );
}
