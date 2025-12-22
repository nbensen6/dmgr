"use client";

import { useBG3Races } from "@/lib/hooks/use-bg3-planner";
import { usePlannerStore } from "@/lib/stores/planner-store";

export function RaceSelector() {
  const { raceId, setRace } = usePlannerStore();
  const { data, isLoading } = useBG3Races();

  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-1">
        Race
      </label>
      <select
        value={raceId || ""}
        onChange={(e) => setRace(e.target.value || null)}
        disabled={isLoading}
        className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none disabled:opacity-50"
      >
        <option value="">Select a race...</option>
        {data?.races.map((race) => (
          <option key={race.id} value={race.id}>
            {race.name}
          </option>
        ))}
      </select>
    </div>
  );
}
