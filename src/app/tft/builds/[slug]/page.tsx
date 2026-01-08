"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import {
  BuildHeader,
  TeamComposition,
  AugmentGuide,
  ItemPriority,
  GamePhases,
} from "@/components/tft/build-detail";
import type { TFTBuildDetail } from "@/types/tft";

interface BuildPageProps {
  params: Promise<{ slug: string }>;
}

// Mock data - replace with API call later
const MOCK_BUILDS: Record<string, TFTBuildDetail> = {
  "arcana-xerath-carry": {
    id: "1",
    title: "Arcana Xerath Carry",
    slug: "arcana-xerath-carry",
    summary: "Hyperroll for 3-star Xerath with Arcana vertical. High damage mage comp that dominates mid game and scales into late.",
    authorId: "1",
    authorName: "TFTGamer",
    primaryTrait: "Arcana",
    secondaryTraits: ["Mage", "Incantor"],
    tier: "S",
    playstyle: "reroll",
    difficulty: "intermediate",
    patchVersion: "14.24",
    champions: [
      { name: "Xerath", cost: 2, traits: ["Arcana", "Mage"], items: ["Jeweled Gauntlet", "Giant Slayer", "Hextech Gunblade"], isCarry: true },
      { name: "Ahri", cost: 3, traits: ["Arcana", "Mage"], items: ["Morellonomicon"], isCarry: false },
      { name: "Ziggs", cost: 1, traits: ["Honeymancy", "Incantor"], items: [], isCarry: false },
      { name: "Soraka", cost: 1, traits: ["Sugarcraft", "Mage"], items: [], isCarry: false },
      { name: "Galio", cost: 4, traits: ["Portal", "Vanguard", "Mage"], items: ["Gargoyle Stoneplate", "Warmog's Armor"], isCarry: false },
      { name: "Veigar", cost: 3, traits: ["Honeymancy", "Mage"], items: [], isCarry: false },
      { name: "Taric", cost: 2, traits: ["Portal", "Bastion"], items: ["Redemption"], isCarry: false },
      { name: "Hecarim", cost: 3, traits: ["Arcana", "Bastion", "Multistriker"], items: [], isCarry: false },
    ],
    finalTraits: {
      "Arcana": 4,
      "Mage": 5,
      "Bastion": 2,
      "Portal": 2,
      "Honeymancy": 2,
    },
    augments: {
      early: [
        { name: "Arcana Heart", tier: "silver" },
        { name: "Jeweled Lotus", tier: "gold" },
        { name: "Mage Crest", tier: "silver" },
      ],
      mid: [
        { name: "Arcana Crest", tier: "gold" },
        { name: "Spellsword", tier: "gold" },
        { name: "Blue Battery", tier: "silver" },
      ],
      late: [
        { name: "Arcana Crown", tier: "prismatic" },
        { name: "Mage Crown", tier: "prismatic" },
        { name: "Final Ascension", tier: "prismatic" },
      ],
    },
    itemPriority: ["Rod", "Tear", "Glove", "Sword", "Belt"],
    carryItems: {
      "Xerath": ["Jeweled Gauntlet", "Giant Slayer", "Hextech Gunblade"],
      "Galio": ["Gargoyle Stoneplate", "Warmog's Armor", "Bramble Vest"],
    },
    earlyGame: `Stage 1: Pick up any Arcana or Mage units you see. Xerath is your primary carry, so prioritize getting him early.

Stage 2: Start slow rolling at level 4 once you have 50 gold. Look for Xerath 3-star as your main priority. Keep all Xerath copies on bench.

Key items to slam early: Jeweled Gauntlet (for Xerath) or Morellonomicon (for Ahri as item holder).`,
    midGame: `Stage 3: Continue slow rolling at level 5-6. By now you should have Xerath 2-star minimum. Start looking for Ahri and Hecarim to complete Arcana 3.

Stage 4: Once you hit Xerath 3-star, level up to 7 and start rolling for your supporting cast. Add Galio for frontline and portal synergy.

Positioning: Keep Xerath in the backline corner opposite of the enemy carry. Galio should be your primary frontline tank.`,
    lateGame: `Stage 5+: Level to 8 and add your final units. Look for 2-star upgrades on your 4-cost units.

If you highroll a Xerath 3-star with perfect items, you can go fast 9 and add legendaries like Smolder or Diana for extra damage.

Watch out for assassin comps - reposition Xerath if needed.`,
    positioningTips: `- Xerath: Back corner, away from assassin jump spots
- Galio: Front center to taunt and absorb damage
- Ahri: Back row, offset from Xerath
- Taric: Adjacent to your carries for the armor buff
- Hecarim: Front line, he can dash to backline threats

Against Assassins: Move Xerath to front corner with tanks surrounding him.
Against Blitzcrank: Put a tank unit in the grab spot.`,
    levelingGuide: `Reroll playstyle leveling:
- Level 4 at 2-1 (natural)
- Stay level 4-5, slow roll above 50 gold
- Level 6 at 3-5 or when Xerath 3-star
- Level 7 at 4-1 or 4-2
- Level 8 at 5-1 if healthy`,
    strengthsWeaknesses: `Strengths:
- Very high burst damage
- Strong mid-game spike with Xerath 3
- Good frontline with Galio + Bastion
- Flexible item usage

Weaknesses:
- Requires hitting Xerath 3-star to top 4
- Weak if contested
- Can struggle against MR stacking
- Falls off if you don't hit by stage 4`,
    isPublic: true,
    isVerified: true,
    isFeatured: true,
    version: 1,
    viewCount: 12500,
    voteScore: 234,
    createdAt: new Date("2026-01-05"),
    updatedAt: new Date("2026-01-07"),
  },
  "frost-vertical": {
    id: "2",
    title: "Frost Vertical",
    slug: "frost-vertical",
    summary: "Standard level 8 comp focusing on Frost trait for consistent CC and tankiness. Great for securing top 4.",
    authorId: "2",
    authorName: "ChillPlayer",
    primaryTrait: "Frost",
    secondaryTraits: ["Bastion", "Warrior"],
    tier: "A",
    playstyle: "standard",
    difficulty: "beginner",
    patchVersion: "14.24",
    champions: [
      { name: "Olaf", cost: 4, traits: ["Frost", "Warrior"], items: ["Bloodthirster", "Sterak's Gage", "Quicksilver"], isCarry: true },
      { name: "Swain", cost: 5, traits: ["Frost", "Shapeshifter"], items: ["Hextech Gunblade", "Ionic Spark"], isCarry: true },
      { name: "Twitch", cost: 2, traits: ["Frost", "Hunter"], items: [], isCarry: false },
      { name: "Zilean", cost: 2, traits: ["Frost", "Chrono"], items: [], isCarry: false },
      { name: "Diana", cost: 5, traits: ["Frost", "Bastion"], items: [], isCarry: false },
      { name: "Shen", cost: 3, traits: ["Bastion", "Warrior"], items: ["Warmog's Armor"], isCarry: false },
      { name: "Garen", cost: 1, traits: ["Vanguard", "Warrior"], items: [], isCarry: false },
      { name: "Warwick", cost: 1, traits: ["Frost", "Vanguard"], items: [], isCarry: false },
    ],
    finalTraits: {
      "Frost": 6,
      "Warrior": 3,
      "Bastion": 2,
      "Vanguard": 2,
    },
    augments: {
      early: [
        { name: "Frost Heart", tier: "silver" },
        { name: "Warrior Heart", tier: "silver" },
        { name: "First Aid Kit", tier: "silver" },
      ],
      mid: [
        { name: "Frost Crest", tier: "gold" },
        { name: "Warrior Soul", tier: "gold" },
        { name: "Last Stand", tier: "gold" },
      ],
      late: [
        { name: "Frost Crown", tier: "prismatic" },
        { name: "Radiant Relics", tier: "prismatic" },
        { name: "Phreaky Friday", tier: "prismatic" },
      ],
    },
    itemPriority: ["Sword", "Belt", "Cloak", "Vest", "Bow"],
    carryItems: {
      "Olaf": ["Bloodthirster", "Sterak's Gage", "Quicksilver"],
      "Swain": ["Hextech Gunblade", "Ionic Spark", "Warmog's Armor"],
    },
    earlyGame: `Stage 1-2: Play your strongest board. Look for early Frost units like Warwick, Twitch, Zilean.

Prioritize AD items for Olaf (BF Sword, Belt components). You can use a temporary carry like Warwick or Twitch early.

Don't force the comp too early - play flexibly and transition in Stage 3.`,
    midGame: `Stage 3: Start transitioning to Frost. Get at least Frost 4 online.

Stage 4: Level to 7 at 4-1 and roll down for Olaf. He's your main carry and win condition.

Keep your economy healthy - this is a standard leveling comp, not a reroll comp.`,
    lateGame: `Stage 5: Level to 8 and find Swain + Diana to complete Frost 6.

At level 9, you can add another 5-cost or upgrade to Frost 8 if you find a Frost emblem.

Swain becomes a secondary carry with proper items.`,
    positioningTips: `- Olaf: Front line center, he wants to be hit to stack his ability
- Swain: Second row, he transforms and goes front
- Diana: Front corner, she dashes to backline
- Twitch: Back corner for safety
- Zilean: Back row, near your carries for revive`,
    levelingGuide: `Standard leveling:
- Level 4 at 2-1
- Level 5 at 2-5 or 3-1
- Level 6 at 3-2
- Level 7 at 4-1 (roll for Olaf)
- Level 8 at 4-5 or 5-1
- Level 9 if winstreaking Stage 5`,
    strengthsWeaknesses: `Strengths:
- Very tanky frontline
- Frost CC is consistent
- Easy to play
- Strong at all stages of the game

Weaknesses:
- Needs Olaf to really shine
- Can be outscaled by capped boards
- Weak to true damage and giant slayer
- 5-costs can be hard to find`,
    isPublic: true,
    isVerified: true,
    isFeatured: false,
    version: 1,
    viewCount: 8900,
    voteScore: 189,
    createdAt: new Date("2026-01-03"),
    updatedAt: new Date("2026-01-06"),
  },
};

