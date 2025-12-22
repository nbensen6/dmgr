"use client";

import { usePlannerStore } from "@/lib/stores/planner-store";
import { useBG3Classes, useBG3Subclasses, useBG3Feats } from "@/lib/hooks/use-bg3-planner";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LevelEditorProps {
  level: number;
  onClose: () => void;
}

// Levels that get ASI/Feat choices
const ASI_LEVELS = [4, 8, 12];

export function LevelEditor({ level, onClose }: LevelEditorProps) {
  const { levelProgression, setLevelClass, setLevelSubclass, setLevelFeat, setLevelNotes } = usePlannerStore();
  const { data: classesData } = useBG3Classes();
  const currentLevel = levelProgression.find((l) => l.level === level);
  const { data: subclassesData } = useBG3Subclasses(currentLevel?.classId);
  const { data: featsData } = useBG3Feats();

  const hasASI = ASI_LEVELS.includes(level);

  // Get the class at this level to determine subclass availability
  const getClassLevelCount = (classId: string, upToLevel: number) => {
    return levelProgression
      .filter((l) => l.level <= upToLevel && l.classId === classId)
      .length;
  };

  // Subclass is available at level 3 of a class (or level 1 for clerics/warlocks/sorcerers)
  const canChooseSubclass = () => {
    if (!currentLevel?.classId) return false;
    const classLevelCount = getClassLevelCount(currentLevel.classId, level);
    const className = classesData?.classes.find((c) => c.id === currentLevel.classId)?.name?.toLowerCase();
    const earlySubclassClasses = ["cleric", "warlock", "sorcerer"];
    const requiredLevel = earlySubclassClasses.includes(className || "") ? 1 : 3;
    return classLevelCount >= requiredLevel;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-semibold text-white">Level {level}</h4>
        <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Class Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-1">Class</label>
          <select
            value={currentLevel?.classId || ""}
            onChange={(e) => setLevelClass(level, e.target.value)}
            className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
          >
            <option value="">Select class...</option>
            {classesData?.classes.map((cls) => (
              <option key={cls.id} value={cls.id}>
                {cls.name}
              </option>
            ))}
          </select>
        </div>

        {/* Subclass Selection */}
        {canChooseSubclass() && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Subclass</label>
            <select
              value={currentLevel?.subclassId || ""}
              onChange={(e) => setLevelSubclass(level, e.target.value || undefined)}
              className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="">Select subclass...</option>
              {subclassesData?.subclasses.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {sub.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Feat/ASI Selection */}
        {hasASI && (
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-1">Feat / ASI</label>
            <select
              value={currentLevel?.featId || ""}
              onChange={(e) => setLevelFeat(level, e.target.value || undefined)}
              className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none"
            >
              <option value="">Select feat or +2 ASI...</option>
              <option value="asi-+2">+2 Ability Score Improvement</option>
              <option value="asi-+1+1">+1/+1 Ability Score Improvement</option>
              {featsData?.feats.map((feat) => (
                <option key={feat.id} value={feat.id}>
                  {feat.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">Notes</label>
        <textarea
          value={currentLevel?.notes || ""}
          onChange={(e) => setLevelNotes(level, e.target.value || undefined)}
          placeholder="Add notes for this level..."
          rows={2}
          className="w-full bg-[#0a0a0f] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-amber-500 focus:outline-none resize-none"
        />
      </div>
    </div>
  );
}
