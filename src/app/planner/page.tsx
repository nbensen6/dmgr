"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Maximize2, ZoomIn, ZoomOut, RotateCcw } from "lucide-react";

export default function PlannerPage() {
  return (
    <div className="h-[calc(100vh-3.5rem)] flex">
      {/* Skill Tree Area */}
      <div className="flex-1 relative bg-[#303462] border-r border-[#64344D]">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[#64344D] flex items-center justify-center">
              <Maximize2 className="w-12 h-12 text-[#85EFF7]" />
            </div>
            <h2 className="text-xl font-semibold text-gray-400 mb-2">Skill Tree</h2>
            <p className="text-gray-500 max-w-xs">
              Interactive POE2 skill tree coming soon
            </p>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          <Button variant="secondary" size="icon">
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon">
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="secondary" size="icon">
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Sidebar */}
      <div className="w-80 flex flex-col bg-[#2D2437] overflow-y-auto">
        {/* Class Selection */}
        <div className="p-4 border-b border-[#64344D]">
          <h3 className="text-sm font-medium text-gray-400 mb-3">Class</h3>
          <select className="w-full bg-[#303462] border border-[#64344D] rounded-lg px-3 py-2 text-sm">
            <option>Select a class...</option>
            <option>Warrior</option>
            <option>Ranger</option>
            <option>Witch</option>
            <option>Mercenary</option>
            <option>Monk</option>
            <option>Sorceress</option>
          </select>
        </div>

        {/* Stats */}
        <Card className="m-4 bg-[#303462]/50 border-[#64344D]">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Stats</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Life</span>
              <span className="text-[#C02B37]">0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Mana</span>
              <span className="text-blue-400">0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Energy Shield</span>
              <span className="text-[#85EFF7]">0</span>
            </div>
          </CardContent>
        </Card>

        {/* Gear Slots */}
        <div className="p-4 border-t border-[#64344D]">
          <h3 className="text-sm font-medium text-gray-400 mb-3">Gear</h3>
          <div className="grid grid-cols-3 gap-2">
            {["Helm", "Amulet", "Weapon", "Body", "Ring", "Off-hand", "Gloves", "Belt", "Boots"].map((slot) => (
              <div
                key={slot}
                className="aspect-square bg-[#303462] border border-[#64344D] rounded-lg flex items-center justify-center text-xs text-gray-500 hover:border-[#85EFF7] cursor-pointer transition-colors"
              >
                {slot}
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-auto p-4 border-t border-[#64344D] space-y-2">
          <Button className="w-full" variant="primary">
            Save Build
          </Button>
          <Button className="w-full" variant="outline">
            Export Code
          </Button>
        </div>
      </div>
    </div>
  );
}