export default function TFTBuildPage({ params }: BuildPageProps) {
  const { slug } = use(params);

  // Mock data lookup - replace with API call later
  const build = MOCK_BUILDS[slug];

  if (!build) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1510] via-[#0a0a0f] to-[#0f1a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C8AA6E]/5 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <BuildHeader build={build} />

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Team Composition */}
              <TeamComposition
                champions={build.champions}
                finalTraits={build.finalTraits}
              />

              {/* Augment Guide */}
              <AugmentGuide augments={build.augments} />

              {/* Item Priority */}
              <ItemPriority
                itemPriority={build.itemPriority}
                carryItems={build.carryItems}
              />

              {/* Game Phases */}
              <GamePhases
                earlyGame={build.earlyGame}
                midGame={build.midGame}
                lateGame={build.lateGame}
                positioningTips={build.positioningTips}
                levelingGuide={build.levelingGuide}
                strengthsWeaknesses={build.strengthsWeaknesses}
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Build Info Card */}
              <div className="bg-[#1a1a24]/80 backdrop-blur border border-[#C8AA6E]/30 rounded-lg p-4">
                <h3 className="font-medium text-white mb-3">Comp Info</h3>
                <dl className="space-y-2 text-sm">
                  {build.tier && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Tier</dt>
                      <dd className={`font-bold ${
                        build.tier === "S" ? "text-yellow-400" :
                        build.tier === "A" ? "text-green-400" :
                        build.tier === "B" ? "text-blue-400" : "text-gray-400"
                      }`}>{build.tier} Tier</dd>
                    </div>
                  )}
                  {build.difficulty && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Difficulty</dt>
                      <dd className="text-[#C8AA6E] capitalize">{build.difficulty}</dd>
                    </div>
                  )}
                  {build.playstyle && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Playstyle</dt>
                      <dd className="text-[#C8AA6E] capitalize">
                        {build.playstyle === "fastlevel" ? "Fast Level" :
                         build.playstyle === "slowroll" ? "Slow Roll" : build.playstyle}
                      </dd>
                    </div>
                  )}
                  {build.patchVersion && (
                    <div className="flex justify-between">
                      <dt className="text-gray-400">Patch</dt>
                      <dd className="text-white">{build.patchVersion}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Views</dt>
                    <dd className="text-white">{build.viewCount.toLocaleString()}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-400">Updated</dt>
                    <dd className="text-white">
                      {new Date(build.updatedAt).toLocaleDateString()}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Quick Tips */}
              <div className="bg-[#1a1a24]/80 backdrop-blur border border-[#C8AA6E]/30 rounded-lg p-4">
                <h3 className="font-medium text-white mb-3">Quick Tips</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-[#C8AA6E]">•</span>
                    <span>Get your primary carry items first</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C8AA6E]">•</span>
                    <span>Don't force if heavily contested</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C8AA6E]">•</span>
                    <span>Scout and adjust positioning each round</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#C8AA6E]">•</span>
                    <span>Keep at least 50 gold for interest</span>
                  </li>
                </ul>
              </div>

              {/* Primary/Secondary Traits */}
              <div className="bg-[#1a1a24]/80 backdrop-blur border border-[#C8AA6E]/30 rounded-lg p-4">
                <h3 className="font-medium text-white mb-3">Core Traits</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 text-sm bg-[#C8AA6E]/20 text-[#C8AA6E] rounded">
                      {build.primaryTrait}
                    </span>
                    <span className="text-xs text-gray-500">Primary</span>
                  </div>
                  {build.secondaryTraits?.map((trait) => (
                    <div key={trait} className="flex items-center gap-2">
                      <span className="px-2 py-1 text-sm bg-gray-500/20 text-gray-300 rounded">
                        {trait}
                      </span>
                      <span className="text-xs text-gray-500">Secondary</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
