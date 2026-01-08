"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Swords, Crown } from "lucide-react";

interface ItemPriorityProps {
  itemPriority?: string[] | null;
  carryItems?: Record<string, string[]> | null;
}

export function ItemPriority({ itemPriority, carryItems }: ItemPriorityProps) {
  if (!itemPriority?.length && !carryItems) return null;

  return (
    <Card className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Swords className="w-5 h-5 text-[#C8AA6E]" />
          Item Guide
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Component Priority */}
        {itemPriority && itemPriority.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">Component Priority (Carousel)</h4>
            <div className="flex flex-wrap gap-2">
              {itemPriority.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#C8AA6E]/20 text-[#C8AA6E] text-sm flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="px-3 py-1 bg-amber-900/20 text-amber-400 rounded-lg text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Carry Items */}
        {carryItems && Object.keys(carryItems).length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-400 mb-3">Best in Slot Items</h4>
            <div className="space-y-4">
              {Object.entries(carryItems).map(([champion, items]) => (
                <div key={champion} className="flex items-start gap-3">
                  <div className="flex items-center gap-2 min-w-[120px]">
                    <Crown className="w-4 h-4 text-yellow-500" />
                    <span className="font-medium text-white">{champion}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-amber-900/20 text-amber-400 rounded text-sm"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
