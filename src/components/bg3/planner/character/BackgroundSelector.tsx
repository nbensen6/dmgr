"use client";

import { useBG3Backgrounds } from "@/lib/hooks/use-bg3-planner";
import { usePlannerStore } from "@/lib/stores/planner-store";

export function BackgroundSelector() {
  const { backgroundId, setBackground } = usePlannerStore();
  const { data, isLoading } = useBG3Backgrounds();

  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-1">
        Background
      </label>
      <select
        value={backgroundId || ""}
        onChange={(e) => setBackground(e.target.value || null)}
        disabled={isLoading}
        className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none disabled:opacity-50"
      >
        <option value="">Select a background...</option>
        {data?.backgrounds.map((bg) => (
          <option key={bg.id} value={bg.id}>
            {bg.name}
          </option>
        ))}
      </select>
    </div>
  );
}
