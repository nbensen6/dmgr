"use client";

import { useState } from "react";
import { usePlannerStore } from "@/lib/stores/planner-store";
import { useBG3Classes, useBG3Subclasses, useBG3Feats, useBG3Spells } from "@/lib/hooks/use-bg3-planner";
import { X, BookOpen, Sparkles, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SpellSelector } from "./SpellSelector";

interface LevelEditorProps {
  level: number;
  onClose: () => void;
}

// Levels that get ASI/Feat choices
const ASI_LEVELS = [4, 8, 12];

// Spellcasting progression for each class
// Maps class level to max spell slot level
const SPELLCASTING_PROGRESSION: { [key: string]: { [level: number]: number } } = {
  wizard: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 6, 12: 6 },
  sorcerer: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 6, 12: 6 },
  cleric: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 6, 12: 6 },
  druid: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 6, 12: 6 },
  bard: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 6, 12: 6 },
  warlock: { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4, 9: 5, 10: 5, 11: 5, 12: 5 },
  paladin: { 1: 0, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 2, 8: 2, 9: 3, 10: 3, 11: 3, 12: 3 },
  ranger: { 1: 0, 2: 1, 3: 1, 4: 1, 5: 2, 6: 2, 7: 2, 8: 2, 9: 3, 10: 3, 11: 3, 12: 3 },
  // Fighter (Eldritch Knight) and Rogue (Arcane Trickster) get spells at 3rd level
  fighter: { 1: 0, 2: 0, 3: 1, 4: 1, 5: 1, 6: 1, 7: 2, 8: 2, 9: 2, 10: 2, 11: 2, 12: 2 },
  rogue: { 1: 0, 2: 0, 3: 1, 4: 1, 5: 1, 6: 1, 7: 2, 8: 2, 9: 2, 10: 2, 11: 2, 12: 2 },
};

// Generate wiki URL from spell name
const getWikiUrl = (name: string): string => {
  const formatted = name.replace(/['']/g, "'").replace(/ /g, "_").trim();
  return `https://bg3.wiki/wiki/${encodeURIComponent(formatted)}`;
};

export function LevelEditor({ level, onClose }: LevelEditorProps) {
  const { levelProgression, setLevelClass, setLevelSubclass, setLevelFeat, setLevelSpells, setLevelNotes } = usePlannerStore();
  const { data: classesData } = useBG3Classes();
  const currentLevel = levelProgression.find((l) => l.level === level);
  const { data: subclassesData } = useBG3Subclasses(currentLevel?.classId);
  const { data: featsData } = useBG3Feats();
  const [showSpellSelector, setShowSpellSelector] = useState(false);

  const hasASI = ASI_LEVELS.includes(level);

  // Get the class name
  const className = currentLevel?.classId
    ? classesData?.classes.find((c) => c.id === currentLevel.classId)?.name?.toLowerCase()
    : null;

  // Get the class at this level to determine subclass availability
  const getClassLevelCount = (classId: string, upToLevel: number) => {
    return levelProgression
      .filter((l) => l.level <= upToLevel && l.classId === classId)
      .length;
  };

  // Get class level for this specific level
  const classLevelAtThisPoint = currentLevel?.classId
    ? getClassLevelCount(currentLevel.classId, level)
    : 0;

  // Calculate max spell level based on class and class level
  const getMaxSpellLevel = (): number => {
    if (!className) return 0;
    const progression = SPELLCASTING_PROGRESSION[className];
    if (!progression) return 0;
    return progression[classLevelAtThisPoint] || 0;
  };

  const maxSpellLevel = getMaxSpellLevel();
  const canCastSpells = maxSpellLevel > 0;

  // Fetch spells for display
  const { data: spellsData } = useBG3Spells(
    canCastSpells && className ? { class: className, maxLevel: maxSpellLevel } : {}
  );

  // Get spell names for display
  const getSpellName = (spellId: string) => {
    return spellsData?.spells.find((s) => s.id === spellId)?.name || spellId;
  };

  // Subclass is available at level 3 of a class (or level 1 for clerics/warlocks/sorcerers)
  const canChooseSubclass = () => {
    if (!currentLevel?.classId) return false;
    const earlySubclassClasses = ["cleric", "warlock", "sorcerer"];
    const requiredLevel = earlySubclassClasses.includes(className || "") ? 1 : 3;
    return classLevelAtThisPoint >= requiredLevel;
  };

  const handleSelectSpell = (spellId: string) => {
    const currentSpells = currentLevel?.spellsLearned || [];
    if (!currentSpells.includes(spellId)) {
      setLevelSpells(level, [...currentSpells, spellId]);
    }
  };

  const handleRemoveSpell = (spellId: string) => {
    const currentSpells = currentLevel?.spellsLearned || [];
    setLevelSpells(level, currentSpells.filter((s) => s !== spellId));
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

      {/* Spell Selection for Spellcasters */}
      {canCastSpells && className && (
        <div className="border-t border-gray-800 pt-4">
          <div className="flex items-center justify-between mb-2">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-400">
              <BookOpen className="w-4 h-4 text-amber-400" />
              Spells (up to level {maxSpellLevel})
            </label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowSpellSelector(true)}
              className="border-gray-700 hover:border-amber-500 text-xs"
            >
              <Sparkles className="w-3 h-3 mr-1" />
              Select Spells
            </Button>
          </div>

          {/* Display selected spells */}
          {currentLevel?.spellsLearned && currentLevel.spellsLearned.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {currentLevel.spellsLearned.map((spellId) => {
                const spell = spellsData?.spells.find((s) => s.id === spellId);
                return (
                  <div
                    key={spellId}
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0a0a0f] border border-amber-900/30 rounded-lg text-sm"
                  >
                    {spell?.iconUrl ? (
                      <img src={spell.iconUrl} alt={spell.name} className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4 text-amber-400" />
                    )}
                    <span className="text-white">{getSpellName(spellId)}</span>
                    <a
                      href={getWikiUrl(getSpellName(spellId))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-500 hover:text-blue-400"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      onClick={() => handleRemoveSpell(spellId)}
                      className="text-gray-500 hover:text-red-400 ml-1"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-gray-500">No spells selected for this level</p>
          )}
        </div>
      )}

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

      {/* Spell Selector Modal */}
      {showSpellSelector && className && (
        <SpellSelector
          className={className}
          maxSpellLevel={maxSpellLevel}
          selectedSpells={currentLevel?.spellsLearned || []}
          onSelectSpell={handleSelectSpell}
          onRemoveSpell={handleRemoveSpell}
          onClose={() => setShowSpellSelector(false)}
        />
      )}
    </div>
  );
}
