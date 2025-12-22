// Auto-generated BG3 builds imported from bg3-builds-site
// Generated on: 2025-12-22T12:32:54.387Z

import type { NewBG3Build } from "../schema";

export const IMPORTED_BG3_BUILDS: Omit<NewBG3Build, "authorId">[] = [
  {
    "id": "giant-barbarian",
    "title": "Giant Barbarian",
    "slug": "giant-barbarian",
    "summary": "Thrown DPS build featuring Nyrulna, Viconia's Walking Fortress, Boots of the Giants.",
    "classId": "barbarian",
    "subclassId": "berserker",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 17,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Barbarian 1",
        "notes": "Rage (+2 damage), Unarmored Defense"
      },
      {
        "level": 2,
        "class": "Barbarian 2",
        "notes": "Reckless Attack (advantage), Danger Sense"
      },
      {
        "level": 3,
        "class": "Barbarian 3",
        "notes": "Giant Instinct subclass. Elemental Cleaver (throw ANY weapon!)"
      },
      {
        "level": 4,
        "class": "Barbarian 4",
        "notes": "Feat: Tavern Brawler (doubles STR mod on throws!)"
      },
      {
        "level": 5,
        "class": "Barbarian 5",
        "notes": "Extra Attack, Fast Movement"
      },
      {
        "level": 6,
        "class": "Barbarian 6",
        "notes": "Giant's Rage (bonus action +1d6 weapon damage + AOE)"
      },
      {
        "level": 7,
        "class": "Barbarian 7",
        "notes": "Feral Instinct (advantage on initiative)"
      },
      {
        "level": 8,
        "class": "Barbarian 8",
        "notes": "Feat: Alert (+5 initiative) or +2 STR"
      },
      {
        "level": 9,
        "class": "Barbarian 9",
        "notes": "Brutal Critical (+1 damage die on crits)"
      },
      {
        "level": 10,
        "class": "Barbarian 10",
        "notes": "Giant's Strike (2d12 damage + Topple = knock prone!)"
      },
      {
        "level": 11,
        "class": "Barbarian 11",
        "notes": "Relentless Rage (stay up on CON save)"
      },
      {
        "level": 12,
        "class": "Barbarian 12",
        "notes": "Feat: Great Weapon Master or Sentinel"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Melee Weapon", "itemName": "Returning Pike", "notes": "Early thrown weapon from Goblin Camp" },
        { "slot": "Ranged", "itemName": "Javelin +1", "notes": "Any +1 throwing weapon works" },
        { "slot": "Armor", "itemName": "Leather Armour", "notes": "Go unarmored for Unarmored Defense" },
        { "slot": "Helmet", "itemName": "Haste Helm", "notes": "Blighted Village - momentum at combat start" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to target saves" },
        { "slot": "Boots", "itemName": "Boots of Speed", "notes": "Grymforge - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement on hit" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "+1 AC and saves" }
      ],
      "act2": [
        { "slot": "Melee Weapon", "itemName": "Nyrulna", "notes": "Circus of Last Days - legendary trident" },
        { "slot": "Shield", "itemName": "Shield of Devotion", "notes": "Last Light Inn - Aid spell" },
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Grymforge - crit immunity" },
        { "slot": "Helmet", "itemName": "Helmet of Arcane Acuity", "notes": "Moonrise - stacks on weapon hits" },
        { "slot": "Gloves", "itemName": "Gauntlets of Hill Giant Strength", "notes": "If available from vendor" },
        { "slot": "Boots", "itemName": "Linebreaker Boots", "notes": "Moonrise - Wrath on Dash" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Vulnerability to next attack" },
        { "slot": "Ring 1", "itemName": "Ring of Free Action", "notes": "Moonrise - can't be restrained" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Extra acid damage" }
      ],
      "act3": [
        { "slot": "Melee Weapon", "itemName": "Nyrulna", "notes": "Legendary thrown trident - returns and explodes" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "House of Hope - Reflective Shell" },
        { "slot": "Armor", "itemName": "Vest of Soul Rejuvenation", "notes": "Heals on enemy failed saves" },
        { "slot": "Helmet", "itemName": "Bonespike Helmet", "notes": "Bone Collector - unarmored bonus" },
        { "slot": "Gloves", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1d6 fire damage" },
        { "slot": "Boots", "itemName": "Boots of the Giants", "notes": "Giant's endurance" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Attackers have disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Ring of Flinging", "notes": "Extra throwing damage" },
        { "slot": "Ring 2", "itemName": "Snow Burst Ring", "notes": "Cold damage on hit" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "hybrid",
    "difficulty": "intermediate",
    "tags": [
      "Thrown DPS",
      "Helldusk"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "barbarian",
          "levels": 6
        },
        {
          "classId": "fighter",
          "levels": 4
        },
        {
          "classId": "rogue",
          "levels": 2
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "ice-sorcerer",
    "title": "Ice Sorcerer",
    "slug": "ice-sorcerer",
    "summary": "Phenomenal AOE damage dealer with incredible crowd control • Freeze enemies solid, make them slip and miss their turns • Ray of Frost machine gun = economical ice cannon • Cone of Cold = devastating ice shotgun blast",
    "classId": "sorcerer",
    "subclassId": "draconic-bloodline",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 17
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Sorcerer 1",
        "notes": "Draconic Bloodline (White). Cantrips: Ray of Frost + 1 other"
      },
      {
        "level": 2,
        "class": "Sorcerer 2",
        "notes": "Metamagic: Twinned Spell, Quicken Spell"
      },
      {
        "level": 3,
        "class": "Sorcerer 3",
        "notes": "Spells: Hold Person, Mirror Image"
      },
      {
        "level": 4,
        "class": "Sorcerer 4",
        "notes": "Feat: +2 CHA (18)"
      },
      {
        "level": 5,
        "class": "Sorcerer 5",
        "notes": "Spells: Haste, Counterspell"
      },
      {
        "level": 6,
        "class": "Sorcerer 6",
        "notes": "Elemental Affinity: +CHA to cold damage!"
      },
      {
        "level": 7,
        "class": "Sorcerer 7",
        "notes": "Spell: Ice Storm"
      },
      {
        "level": 8,
        "class": "Sorcerer 8",
        "notes": "Feat: +2 CHA (20)"
      },
      {
        "level": 9,
        "class": "Sorcerer 9",
        "notes": "Spells: Cone of Cold, Hold Monster"
      },
      {
        "level": 10,
        "class": "Sorcerer 10",
        "notes": "Metamagic: Heightened Spell. Ray of Frost = 3d8"
      },
      {
        "level": 11,
        "class": "Sorcerer 11",
        "notes": "Spell: Chain Lightning (from scroll)"
      },
      {
        "level": 12,
        "class": "Sorcerer 12",
        "notes": "Feat: Alert or War Caster"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Mourning Frost", "notes": "Combine 3 parts in Underdark/Grymforge - essential for cold builds" },
        { "slot": "Armor", "itemName": "The Protecty Sparkswall", "notes": "Grymforge - lightning resistance and temp HP" },
        { "slot": "Helmet", "itemName": "Circlet of Blasting", "notes": "Underdark - Scorching Ray 1/day" },
        { "slot": "Gloves", "itemName": "Gloves of Missile Snaring", "notes": "Grymforge - reduce ranged damage" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Underdark - Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Various - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - free Misty Step" },
        { "slot": "Ring 1", "itemName": "Ring of Absolute Force", "notes": "Shattered Sanctum - Thunderwave" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - bonus movement on hit" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Mourning Frost", "notes": "+1 cold damage, Frostbite spell" },
        { "slot": "Armor", "itemName": "Potent Robe", "notes": "Last Light Inn - CHA to cantrip damage" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "Moonrise - +2 Spell Save DC and Attack" },
        { "slot": "Gloves", "itemName": "Gloves of Battlemage's Power", "notes": "Moonrise - Arcane Acuity on spell hits" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Moonrise - vulnerability on attacks" },
        { "slot": "Ring 1", "itemName": "Callous Glow Ring", "notes": "Moonrise - extra Radiant to Illuminated" },
        { "slot": "Ring 2", "itemName": "Ring of Mental Inhibition", "notes": "Moonrise - Mental Fatigue on failed saves" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Mourning Frost", "notes": "Essential cold damage staff" },
        { "slot": "Armor", "itemName": "Potent Robe", "notes": "+CHA to cantrip damage, temp HP" },
        { "slot": "Helmet", "itemName": "Birthright", "notes": "Sorcerous Sundries - +2 CHA" },
        { "slot": "Gloves", "itemName": "Quickspell Gloves", "notes": "Sorcerous Sundries - cantrip as bonus action" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of the Weave", "notes": "Sorcerous Sundries - +1 Spell Save DC, absorb magic" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Callous Glow Ring", "notes": "Extra Radiant to Illuminated enemies" },
        { "slot": "Ring 2", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit after kill" }
      ]
    },
    "gameplayTips": "Phenomenal AOE damage dealer with incredible crowd control • Freeze enemies solid, make them slip and miss their turns • Ray of Frost machine gun = economical ice cannon • Cone of Cold = devastating ice shotgun blast",
    "playstyle": "caster",
    "difficulty": "intermediate",
    "tags": [
      "AOE Caster",
      "Critical Hits"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "stealth-archer",
    "title": "Stealth Archer",
    "slug": "stealth-archer",
    "summary": "The STRONGEST build for solo Honor Mode — can clear without taking a single hit • Online from level 3 with two attacks and +3 initiative • 50-100 damage in Act 1, three-digit nova in Act 2, four-digit nova in Act 3 • Darkness + Hide = complete invulnerability (enemies skip their turns) • No long resting required — perfect for challenge runs",
    "classId": "ranger",
    "subclassId": "gloom-stalker",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 14,
      "intelligence": 8,
      "wisdom": 16,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Ranger 1",
        "notes": "Favoured Enemy: Ranger Knight (Heavy Armor!). Natural Explorer: Urban Tracker (Sleight of Hand) or Wasteland Wanderer Fire"
      },
      {
        "level": 2,
        "class": "Ranger 2",
        "notes": "Fighting Style: Archery (+2 hit). Spells: Enhanced Leap (triple jump!), Longstrider (+3m movement)"
      },
      {
        "level": 3,
        "class": "Ranger 3",
        "notes": "Gloom Stalker: Dread Ambusher (+3 initiative, extra 1d8 attack turn 1, BONUS ACTION HIDE). Free spell: Disguise Self"
      },
      {
        "level": 4,
        "class": "Ranger 4",
        "notes": "Feat: Sharpshooter (+10 damage, -5 hit). Use Risky Ring to offset penalty"
      },
      {
        "level": 5,
        "class": "Ranger 5",
        "notes": "Extra Attack! Spell: Pass Without Trace (+10 stealth, lasts until long rest)"
      },
      {
        "level": 6,
        "class": "Rogue 1",
        "notes": "Sneak Attack 1d6. Expertise: Stealth + Athletics (for throwing enemies)"
      },
      {
        "level": 7,
        "class": "Rogue 2",
        "notes": "Cunning Action: Dash, Disengage, Hide as bonus action"
      },
      {
        "level": 8,
        "class": "Rogue 3",
        "notes": "Assassin: Assassin's Alacrity (free action on combat start), Assassinate (auto-crit on surprised!)"
      },
      {
        "level": 9,
        "class": "Rogue 4",
        "notes": "Feat: +2 DEX (reach 20 DEX for +5 modifier)"
      },
      {
        "level": 10,
        "class": "Fighter 1",
        "notes": "Fighting Style: Defense (+1 AC)"
      },
      {
        "level": 11,
        "class": "Fighter 2",
        "notes": "Action Surge — extra action once per short rest!"
      },
      {
        "level": 12,
        "class": "Cleric 1",
        "notes": "War Domain: War Priest (3 bonus action attacks/long rest). Cantrip: Guidance. Spells: Sanctuary, Create Water"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Ranged Weapon", "itemName": "Longbow +1", "notes": "Any +1 longbow works" },
        { "slot": "Melee Weapon", "itemName": "Shortsword +1", "notes": "Backup for sneak attacks" },
        { "slot": "Armor", "itemName": "Studded Leather Armour +1", "notes": "Zhentarim or vendors" },
        { "slot": "Helmet", "itemName": "Shadow of Menzoberranzan", "notes": "Underdark - invisibility" },
        { "slot": "Gloves", "itemName": "Gloves of Archery", "notes": "Goblin Camp - +2 ranged damage" },
        { "slot": "Boots", "itemName": "Boots of Speed", "notes": "Grymforge - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Cunning Brume", "notes": "Grymforge - fog on disengage" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - free Misty Step" },
        { "slot": "Ring 1", "itemName": "Caustic Band", "notes": "Underdark - +2 acid damage" },
        { "slot": "Ring 2", "itemName": "Ring of Evasion", "notes": "DEX save advantage" }
      ],
      "act2": [
        { "slot": "Ranged Weapon", "itemName": "Darkfire Shortbow", "notes": "Moonrise - Haste spell" },
        { "slot": "Melee Weapon", "itemName": "Shortsword +1", "notes": "Backup weapon" },
        { "slot": "Armor", "itemName": "Dark Justiciar Half-Plate", "notes": "Gauntlet of Shar - shadow powers" },
        { "slot": "Helmet", "itemName": "Dark Justiciar Helmet", "notes": "Gauntlet of Shar - +1 DC in shadow" },
        { "slot": "Gloves", "itemName": "Gloves of Archery", "notes": "+2 ranged damage" },
        { "slot": "Boots", "itemName": "Disintegrating Night Walkers", "notes": "Sorcerous Sundries - Misty Step" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise - attackers have disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Moonrise - vulnerability" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Moonrise - advantage on attacks" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "+2 acid damage" }
      ],
      "act3": [
        { "slot": "Ranged Weapon", "itemName": "Gontr Mael", "notes": "Steel Watcher - legendary bow" },
        { "slot": "Backup Bow", "itemName": "Titanstring Bow", "notes": "Add STR to damage" },
        { "slot": "Armor", "itemName": "Bhaalist Armour", "notes": "Bhaal Temple - Aura of Murder" },
        { "slot": "Helmet", "itemName": "Mask of Soul Perception", "notes": "Devil's Fee - +2 attack/initiative" },
        { "slot": "Gloves", "itemName": "Gloves of Dexterity", "notes": "Sorcerous Sundries - 18 DEX" },
        { "slot": "Boots", "itemName": "Disintegrating Night Walkers", "notes": "Free Misty Step, immune to effects" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Attackers have disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Advantage on attacks" },
        { "slot": "Ring 2", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit after kill" }
      ]
    },
    "gameplayTips": "The STRONGEST build for solo Honor Mode — can clear without taking a single hit • Online from level 3 with two attacks and +3 initiative • 50-100 damage in Act 1, three-digit nova in Act 2, four-digit nova in Act 3 • Darkness + Hide = complete invulnerability (enemies skip their turns) • No long resting required — perfect for challenge runs",
    "playstyle": "ranged",
    "difficulty": "advanced",
    "tags": [
      "Ranged DPS",
      "Archery",
      "Critical Hits",
      "Elixir Build"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "ranger",
          "levels": 5
        },
        {
          "classId": "rogue",
          "levels": 4
        },
        {
          "classId": "fighter",
          "levels": 2
        },
        {
          "classId": "cleric",
          "levels": 1
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "battle-master",
    "title": "Battle Master",
    "slug": "battle-master",
    "summary": "The quintessential martial powerhouse — simple, devastating, effective • Strong from level 1 with almost no gear competition • Three attacks at level 11 + Action Surge = one-turn even Raphael • Perfect for any player, especially beginners",
    "classId": "fighter",
    "subclassId": "battle-master",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 17,
      "dexterity": 10,
      "constitution": 16,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Fighter 1",
        "notes": "Fighting Style: Great Weapon Fighting"
      },
      {
        "level": 2,
        "class": "Fighter 2",
        "notes": "Action Surge (extra action 1x/short rest!)"
      },
      {
        "level": 3,
        "class": "Fighter 3",
        "notes": "Battle Master subclass. 4 Superiority Dice, Maneuvers"
      },
      {
        "level": 4,
        "class": "Fighter 4",
        "notes": "Feat: Alert (+5 initiative)"
      },
      {
        "level": 5,
        "class": "Fighter 5",
        "notes": "Extra Attack (2 attacks per action)"
      },
      {
        "level": 6,
        "class": "Fighter 6",
        "notes": "Feat: Great Weapon Master (+10 damage)"
      },
      {
        "level": 7,
        "class": "Fighter 7",
        "notes": "Additional Maneuver + Superiority Die"
      },
      {
        "level": 8,
        "class": "Fighter 8",
        "notes": "Feat: Savage Attacker"
      },
      {
        "level": 9,
        "class": "Fighter 9",
        "notes": "Indomitable (reroll failed saves)"
      },
      {
        "level": 10,
        "class": "Fighter 10",
        "notes": "Additional Maneuver"
      },
      {
        "level": 11,
        "class": "Fighter 11",
        "notes": "Extra Attack (2) - THREE attacks per action!"
      },
      {
        "level": 12,
        "class": "Fighter 12",
        "notes": "Feat: Tough or Athlete"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Melee Weapon", "itemName": "Everburn Blade", "notes": "Nautiloid - free greatsword with fire" },
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Grymforge - crit immunity essential" },
        { "slot": "Helmet", "itemName": "Grymskull Helm", "notes": "Grymforge - crit immunity, fire resistance" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to saves" },
        { "slot": "Boots", "itemName": "Boots of Speed", "notes": "Grymforge - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Various - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement on hit" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "+1 AC and saves" },
        { "slot": "Shield", "itemName": "Shield +1", "notes": "For defensive fights" }
      ],
      "act2": [
        { "slot": "Melee Weapon", "itemName": "Sword of Chaos", "notes": "Moonrise - heal on hit" },
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Crit immunity" },
        { "slot": "Helmet", "itemName": "Grymskull Helm", "notes": "Crit immunity" },
        { "slot": "Gloves", "itemName": "Gauntlets of Hill Giant Strength", "notes": "Vendor - 23 STR" },
        { "slot": "Boots", "itemName": "Linebreaker Boots", "notes": "Moonrise - Wrath on Dash" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise - attackers disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Moonrise - vulnerability" },
        { "slot": "Ring 1", "itemName": "Ring of Free Action", "notes": "Moonrise - can't be restrained" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "+2 acid damage" }
      ],
      "act3": [
        { "slot": "Melee Weapon", "itemName": "Balduran's Giantslayer", "notes": "Wyrmway - doubles STR mod, Giant Form" },
        { "slot": "Armor", "itemName": "Helldusk Armour", "notes": "House of Hope - 21 AC, fire damage" },
        { "slot": "Helmet", "itemName": "Helm of Balduran", "notes": "Wyrmway - crit immunity, heal per turn" },
        { "slot": "Gloves", "itemName": "Gauntlets of Hill Giant Strength", "notes": "23 STR" },
        { "slot": "Boots", "itemName": "Helldusk Boots", "notes": "House of Hope - teleport, ignore terrain" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Attackers have disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit after kill" },
        { "slot": "Ring 2", "itemName": "Ring of Free Action", "notes": "Can't be restrained" }
      ]
    },
    "gameplayTips": "The quintessential martial powerhouse — simple, devastating, effective • Strong from level 1 with almost no gear competition • Three attacks at level 11 + Action Surge = one-turn even Raphael • Perfect for any player, especially beginners",
    "playstyle": "melee",
    "difficulty": "beginner",
    "tags": [
      "Melee Tank",
      "Helldusk",
      "Critical Hits"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "tavern-brawler",
    "title": "Tavern Brawler",
    "slug": "tavern-brawler",
    "summary": "Massive single-target damage with insane action economy • Zero gear requirements — you don't need equipment to be effective • Ki points refresh on short rest for sustained damage • Stunning Strike deletes enemy turns, Flurry knocks them prone",
    "classId": "monk",
    "subclassId": "way-of-the-open-hand",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 14,
      "intelligence": 8,
      "wisdom": 16,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Monk 1",
        "notes": "Martial Arts, Unarmored Defense"
      },
      {
        "level": 2,
        "class": "Monk 2",
        "notes": "Ki Points, Flurry of Blows"
      },
      {
        "level": 3,
        "class": "Monk 3",
        "notes": "Open Hand subclass. Flurry adds prone/push!"
      },
      {
        "level": 4,
        "class": "Monk 4",
        "notes": "Feat: Tavern Brawler (STR mod x2!)"
      },
      {
        "level": 5,
        "class": "Monk 5",
        "notes": "Stunning Strike, Extra Attack"
      },
      {
        "level": 6,
        "class": "Monk 6",
        "notes": "Ki-Empowered Strikes, Manifestations"
      },
      {
        "level": 7,
        "class": "Rogue 1",
        "notes": "Sneak Attack 1d6, Expertise"
      },
      {
        "level": 8,
        "class": "Rogue 2",
        "notes": "Cunning Action"
      },
      {
        "level": 9,
        "class": "Rogue 3",
        "notes": "Thief subclass. EXTRA BONUS ACTION!"
      },
      {
        "level": 10,
        "class": "Monk 7",
        "notes": "Evasion"
      },
      {
        "level": 11,
        "class": "Monk 8",
        "notes": "Feat: +2 DEX or WIS"
      },
      {
        "level": 12,
        "class": "Fighter 1",
        "notes": "Action Surge!"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "None", "notes": "Go unarmored for Unarmored Defense (10+DEX+WIS)" },
        { "slot": "Helmet", "itemName": "Haste Helm", "notes": "Blighted Village - momentum at combat start" },
        { "slot": "Gloves", "itemName": "Bracers of Defence", "notes": "Grymforge - +2 AC when unarmored" },
        { "slot": "Boots", "itemName": "Boots of Speed", "notes": "Grymforge - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - gap closer" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement on hit" },
        { "slot": "Ring 2", "itemName": "Ring of Evasion", "notes": "Advantage on DEX saves" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "None", "notes": "Stay unarmored for AC bonus" },
        { "slot": "Helmet", "itemName": "Dark Justiciar Helmet", "notes": "Gauntlet of Shar - shadow bonus" },
        { "slot": "Gloves", "itemName": "Bracers of Defence", "notes": "+2 AC unarmored" },
        { "slot": "Boots", "itemName": "Boots of Psionic Movement", "notes": "Mind Flayer Colony - fly" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise - attackers disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Moonrise - vulnerability" },
        { "slot": "Ring 1", "itemName": "Ring of Free Action", "notes": "Moonrise - can't be restrained" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "+2 acid damage on unarmed" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "None", "notes": "Unarmored Defense" },
        { "slot": "Helmet", "itemName": "Bonespike Helmet", "notes": "Bone Collector - unarmored AC/saves" },
        { "slot": "Gloves", "itemName": "Gloves of Soul Catching", "notes": "Wyrmway - +1d10 force, heal 10 per hit" },
        { "slot": "Boots", "itemName": "Boots of Uninhibited Kushigo", "notes": "Lower City - WIS to unarmed damage" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Attackers have disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit after kill" },
        { "slot": "Ring 2", "itemName": "Ring of Free Action", "notes": "Can't be restrained" }
      ]
    },
    "gameplayTips": "Massive single-target damage with insane action economy • Zero gear requirements — you don't need equipment to be effective • Ki points refresh on short rest for sustained damage • Stunning Strike deletes enemy turns, Flurry knocks them prone",
    "playstyle": "melee",
    "difficulty": "advanced",
    "tags": [
      "Melee Striker",
      "Unarmed",
      "Elixir Build"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "monk",
          "levels": 8
        },
        {
          "classId": "rogue",
          "levels": 3
        },
        {
          "classId": "fighter",
          "levels": 1
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "savage-striker",
    "title": "Savage Striker",
    "slug": "savage-striker",
    "summary": "Deadly melee powerhouse combining Barbarian fury with Rogue precision • Thief's extra bonus action synergizes perfectly with Frenzy Strike • Reckless Attack guarantees Sneak Attack every turn • Four attacks with advantage = constant crits, Brutal Critical devastates",
    "classId": "barbarian",
    "subclassId": "berserker",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 14,
      "dexterity": 17,
      "constitution": 14,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Rogue 1",
        "notes": "Sneak Attack, Expertise: Athletics + Stealth"
      },
      {
        "level": 2,
        "class": "Rogue 2",
        "notes": "Cunning Action (Dash, Disengage, Hide as bonus action)"
      },
      {
        "level": 3,
        "class": "Rogue 3",
        "notes": "Thief subclass — EXTRA BONUS ACTION!"
      },
      {
        "level": 4,
        "class": "Barbarian 1",
        "notes": "Rage, Unarmored Defense"
      },
      {
        "level": 5,
        "class": "Barbarian 2",
        "notes": "Reckless Attack — advantage = guaranteed Sneak Attack!"
      },
      {
        "level": 6,
        "class": "Barbarian 3",
        "notes": "Berserker subclass — Frenzy bonus action attack"
      },
      {
        "level": 7,
        "class": "Barbarian 4",
        "notes": "Feat: +2 DEX (to 20)"
      },
      {
        "level": 8,
        "class": "Barbarian 5",
        "notes": "Extra Attack, Fast Movement (+3m)"
      },
      {
        "level": 9,
        "class": "Barbarian 6",
        "notes": "Mindless Rage (immune to charm/frighten while raging)"
      },
      {
        "level": 10,
        "class": "Barbarian 7",
        "notes": "Feral Instinct (+3 initiative, can't be surprised)"
      },
      {
        "level": 11,
        "class": "Barbarian 8",
        "notes": "Feat: Tavern Brawler"
      },
      {
        "level": 12,
        "class": "Barbarian 9",
        "notes": "Brutal Critical (+1 crit die) — Sneak Attack dice also crit!"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Melee Weapon", "itemName": "Shortsword +1", "notes": "Finesse for sneak attack" },
        { "slot": "Offhand", "itemName": "Shortsword +1", "notes": "Dual wield for bonus attacks" },
        { "slot": "Armor", "itemName": "Leather Armour", "notes": "Go unarmored or light armor" },
        { "slot": "Helmet", "itemName": "Haste Helm", "notes": "Blighted Village - momentum at start" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to saves" },
        { "slot": "Boots", "itemName": "Boots of Speed", "notes": "Grymforge - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - gap closer" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement on hit" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Underdark - +2 acid damage" }
      ],
      "act2": [
        { "slot": "Melee Weapon", "itemName": "Sword of Chaos", "notes": "Moonrise - heal on hit" },
        { "slot": "Offhand", "itemName": "Crimson Mischief", "notes": "If available - piercing damage" },
        { "slot": "Armor", "itemName": "Dark Justiciar Half-Plate", "notes": "Gauntlet of Shar - shadow powers" },
        { "slot": "Helmet", "itemName": "Dark Justiciar Helmet", "notes": "Gauntlet of Shar - shadow DC" },
        { "slot": "Gloves", "itemName": "Dark Justiciar Gauntlets", "notes": "Gauntlet of Shar - necrotic" },
        { "slot": "Boots", "itemName": "Dark Justiciar Boots", "notes": "Gauntlet of Shar - shadow teleport" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise - disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Moonrise - vulnerability" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Moonrise - advantage on attacks" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "+2 acid damage" }
      ],
      "act3": [
        { "slot": "Melee Weapon", "itemName": "Bloodthirst", "notes": "Orin - true strike, +1d6 damage" },
        { "slot": "Offhand", "itemName": "Rhapsody", "notes": "Cazador - +1 per kill, stacking" },
        { "slot": "Armor", "itemName": "Bhaalist Armour", "notes": "Bhaal Temple - Aura of Murder" },
        { "slot": "Helmet", "itemName": "Sarevok's Horned Helmet", "notes": "Bhaal Temple - crit threshold -1" },
        { "slot": "Gloves", "itemName": "Gloves of Soul Catching", "notes": "Wyrmway - +1d10 force, heal" },
        { "slot": "Boots", "itemName": "Helldusk Boots", "notes": "House of Hope - teleport" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Attackers have disadvantage" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit" },
        { "slot": "Ring 2", "itemName": "Ring of Regeneration", "notes": "Passive healing" }
      ]
    },
    "gameplayTips": "Deadly melee powerhouse combining Barbarian fury with Rogue precision • Thief's extra bonus action synergizes perfectly with Frenzy Strike • Reckless Attack guarantees Sneak Attack every turn • Four attacks with advantage = constant crits, Brutal Critical devastates",
    "playstyle": "melee",
    "difficulty": "advanced",
    "tags": [
      "Melee DPS",
      "Unarmed",
      "Elixir Build"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "barbarian",
          "levels": 5
        },
        {
          "classId": "rogue",
          "levels": 5
        },
        {
          "classId": "fighter",
          "levels": 2
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "gloom-weaver",
    "title": "Gloom Weaver",
    "slug": "gloom-weaver",
    "summary": "Shadow Kai warrior devoted to the Raven Queen • Excels at ambush tactics with devastating opening-round damage • Devil's Sight lets you fight unseen in magical darkness • Advantage on all attacks, disadvantage on all attacks against you",
    "classId": "ranger",
    "subclassId": "gloom-stalker",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 12,
      "charisma": 17
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Warlock 1",
        "notes": "Hexblade — CHA to attack/damage, Hexblade's Curse. Cantrips: Eldritch Blast, Minor Illusion. Spells: Hex, Armor of Agathys"
      },
      {
        "level": 2,
        "class": "Warlock 2",
        "notes": "Invocations: Devil's Sight, Agonizing Blast. Spell: Hellish Rebuke"
      },
      {
        "level": 3,
        "class": "Warlock 3",
        "notes": "Pact of the Blade (CHA to weapons!). Spells: Darkness, Hold Person"
      },
      {
        "level": 4,
        "class": "Warlock 4",
        "notes": "Feat: +2 CHA (to 18). Cantrip: Blade Ward"
      },
      {
        "level": 5,
        "class": "Warlock 5",
        "notes": "Deepened Pact, Invocation: One with Shadows. Spells: Counterspell, Fear"
      },
      {
        "level": 6,
        "class": "Ranger 1",
        "notes": "Favored Enemy: Bounty Hunter (proficiency). Natural Explorer: Urban Tracker. Spells: Hunter's Mark, Cure Wounds"
      },
      {
        "level": 7,
        "class": "Ranger 2",
        "notes": "Fighting Style: Dueling (+2 damage). Spell: Ensnaring Strike"
      },
      {
        "level": 8,
        "class": "Ranger 3",
        "notes": "Gloom Stalker — Dread Ambusher (+3 init, bonus attack!), Umbral Shroud. Free: Disguise Self. Spell: Pass Without Trace"
      },
      {
        "level": 9,
        "class": "Ranger 4",
        "notes": "Feat: +2 CHA (to 20). Spell: Spike Growth"
      },
      {
        "level": 10,
        "class": "Ranger 5",
        "notes": "Extra Attack! Two weapon attacks per action"
      },
      {
        "level": 11,
        "class": "Warlock 6",
        "notes": "Accursed Spectre — raise spectre on kill! Spell: Vampiric Touch"
      },
      {
        "level": 12,
        "class": "Warlock 7",
        "notes": "Invocation: Lifedrinker. Spell: Greater Invisibility (backup to Darkness)"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Melee Weapon", "itemName": "Rapier +1", "notes": "Any finesse weapon for CHA attacks via Hexblade" },
        { "slot": "Armor", "itemName": "Studded Leather Armour +1", "notes": "Light armor with decent AC" },
        { "slot": "Helmet", "itemName": "Shadow of Menzoberranzan", "notes": "Underdark - invisibility, stealth bonus" },
        { "slot": "Gloves", "itemName": "Gloves of Thievery", "notes": "Zhentarim - advantage on Sleight of Hand" },
        { "slot": "Boots", "itemName": "Boots of Speed", "notes": "Grymforge - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Cunning Brume", "notes": "Grymforge - fog on disengage" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - free Misty Step" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement on hit" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Underdark - +2 acid damage" }
      ],
      "act2": [
        { "slot": "Melee Weapon", "itemName": "Sorrow", "notes": "Sharran Sanctuary - +Ensnaring Strike" },
        { "slot": "Armor", "itemName": "Dark Justiciar Half-Plate", "notes": "Gauntlet of Shar - shadow powers" },
        { "slot": "Helmet", "itemName": "Dark Justiciar Helmet", "notes": "Gauntlet of Shar - +1 DC in shadow" },
        { "slot": "Gloves", "itemName": "Dark Justiciar Gauntlets", "notes": "Gauntlet of Shar - necrotic damage" },
        { "slot": "Boots", "itemName": "Dark Justiciar Boots", "notes": "Gauntlet of Shar - shadow teleport" },
        { "slot": "Cloak", "itemName": "Shade-Slayer Cloak", "notes": "Gauntlet of Shar - crit on surprised" },
        { "slot": "Amulet", "itemName": "Corvid Token", "notes": "Gauntlet of Shar - shadow powers" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Moonrise - advantage on attacks" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "+2 acid damage" }
      ],
      "act3": [
        { "slot": "Melee Weapon", "itemName": "Sorrow", "notes": "Glaive with Ensnaring Strike" },
        { "slot": "Armor", "itemName": "Armor of Persistence", "notes": "Lower City - Blade Ward, resistance" },
        { "slot": "Helmet", "itemName": "Covert Cowl", "notes": "Rivington - crit invisible" },
        { "slot": "Gloves", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1d6 fire" },
        { "slot": "Boots", "itemName": "Disintegrating Night Walkers", "notes": "Sorcerous Sundries - Misty Step, immune" },
        { "slot": "Cloak", "itemName": "Shade-Slayer Cloak", "notes": "Crit on surprised enemies" },
        { "slot": "Amulet", "itemName": "Corvid Token", "notes": "Shadow powers" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit after kill" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "+2 acid damage" }
      ]
    },
    "gameplayTips": "Shadow Kai warrior devoted to the Raven Queen • Excels at ambush tactics with devastating opening-round damage • Devil's Sight lets you fight unseen in magical darkness • Advantage on all attacks, disadvantage on all attacks against you",
    "playstyle": "melee",
    "difficulty": "advanced",
    "tags": [
      "Hybrid Striker",
      "Helldusk",
      "Critical Hits"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "ranger",
          "levels": 5
        },
        {
          "classId": "rogue",
          "levels": 4
        },
        {
          "classId": "paladin",
          "levels": 3
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "land-warden",
    "title": "Land Warden",
    "slug": "land-warden",
    "summary": "Support Caster build featuring Markoheshkir, Viconia's Walking Fortress, Armor of Agility.",
    "classId": "druid",
    "subclassId": "circle-of-the-land",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 17,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Druid 1",
        "notes": "Cantrips: Shillelagh, Thorn Whip"
      },
      {
        "level": 2,
        "class": "Druid 2",
        "notes": "Circle of the Land. Natural Recovery, Wild Shape"
      },
      {
        "level": 3,
        "class": "Druid 3",
        "notes": "Land: Coast. Spells: Mirror Image, Misty Step"
      },
      {
        "level": 4,
        "class": "Druid 4",
        "notes": "Feat: Alert or +2 WIS"
      },
      {
        "level": 5,
        "class": "Druid 5",
        "notes": "Land: Mountain. Spells: Lightning Bolt, Fly"
      },
      {
        "level": 6,
        "class": "Druid 6",
        "notes": "Difficult terrain immunity. Wild Shape: Owlbear"
      },
      {
        "level": 7,
        "class": "Druid 7",
        "notes": "Land: Underdark. Spell: Greater Invisibility"
      },
      {
        "level": 8,
        "class": "Druid 8",
        "notes": "Feat: +2 WIS"
      },
      {
        "level": 9,
        "class": "Druid 9",
        "notes": "Land: Arctic. Spell: Cone of Cold"
      },
      {
        "level": 10,
        "class": "Druid 10",
        "notes": "Improved Wild Strike. Wild Shape: Dilophosaurus"
      },
      {
        "level": 11,
        "class": "Druid 11",
        "notes": "Spells: Heroes' Feast, Sunbeam"
      },
      {
        "level": 12,
        "class": "Druid 12",
        "notes": "Feat: War Caster"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Staff of Crones", "notes": "Hag - Ray of Sickness" },
        { "slot": "Shield", "itemName": "Shield +1", "notes": "Any +1 shield" },
        { "slot": "Armor", "itemName": "Leather Armour", "notes": "Basic light armor until medium" },
        { "slot": "Helmet", "itemName": "Circlet of Blasting", "notes": "Underdark - Scorching Ray" },
        { "slot": "Gloves", "itemName": "Gloves of Belligerent Skies", "notes": "Underdark - Reverberation" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Underdark - Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Ring of Absolute Force", "notes": "Shattered Sanctum - Thunderwave" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Staff of Arcane Blessing", "notes": "Last Light - Bless without concentration" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "Gauntlet of Shar - Reflective Shell" },
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Last Light - Radiating Orb on radiant" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "Moonrise - +2 Spell DC" },
        { "slot": "Gloves", "itemName": "Luminous Gloves", "notes": "Last Light - Radiating Orb" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Branding", "notes": "Moonrise - vulnerability" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Last Light - Radiating Orb" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Moonrise - radiant to illuminated" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Markoheshkir", "notes": "Sorcerous Sundries - legendary staff" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "Reflective Shell" },
        { "slot": "Armor", "itemName": "Armour of Agility", "notes": "House of Hope - 17 + full DEX" },
        { "slot": "Helmet", "itemName": "Holy Lance Helm", "notes": "Lower City - radiant on crits" },
        { "slot": "Gloves", "itemName": "Luminous Gloves", "notes": "Radiating Orb on radiant" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of the Weave", "notes": "Sorcerous Sundries - +1 DC" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Radiating Orb on spell damage" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Extra radiant to illuminated" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "caster",
    "difficulty": "intermediate",
    "tags": [
      "Support Caster",
      "Staff"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "poison-sporekeeper",
    "title": "Poison Sporekeeper",
    "slug": "poison-sporekeeper",
    "summary": "DOT Caster build featuring Armour of the Sporekeeper, Poisoner's Robe, Poisoner's Gloves.",
    "classId": "druid",
    "subclassId": "circle-of-spores",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 17,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Druid 1",
        "notes": "Cantrips: Poison Spray, Shillelagh, Thorn Whip. Spells: Healing Word, Entangle, Thunderwave"
      },
      {
        "level": 2,
        "class": "Druid 2",
        "notes": "Circle of Spores — Halo of Spores (1d4 reaction), Symbiotic Entity (+temp HP, +1d6 necrotic), free Chill Touch"
      },
      {
        "level": 3,
        "class": "Druid 3",
        "notes": "Spells: Blindness, Hold Person. Halo upgrades to 1d6"
      },
      {
        "level": 4,
        "class": "Druid 4",
        "notes": "Feat: +2 WIS (to 19)"
      },
      {
        "level": 5,
        "class": "Druid 5",
        "notes": "Spells: Animate Dead, Stinking Cloud. Halo upgrades to 1d8"
      },
      {
        "level": 6,
        "class": "Druid 6",
        "notes": "Fungal Infestation — raise zombie on kill! More temp HP from Symbiotic Entity"
      },
      {
        "level": 7,
        "class": "Fighter 1",
        "notes": "CON save proficiency! Fighting Style: Defense (+1 AC)"
      },
      {
        "level": 8,
        "class": "Fighter 2",
        "notes": "ACTION SURGE!"
      },
      {
        "level": 9,
        "class": "Druid 7",
        "notes": "Spell: Cloudkill (MASSIVE poison AOE!)"
      },
      {
        "level": 10,
        "class": "Druid 8",
        "notes": "Feat: War Caster. Halo upgrades to 1d10"
      },
      {
        "level": 11,
        "class": "Druid 9",
        "notes": "Spell: Contagion"
      },
      {
        "level": 12,
        "class": "Druid 10",
        "notes": "Guardian of Nature (self-buff), improved Wild Shape"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Staff of Crones", "notes": "Hag - Ray of Sickness" },
        { "slot": "Armor", "itemName": "Leather Armour", "notes": "Light armor for casting" },
        { "slot": "Helmet", "itemName": "Circlet of Blasting", "notes": "Underdark - Scorching Ray" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to saves" },
        { "slot": "Boots", "itemName": "Spiderstep Boots", "notes": "Whispering Depths - web immunity" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Broodmother's Revenge", "notes": "Underdark spider area - poison on heal" },
        { "slot": "Ring 1", "itemName": "Ring of Absolute Force", "notes": "Shattered Sanctum - Thunderwave" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Staff of Arcane Blessing", "notes": "Last Light - Bless" },
        { "slot": "Armor", "itemName": "Poisoner's Robe", "notes": "Moonrise - poison damage bonus" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "Moonrise - +2 DC" },
        { "slot": "Gloves", "itemName": "Gloves of Battlemage's Power", "notes": "Moonrise - Arcane Acuity" },
        { "slot": "Boots", "itemName": "Boots of Striding", "notes": "Moonrise - momentum on concentration" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Broodmother's Revenge", "notes": "Poison on healing received" },
        { "slot": "Ring 1", "itemName": "Poisoner's Ring", "notes": "Moonrise - poison DC bonus" },
        { "slot": "Ring 2", "itemName": "Ring of Mental Inhibition", "notes": "Mental Fatigue on failed saves" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Pale Oak", "notes": "Emerald Grove vendor - Faithwarden's Vines" },
        { "slot": "Backup Staff", "itemName": "Staff of Crones", "notes": "Ray of Sickness" },
        { "slot": "Armor", "itemName": "Armour of the Sporekeeper", "notes": "Undercity - biohazard aura" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "+2 Spell Save DC" },
        { "slot": "Gloves", "itemName": "Poisoner's Gloves", "notes": "Sorcerous Sundries - poison on attacks" },
        { "slot": "Boots", "itemName": "Boots of Striding", "notes": "Momentum on concentration" },
        { "slot": "Cloak", "itemName": "Cloak of the Weave", "notes": "Sorcerous Sundries - +1 DC" },
        { "slot": "Amulet", "itemName": "Broodmother's Revenge", "notes": "Poison on healing received" },
        { "slot": "Ring 1", "itemName": "Poisoner's Ring", "notes": "Poison DC bonus" },
        { "slot": "Ring 2", "itemName": "Ring of Free Action", "notes": "Can't be restrained" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "caster",
    "difficulty": "intermediate",
    "tags": [
      "DOT Caster"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "death-reaper",
    "title": "Death Reaper",
    "slug": "death-reaper",
    "summary": "Necrotic damage powerhouse with Death Cleric's unique abilities • Wizard spell scribing for exclusive necromancy spells • Druid's Halo of Spores adds reaction damage • Cast multiple free Level 6 spells per combat, heal passively on kills",
    "classId": "wizard",
    "subclassId": "necromancy",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 12,
      "wisdom": 17,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Cleric 1",
        "notes": "Death Domain — Reaper (dual cantrips!), Touch of Death"
      },
      {
        "level": 2,
        "class": "Cleric 2",
        "notes": "Channel Divinity: Touch of Death. Spells: Spirit Guardians"
      },
      {
        "level": 3,
        "class": "Cleric 3",
        "notes": "Level 2 spells. Spell: Spiritual Weapon"
      },
      {
        "level": 4,
        "class": "Cleric 4",
        "notes": "Feat: War Caster (concentration advantage)"
      },
      {
        "level": 5,
        "class": "Cleric 5",
        "notes": "Level 3 spells. Spirit Guardians!"
      },
      {
        "level": 6,
        "class": "Cleric 6",
        "notes": "Inescapable Destruction — ignore necrotic resistance!"
      },
      {
        "level": 7,
        "class": "Cleric 7",
        "notes": "Level 4 spells"
      },
      {
        "level": 8,
        "class": "Cleric 8",
        "notes": "Feat: Dual Wielder. Divine Strike (+1d8 necrotic)"
      },
      {
        "level": 9,
        "class": "Wizard 1",
        "notes": "Necromancy School. Spell scribing available"
      },
      {
        "level": 10,
        "class": "Wizard 2",
        "notes": "Grim Harvest — heal when killing with spells!"
      },
      {
        "level": 11,
        "class": "Druid 1",
        "notes": "Druid basics, prepare utility spells"
      },
      {
        "level": 12,
        "class": "Druid 2",
        "notes": "Circle of Spores — Halo of Spores (reaction), Symbiotic Entity"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Staff of Crones", "notes": "Hag - Ray of Sickness" },
        { "slot": "Armor", "itemName": "Scale Mail", "notes": "Medium armor for Cleric" },
        { "slot": "Helmet", "itemName": "Circlet of Blasting", "notes": "Underdark - Scorching Ray" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to saves" },
        { "slot": "Boots", "itemName": "Boots of Aid and Comfort", "notes": "Grymforge - temp HP on healing" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Ring of Absolute Force", "notes": "Shattered Sanctum - Thunderwave" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Staff of Arcane Blessing", "notes": "Last Light - Bless" },
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Last Light - Radiating Orb" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "Moonrise - +2 DC" },
        { "slot": "Gloves", "itemName": "Gloves of Battlemage's Power", "notes": "Moonrise - Arcane Acuity" },
        { "slot": "Boots", "itemName": "Boots of Striding", "notes": "Moonrise - momentum" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of the Devout", "notes": "Moonrise - +2 DC, extra Channel" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Last Light - Radiating Orb" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Moonrise - radiant damage" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Staff of Cherished Necromancy", "notes": "House of Hope - necromancy power" },
        { "slot": "Backup", "itemName": "Markoheshkir", "notes": "Sorcerous Sundries - legendary" },
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Radiating Orb on radiant damage" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "+2 Spell DC" },
        { "slot": "Gloves", "itemName": "Quickspell Gloves", "notes": "Sorcerous Sundries - cantrip as bonus" },
        { "slot": "Boots", "itemName": "Disintegrating Night Walkers", "notes": "Sorcerous Sundries - Misty Step" },
        { "slot": "Cloak", "itemName": "Cloak of the Weave", "notes": "Sorcerous Sundries - +1 DC" },
        { "slot": "Amulet", "itemName": "Amulet of the Devout", "notes": "+2 DC, extra Channel Divinity" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Radiating Orb on spell damage" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Extra radiant damage" }
      ]
    },
    "gameplayTips": "Necrotic damage powerhouse with Death Cleric's unique abilities • Wizard spell scribing for exclusive necromancy spells • Druid's Halo of Spores adds reaction damage • Cast multiple free Level 6 spells per combat, heal passively on kills",
    "playstyle": "support",
    "difficulty": "advanced",
    "tags": [
      "Support/Control",
      "Staff"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "wizard",
          "levels": 6
        },
        {
          "classId": "cleric",
          "levels": 6
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "light-cleric",
    "title": "Light Cleric",
    "slug": "light-cleric",
    "summary": "Defensive Support build featuring Duelist's Prerogative, Helmet of Arcane Acuity, Bhaalist Armour.",
    "classId": "cleric",
    "subclassId": "light-domain",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 14,
      "wisdom": 16,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Cleric 1",
        "notes": "Light Domain — Warding Flare (impose disadvantage!). Cantrips: Toll the Dead, Sacred Flame, Guidance"
      },
      {
        "level": 2,
        "class": "Cleric 2",
        "notes": "Radiance of the Dawn (2d10+1, dispels darkness). Spells: Command, Guiding Bolt, Healing Word"
      },
      {
        "level": 3,
        "class": "Cleric 3",
        "notes": "Domain: Scorching Ray. Prepare: Hold Person, Spiritual Weapon"
      },
      {
        "level": 4,
        "class": "Cleric 4",
        "notes": "Feat: +2 INT or +2 WIS. Cantrip: Produce Flame"
      },
      {
        "level": 5,
        "class": "Cleric 5",
        "notes": "Domain: Fireball! Prepare: Spirit Guardians (core radiant AOE)"
      },
      {
        "level": 6,
        "class": "Cleric 6",
        "notes": "IMPROVED WARDING FLARE — protect teammates! Spells: Mass Healing Word, Aid"
      },
      {
        "level": 7,
        "class": "Wizard 1",
        "notes": "Bladesinging. Cantrips: Mage Hand, Bone Chill, Booming Blade. Spells: Shield, Mage Armor"
      },
      {
        "level": 8,
        "class": "Wizard 2",
        "notes": "Bladesong activated! +INT to AC and concentration. Spells: Mirror Image, Misty Step"
      },
      {
        "level": 9,
        "class": "Wizard 3",
        "notes": "Feat: Alert (+5 Init) OR +2 INT. Learn Shadow Blade from scrolls"
      },
      {
        "level": 10,
        "class": "Wizard 4",
        "notes": "Spells: Counterspell (use with two reactions!), Haste"
      },
      {
        "level": 11,
        "class": "Wizard 5",
        "notes": "EXTRA ATTACK with Bladesong! Two melee attacks per action"
      },
      {
        "level": 12,
        "class": "Wizard 6",
        "notes": "Feat: War Caster OR +2 INT/WIS. Scribe: Globe of Invulnerability, Chain Lightning"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Mace +1", "notes": "Any +1 mace" },
        { "slot": "Shield", "itemName": "Shield +1", "notes": "Basic shield for AC" },
        { "slot": "Armor", "itemName": "Scale Mail", "notes": "Medium armor for AC" },
        { "slot": "Helmet", "itemName": "Haste Helm", "notes": "Blighted Village - momentum at start" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to saves" },
        { "slot": "Boots", "itemName": "Boots of Aid and Comfort", "notes": "Grymforge - temp HP on healing" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Whispering Promise", "notes": "Emerald Grove - Bless on heal" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "+1 AC and saves" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Rapier +1", "notes": "Finesse for Bladesong" },
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Last Light - Radiating Orb" },
        { "slot": "Helmet", "itemName": "Helmet of Arcane Acuity", "notes": "Moonrise - Arcane Acuity on weapon hits" },
        { "slot": "Gloves", "itemName": "Luminous Gloves", "notes": "Last Light - Radiating Orb" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Underdark - Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of the Devout", "notes": "Moonrise - +2 DC" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Last Light - Radiating Orb" },
        { "slot": "Ring 2", "itemName": "Whispering Promise", "notes": "Bless on healing" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Duelist's Prerogative", "notes": "Lower City - legendary rapier, extra reaction" },
        { "slot": "Armor", "itemName": "Bhaalist Armour", "notes": "Bhaal Temple - Aura of Murder" },
        { "slot": "Helmet", "itemName": "Helmet of Arcane Acuity", "notes": "Arcane Acuity on weapon hits" },
        { "slot": "Gloves", "itemName": "Luminous Gloves", "notes": "Radiating Orb on radiant damage" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Thunderskin Cloak", "notes": "Lower City - lightning resistance" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Radiating Orb on spell damage" },
        { "slot": "Ring 2", "itemName": "Whispering Promise", "notes": "Bless on healing" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "support",
    "difficulty": "beginner",
    "tags": [
      "Defensive Support"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "tempest-cleric",
    "title": "Tempest Cleric",
    "slug": "tempest-cleric",
    "summary": "Lightning DPS build featuring Lifebringer, Adamantine Splint Armor, Gloves of Belligerent Skies.",
    "classId": "cleric",
    "subclassId": "tempest-domain",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 14,
      "dexterity": 10,
      "constitution": 17,
      "intelligence": 8,
      "wisdom": 17,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Cleric 1",
        "notes": "Tempest Domain — Wrath of the Storm (2d8 reaction!). Cantrips: Sacred Flame, Guidance, Blade Ward"
      },
      {
        "level": 2,
        "class": "Cleric 2",
        "notes": "DESTRUCTIVE WRATH — MAX thunder/lightning damage! Spells: Healing Word, Bless"
      },
      {
        "level": 3,
        "class": "Cleric 3",
        "notes": "Domain: Shatter, Gust of Wind. Prepare: Spiritual Weapon, Hold Person"
      },
      {
        "level": 4,
        "class": "Cleric 4",
        "notes": "Feat: Resilience (CON) — CON to 18 + proficiency! Cantrip: Produce Flame"
      },
      {
        "level": 5,
        "class": "Cleric 5",
        "notes": "Domain: Call Lightning (3d10/turn!), Sleet Storm. Prepare: Spirit Guardians"
      },
      {
        "level": 6,
        "class": "Cleric 6",
        "notes": "THUNDERBOLT STRIKE — push 3m on lightning/thunder! Spells: Mass Healing Word, Glyph"
      },
      {
        "level": 7,
        "class": "Cleric 7",
        "notes": "Domain: Ice Storm, Freedom of Movement. Prepare: Banishment"
      },
      {
        "level": 8,
        "class": "Cleric 8",
        "notes": "Feat: +2 WIS (to 20). Divine Strike (+1d8 thunder)"
      },
      {
        "level": 9,
        "class": "Cleric 9",
        "notes": "Prepare: Flame Strike, Greater Restoration"
      },
      {
        "level": 10,
        "class": "Cleric 10",
        "notes": "Divine Intervention! Prepare: Mass Cure Wounds, Hold Monster"
      },
      {
        "level": 11,
        "class": "Cleric 11",
        "notes": "Prepare: Heroes' Feast, Blade Barrier, Heal"
      },
      {
        "level": 12,
        "class": "Cleric 12",
        "notes": "Feat: War Caster OR +2 WIS (push to 22 with items)"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Warhammer +1", "notes": "Any martial weapon" },
        { "slot": "Shield", "itemName": "Shield +1", "notes": "+2 AC" },
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Grymforge - crit immunity" },
        { "slot": "Helmet", "itemName": "Grymskull Helm", "notes": "Grymforge - crit immunity, fire resistance" },
        { "slot": "Gloves", "itemName": "Gloves of Belligerent Skies", "notes": "Underdark - Reverberation on lightning/thunder" },
        { "slot": "Boots", "itemName": "Boots of Stormy Clamour", "notes": "Underdark - Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - movement on hit" },
        { "slot": "Ring 2", "itemName": "Ring of Absolute Force", "notes": "Shattered Sanctum - Thunderwave" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Warhammer +2", "notes": "Any good martial weapon" },
        { "slot": "Shield", "itemName": "Sentinel Shield", "notes": "Moonrise - advantage on initiative" },
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Crit immunity" },
        { "slot": "Helmet", "itemName": "Grymskull Helm", "notes": "Crit immunity, fire resistance" },
        { "slot": "Gloves", "itemName": "Gloves of Belligerent Skies", "notes": "Reverberation on lightning/thunder" },
        { "slot": "Boots", "itemName": "Watersparkers", "notes": "Last Light - create water on dash" },
        { "slot": "Cloak", "itemName": "Vivacious Cloak", "notes": "Moonrise - temp HP on successful hits" },
        { "slot": "Amulet", "itemName": "Blast Pendant", "notes": "Grymforge - extra thunder damage" },
        { "slot": "Ring 1", "itemName": "Ring of Elemental Infusion", "notes": "Moonrise - elemental weapon" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Moonrise - radiant damage" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Devotee's Mace", "notes": "Divine Intervention - healing aura" },
        { "slot": "Backup", "itemName": "Lifebringer", "notes": "Death's Door heal" },
        { "slot": "Shield", "itemName": "Sentinel Shield", "notes": "Advantage on initiative" },
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Crit immunity" },
        { "slot": "Helmet", "itemName": "Helm of Balduran", "notes": "Wyrmway - crit immunity, heal per turn" },
        { "slot": "Gloves", "itemName": "Gloves of Belligerent Skies", "notes": "Reverberation on lightning/thunder" },
        { "slot": "Boots", "itemName": "Watersparkers", "notes": "Create water surfaces on dash" },
        { "slot": "Cloak", "itemName": "Vivacious Cloak", "notes": "Temp HP on successful hits" },
        { "slot": "Amulet", "itemName": "Blast Pendant", "notes": "Extra thunder damage" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Bhaal Temple - auto-crit after kill" },
        { "slot": "Ring 2", "itemName": "Ring of Elemental Infusion", "notes": "Elemental weapon" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "hybrid",
    "difficulty": "beginner",
    "tags": [
      "Lightning DPS",
      "Critical Hits"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "life-cleric",
    "title": "Life Cleric",
    "slug": "life-cleric",
    "summary": "Healer/Support build featuring Whispering Promise, Helm of Balduran, Hellrider's Pride.",
    "classId": "cleric",
    "subclassId": "life-domain",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 10,
      "dexterity": 14,
      "constitution": 16,
      "intelligence": 10,
      "wisdom": 16,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Cleric 1",
        "notes": "Life Domain — Disciple of Life (+2 + spell level healing!). Cantrips: Guidance, Resistance, Sacred Flame"
      },
      {
        "level": 2,
        "class": "Cleric 2",
        "notes": "PRESERVE LIFE (heals 3x level split among allies!). Spells: Healing Word, Command, Sanctuary"
      },
      {
        "level": 3,
        "class": "Cleric 3",
        "notes": "Domain: Aid, Lesser Restoration. Prepare: Spiritual Weapon, Hold Person"
      },
      {
        "level": 4,
        "class": "Cleric 4",
        "notes": "Feat: Alert (+5 Init) OR +2 WIS. Cantrip: Toll the Dead"
      },
      {
        "level": 5,
        "class": "Cleric 5",
        "notes": "Domain: Beacon of Hope, Revivify. Prepare: Spirit Guardians, Mass Healing Word"
      },
      {
        "level": 6,
        "class": "Cleric 6",
        "notes": "BLESSED HEALER — heal yourself when healing others! Spells: Glyph of Warding"
      },
      {
        "level": 7,
        "class": "Cleric 7",
        "notes": "Domain: Death Ward, Freedom of Movement. Prepare: Banishment"
      },
      {
        "level": 8,
        "class": "Cleric 8",
        "notes": "Feat: +2 WIS (to 20) OR Tough. Divine Strike (+1d8 radiant)"
      },
      {
        "level": 9,
        "class": "Cleric 9",
        "notes": "Domain: Greater Restoration, Mass Cure Wounds. Prepare: Insect Plague"
      },
      {
        "level": 10,
        "class": "Cleric 10",
        "notes": "Divine Intervention! Creates Devotee's Mace (healing aura). Spell: Flame Strike"
      },
      {
        "level": 11,
        "class": "Cleric 11",
        "notes": "Prepare: Heroes' Feast (immunity + HP!), Planar Ally (summon Deva)"
      },
      {
        "level": 12,
        "class": "Cleric 12",
        "notes": "Feat: Tough (+24 HP) OR War Caster. Spell: Heal (70 HP emergency)"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Weapon", "itemName": "Mace +1", "notes": "Any simple weapon" },
        { "slot": "Shield", "itemName": "Shield +1", "notes": "+2 AC" },
        { "slot": "Armor", "itemName": "Scale Mail", "notes": "Medium armor" },
        { "slot": "Helmet", "itemName": "Cap of Curing", "notes": "Emerald Grove - heal when using Inspiration" },
        { "slot": "Gloves", "itemName": "Gloves of Power", "notes": "Goblin Camp - -1d4 to saves" },
        { "slot": "Boots", "itemName": "Boots of Aid and Comfort", "notes": "Grymforge - +3 temp HP on heal" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Underdark - mobility" },
        { "slot": "Ring 1", "itemName": "Whispering Promise", "notes": "Emerald Grove - Bless on healing" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "+1 AC and saves" }
      ],
      "act2": [
        { "slot": "Weapon", "itemName": "Staff of Arcane Blessing", "notes": "Last Light - Bless without concentration" },
        { "slot": "Shield", "itemName": "Shield +2", "notes": "+2 AC" },
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Last Light - Radiating Orb on radiant" },
        { "slot": "Helmet", "itemName": "Hood of the Weave", "notes": "Moonrise - +2 DC" },
        { "slot": "Gloves", "itemName": "Hellrider's Pride", "notes": "Last Light - resistance on healing" },
        { "slot": "Boots", "itemName": "Boots of Aid and Comfort", "notes": "Temp HP on heal" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of the Devout", "notes": "Moonrise - +2 DC, extra Channel" },
        { "slot": "Ring 1", "itemName": "Whispering Promise", "notes": "Bless on healing" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Moonrise - radiant damage" }
      ],
      "act3": [
        { "slot": "Weapon", "itemName": "Staff of Spell Power", "notes": "Sorcerous Sundries - +1 DC, extra slots" },
        { "slot": "Backup", "itemName": "Markoheshkir", "notes": "Sorcerous Sundries - legendary" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "Gauntlet of Shar - Reflective Shell" },
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Radiating Orb on radiant" },
        { "slot": "Helmet", "itemName": "Helm of Balduran", "notes": "Wyrmway - crit immunity, heal per turn" },
        { "slot": "Gloves", "itemName": "Hellrider's Pride", "notes": "Resistance on healing" },
        { "slot": "Boots", "itemName": "Boots of Persistence", "notes": "House of Hope - Freedom of Movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - 23 CON" },
        { "slot": "Ring 1", "itemName": "Whispering Promise", "notes": "Bless on healing" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Extra radiant damage" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "support",
    "difficulty": "beginner",
    "tags": [
      "Healer/Support",
      "Staff"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "stars-druid",
    "title": "Stars Druid",
    "slug": "stars-druid",
    "summary": "Control/Debuff build featuring Luminous Armour, Viconia's Walking Fortress, Luminous Gloves.",
    "classId": "druid",
    "subclassId": "circle-of-the-land",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 16,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Druid 1",
        "notes": "Cantrips: Sacred Flame, Guidance. Focus on Faerie Fire and Guiding Bolt for Radiating Orb stacks."
      },
      {
        "level": 2,
        "class": "Druid 2",
        "subclass": "Circle of the Land",
        "notes": "Wild Shape, Natural Recovery. Land spells complement your control toolkit."
      },
      {
        "level": 3,
        "class": "Druid 3",
        "notes": "Land: Underdark recommended for Faerie Fire. Stack Radiating Orb with concentration spells."
      },
      {
        "level": 4,
        "class": "Druid 4",
        "notes": "Feat: Warcaster for concentration. Alternatively +2 WIS for spell save DC."
      },
      {
        "level": 5,
        "class": "Druid 5",
        "notes": "Level 3 spells: Sleet Storm, Spirit Guardians (via Luminous gear). More Radiating Orb procs."
      },
      {
        "level": 6,
        "class": "Druid 6",
        "notes": "Land's Stride - ignore difficult terrain. Great for positioning control spells."
      },
      {
        "level": 7,
        "class": "Druid 7",
        "notes": "Level 4 spells: Wall of Fire, Polymorph. Excellent control options."
      },
      {
        "level": 8,
        "class": "Druid 8",
        "notes": "Feat: Alert (+5 initiative) to cast control spells before enemies act."
      },
      {
        "level": 9,
        "class": "Druid 9",
        "notes": "Level 5 spells: Insect Plague, Contagion. Devastating area control."
      },
      {
        "level": 10,
        "class": "Druid 10",
        "notes": "Nature's Ward - immunity to poison/disease. Enhanced survivability."
      },
      {
        "level": 11,
        "class": "Druid 11",
        "notes": "Level 6 spells: Sunbeam synergizes perfectly with Luminous gear for massive Radiating Orb stacks."
      },
      {
        "level": 12,
        "class": "Druid 12",
        "notes": "Feat: Ability Score Improvement (+2 WIS to cap at 20) or Resilient (CON) for concentration."
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Spidersilk Armour", "notes": "Dropped by Minthara - +1 to Stealth, advantage vs Entangle" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village cellar - free Scorching Ray for Radiating Orb" },
        { "slot": "Hands", "itemName": "Gloves of Missile Snaring", "notes": "Grove - reduces ranged damage" },
        { "slot": "Feet", "itemName": "Boots of Aid and Comfort", "notes": "Shattered Sanctum - temp HP when healing" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility spell" },
        { "slot": "Ring 1", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Weapon", "itemName": "Pale Oak", "notes": "Emerald Grove - starts Radiating Orb synergy" },
        { "slot": "Shield", "itemName": "Wood Woad Shield", "notes": "Rescue the druid - +1 AC, nature themed" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Adamantine Scale Mail", "notes": "Grymforge - reeling on hits, excellent protection" },
        { "slot": "Head", "itemName": "Wapira's Crown", "notes": "Last Light Inn (Zethino) - healing aura when casting radiant spells" },
        { "slot": "Hands", "itemName": "Luminous Gloves", "notes": "Last Light Inn - core item! Radiating Orb on radiant damage" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation on condition application" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1 or find another" },
        { "slot": "Amulet", "itemName": "Periapt of Wound Closure", "notes": "Last Light Inn - doubles healing received" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Last Light Inn - more Radiating Orb on spell damage" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Gauntlet - +2 radiant to illuminated targets" },
        { "slot": "Weapon", "itemName": "Melf's First Staff", "notes": "Last Light Inn - Acid Arrow synergy" },
        { "slot": "Shield", "itemName": "Sentinel Shield", "notes": "Grymforge - advantage on Initiative" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Luminous Armour", "notes": "Lower City - Radiating Orb when taking damage" },
        { "slot": "Head", "itemName": "Holy Lance Helm", "notes": "Stormshore Tabernacle - Divine Intervention synergy" },
        { "slot": "Hands", "itemName": "Luminous Gloves", "notes": "Keep from Act 2 - essential for the build" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Sorcerous Sundries - disadvantage on attacks against you" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Keep from Act 2" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Keep from Act 2" },
        { "slot": "Weapon", "itemName": "Markoheshkir", "notes": "Ramazith's Tower - legendary staff, spell slots and damage" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "House of Grief - reflects projectiles, Warding Bond" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "support",
    "difficulty": "intermediate",
    "tags": [
      "Control/Debuff",
      "Staff"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "starswarm",
    "title": "Starswarm",
    "slug": "starswarm",
    "summary": "Hybrid Striker build featuring Helmet of Arcane Acuity, Bhaalist Armour, Helldusk Armour.",
    "classId": "druid",
    "subclassId": "circle-of-spores",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 16,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Ranger 1",
        "notes": "Favored Enemy: Bounty Hunter (or Ranger Knight for heavy armor). Natural Explorer: Beast Tamer or Wasteland Wanderer"
      },
      {
        "level": 2,
        "class": "Ranger 2",
        "notes": "Fighting Style: Defense (+1 AC). Spells: Hunter's Mark, Ensnaring Strike"
      },
      {
        "level": 3,
        "class": "Ranger 3",
        "notes": "Swarmkeeper — Legion of Bees (+1d6 piercing), Mage Hand, Faerie Fire"
      },
      {
        "level": 4,
        "class": "Ranger 4",
        "notes": "Feat: Alert (+5 Initiative) OR +2 DEX"
      },
      {
        "level": 5,
        "class": "Ranger 5",
        "notes": "Extra Attack! Spells: Web (flammable!), Silence"
      },
      {
        "level": 6,
        "class": "Druid 1",
        "notes": "Cantrips: Shillelagh, Thorn Whip. Spells: Thunderwave, Healing Word, Create/Destroy Water"
      },
      {
        "level": 7,
        "class": "Druid 2",
        "notes": "Circle of Stars — Dragon Form (min 10 concentration!), FREE Guiding Bolt"
      },
      {
        "level": 8,
        "class": "Druid 3",
        "notes": "Spells: Spike Growth (amazing with Bee push!), Hold Person"
      },
      {
        "level": 9,
        "class": "Druid 4",
        "notes": "Feat: +2 DEX (to 18/20) OR Alert if not taken"
      },
      {
        "level": 10,
        "class": "Druid 5",
        "notes": "Wild Strikes. Spells: Call Lightning, Plant Growth, Sleet Storm"
      },
      {
        "level": 11,
        "class": "Druid 6",
        "notes": "Cosmic Omens — Consult Stars (Weal/Woe reaction), Owlbear form"
      },
      {
        "level": 12,
        "class": "Druid 7",
        "notes": "WOODLAND BEING! (holds YOUR concentration!), Ice Storm, Wall of Fire, Minor Elemental"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Chain Shirt +1", "notes": "Various vendors - solid early AC" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Myconid Colony - Shrouded in Shadow ability" },
        { "slot": "Hands", "itemName": "Gloves of the Growling Underdog", "notes": "Blighted Village - advantage when surrounded" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - Click Heels for double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement speed" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Grymforge - +2 acid damage on weapons" },
        { "slot": "Melee Weapon", "itemName": "Rapier +1", "notes": "Various - good finesse weapon" },
        { "slot": "Ranged Weapon", "itemName": "Longbow +1", "notes": "Various vendors - solid ranged option" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Armour of Landfall", "notes": "Last Light Inn - nature spell synergy, free Plant Growth" },
        { "slot": "Head", "itemName": "Helmet of Arcane Acuity", "notes": "Grymforge - stacking spell attack bonus" },
        { "slot": "Hands", "itemName": "Gloves of Belligerent Skies", "notes": "Gauntlet of Shar - Reverberation on thunder/lightning" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Grymforge - Misty Step, can't be Enwebbed" },
        { "slot": "Cloak", "itemName": "Vivacious Cloak", "notes": "Last Light Inn - temp HP on spell cast" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - advantage on WIS saves" },
        { "slot": "Ring 1", "itemName": "Ring of Arcane Synergy", "notes": "Last Light Inn - damage bonus after conditions" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Keep from Act 1" },
        { "slot": "Melee Weapon", "itemName": "Knife of the Undermountain King", "notes": "Grymforge - advantage in dim light, bonus crit" },
        { "slot": "Ranged Weapon", "itemName": "Titanstring Bow", "notes": "Last Light Inn - adds STR to damage" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Helldusk Armour", "notes": "House of Hope - best armor, fire immunity, flying" },
        { "slot": "Head", "itemName": "Helmet of Arcane Acuity", "notes": "Keep from Act 2 - essential for spell accuracy" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 weapon attacks, Rays of Fire" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Band of the Mystic Scoundrel", "notes": "Lower City - free Illusion/Enchantment after hit" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Keep - +2 acid damage" },
        { "slot": "Melee Weapon", "itemName": "Infernal Rapier", "notes": "House of Hope - summon Cambion" },
        { "slot": "Ranged Weapon", "itemName": "Gontr Mael", "notes": "Steel Watch Foundry - legendary bow, Guiding Bolt arrows" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "House of Grief - reflects projectiles (optional)" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "melee",
    "difficulty": "advanced",
    "tags": [
      "Hybrid Striker",
      "Helldusk",
      "Archery"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "druid",
          "levels": 6
        },
        {
          "classId": "ranger",
          "levels": 3
        },
        {
          "classId": "rogue",
          "levels": 3
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "arcane-archer",
    "title": "Arcane Archer",
    "slug": "arcane-archer",
    "summary": "Ranged DPS build featuring Warped Headband of Intellect, Bhaalist Armour, Adamantine Scale Mail.",
    "classId": "fighter",
    "subclassId": "eldritch-knight",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 14,
      "dexterity": 16,
      "constitution": 16,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Fighter 1",
        "notes": "Fighting Style: Defense (+1 AC) OR Archery (+2 ranged)"
      },
      {
        "level": 2,
        "class": "Fighter 2",
        "notes": "Action Surge! Extra action once per short rest"
      },
      {
        "level": 3,
        "class": "Fighter 3",
        "notes": "Arcane Archer — Cantrip: Guidance. Arrows: Banishing + Seeking (2/short rest)"
      },
      {
        "level": 4,
        "class": "Fighter 4",
        "notes": "Feat: Sharpshooter (-5 hit, +10 damage)"
      },
      {
        "level": 5,
        "class": "Fighter 5",
        "notes": "Extra Attack — two attacks per action"
      },
      {
        "level": 6,
        "class": "Fighter 6",
        "notes": "Feat: Crossbow Expert (no close range penalty, Piercing Shot)"
      },
      {
        "level": 7,
        "class": "Rogue 1",
        "notes": "Sneak Attack (+1d6 with advantage), Cunning Action basics"
      },
      {
        "level": 8,
        "class": "Rogue 2",
        "notes": "Cunning Action (Hide/Dash/Disengage as bonus)"
      },
      {
        "level": 9,
        "class": "Rogue 3",
        "notes": "Thief — EXTRA BONUS ACTION! More crossbow attacks"
      },
      {
        "level": 10,
        "class": "Ranger 1",
        "notes": "Favored Enemy: Bounty Hunter. Fighting Style: Defense (+1 AC stacks!). Spells: Hunter's Mark"
      },
      {
        "level": 11,
        "class": "Ranger 2",
        "notes": "Spells: Hail of Thorns or Longstrider"
      },
      {
        "level": 12,
        "class": "Ranger 3",
        "notes": "Gloom Stalker — Dread Ambusher (+3 init, +1d8 bonus attack first round!)"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Chain Shirt +1", "notes": "Various vendors - medium armor proficiency" },
        { "slot": "Head", "itemName": "Warped Headband of Intellect", "notes": "Blighted Village - sets INT to 17 for Arcane Archer" },
        { "slot": "Hands", "itemName": "Gloves of Archery", "notes": "Zhentarim Hideout - +2 ranged damage" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement on demand" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - repositioning" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Grymforge - +2 acid damage on weapons" },
        { "slot": "Ranged Weapon", "itemName": "Joltshooter", "notes": "Rescue the Grand Duke - lightning charges build" },
        { "slot": "Melee Weapon", "itemName": "Sword of Justice", "notes": "Paladins of Tyr - emergency melee" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Adamantine Scale Mail", "notes": "Grymforge - attackers get Reeling, crit immunity" },
        { "slot": "Head", "itemName": "Warped Headband of Intellect", "notes": "Keep from Act 1" },
        { "slot": "Hands", "itemName": "Gloves of Archery", "notes": "Keep from Act 1 or Legacy of the Masters from Gauntlet" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Grymforge - Misty Step, web immunity" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise Towers - disadvantage on attacks vs you" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - advantage on WIS saves" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Last Light Inn - advantage on attacks (risky!)" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Keep from Act 1" },
        { "slot": "Ranged Weapon", "itemName": "Titanstring Bow", "notes": "Last Light Inn - adds STR to damage" },
        { "slot": "Melee Weapon", "itemName": "Knife of the Undermountain King", "notes": "Grymforge - for close range" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Bhaalist Armour", "notes": "Bhaal Temple - piercing vulnerability aura on enemies" },
        { "slot": "Head", "itemName": "Warped Headband of Intellect", "notes": "Keep - INT for Arcane Archer arrows" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 attack, Rays of Fire" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "+1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Self-Same Trial - auto-crit once per long rest" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Keep - +2 acid damage" },
        { "slot": "Ranged Weapon", "itemName": "Gontr Mael", "notes": "Steel Watch Foundry - legendary bow, Guiding Bolt" },
        { "slot": "Offhand Weapon", "itemName": "Hellfire Hand Crossbow", "notes": "Lower City - dual wield option" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "ranged",
    "difficulty": "advanced",
    "tags": [
      "Ranged DPS",
      "Helldusk",
      "Archery",
      "Critical Hits"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "fighter",
          "levels": 8
        },
        {
          "classId": "rogue",
          "levels": 4
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "god-blade",
    "title": "God Blade",
    "slug": "god-blade",
    "summary": "Exceptionally powerful Bladesinger Wizard multiclassed with Paladin • Deal 500+ damage in a single turn with proper setup • Achieve 36+ AC for incredible survivability • Shadow Blade is your main weapon, scaling with spell slots",
    "classId": "sorcerer",
    "subclassId": "draconic-bloodline",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 14,
      "intelligence": 14,
      "wisdom": 8,
      "charisma": 13
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Wizard 1",
        "notes": "Cantrips: Blade Ward, Fire Bolt, Ray of Frost. Spells: Shield, Mage Armor, Magic Missile"
      },
      {
        "level": 2,
        "class": "Wizard 2",
        "notes": "Bladesinger — Bladesong (+Prof AC, +10ft move, advantage Acrobatics). Spells: Misty Step, Mirror Image"
      },
      {
        "level": 3,
        "class": "Wizard 3",
        "notes": "SHADOW BLADE — your main weapon! 2d8 psychic damage. Spell: Hold Person"
      },
      {
        "level": 4,
        "class": "Wizard 4",
        "notes": "Feat: +2 DEX (17→19). Cantrip: Shocking Grasp (melee escape)"
      },
      {
        "level": 5,
        "class": "Wizard 5",
        "notes": "Spells: Fireball, Haste, Counterspell"
      },
      {
        "level": 6,
        "class": "Wizard 6",
        "notes": "Extra Attack — both attacks can proc Divine Smite! Spell: Fly"
      },
      {
        "level": 7,
        "class": "Wizard 7",
        "notes": "Spells: Greater Invisibility, Dimension Door"
      },
      {
        "level": 8,
        "class": "Wizard 8",
        "notes": "Feat: +2 INT (for spell DC). Spell: Polymorph"
      },
      {
        "level": 9,
        "class": "Wizard 9",
        "notes": "Spells: Hold Monster, Wall of Force"
      },
      {
        "level": 10,
        "class": "Wizard 10",
        "notes": "Song of Defense (expend spell slots to reduce damage). Spell: Cone of Cold"
      },
      {
        "level": 11,
        "class": "Paladin 1",
        "notes": "Crown Paladin — Lay on Hands, Divine Sense"
      },
      {
        "level": 12,
        "class": "Paladin 2",
        "notes": "DIVINE SMITE — massive radiant damage per hit! Champion Challenge"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Robe of Summer", "notes": "Emerald Grove - fire resistance, light armor" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - free Scorching Ray" },
        { "slot": "Hands", "itemName": "Gloves of Missile Snaring", "notes": "Grove - reduces ranged damage" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility" },
        { "slot": "Ring 1", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Weapon", "itemName": "Shortsword +1", "notes": "Use Shadow Blade spell as main weapon when available" },
        { "slot": "Offhand", "itemName": "Dagger +1", "notes": "Backup finesse weapon" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Potent Robe", "notes": "Last Light Inn (Alfira) - CHA to cantrip damage" },
        { "slot": "Head", "itemName": "Diadem of Arcane Synergy", "notes": "Grymforge - condition to arcane acuity" },
        { "slot": "Hands", "itemName": "Gloves of Dexterity", "notes": "Gauntlet of Shar - sets DEX to 18" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Grymforge - Misty Step, web immunity" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise Towers - disadvantage on attacks vs you" },
        { "slot": "Amulet", "itemName": "Spellcrux Amulet", "notes": "Mindflayer Colony - recover spell slot" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Last Light Inn - advantage on attacks" },
        { "slot": "Ring 2", "itemName": "Ring of Arcane Synergy", "notes": "Last Light Inn - bonus damage after conditions" },
        { "slot": "Weapon", "itemName": "Sword of Clutching Umbra", "notes": "Gauntlet of Shar - shadow blade synergy" },
        { "slot": "Offhand", "itemName": "Rhapsody", "notes": "Gauntlet of Shar - stacking damage on kills" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Robe of the Weave", "notes": "Ramazith's Tower - +2 AC, +1 spell DC and attack" },
        { "slot": "Head", "itemName": "Diadem of Arcane Synergy", "notes": "Keep from Act 2" },
        { "slot": "Hands", "itemName": "Gloves of Dexterity", "notes": "Keep from Act 2 - sets DEX to 18" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Keep from Act 2" },
        { "slot": "Amulet", "itemName": "Spellcrux Amulet", "notes": "Keep - essential for spell slot recovery" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Self-Same Trial - auto-crit once per long rest" },
        { "slot": "Ring 2", "itemName": "Shifting Corpus Ring", "notes": "Cazador's Palace - +1 AC, invisible condition" },
        { "slot": "Weapon", "itemName": "Shadow Blade (spell)", "notes": "Conjured weapon - scales with spell slot level" },
        { "slot": "Offhand", "itemName": "Rhapsody", "notes": "Keep from Act 2 - stacking bonus" }
      ]
    },
    "gameplayTips": "Exceptionally powerful Bladesinger Wizard multiclassed with Paladin • Deal 500+ damage in a single turn with proper setup • Achieve 36+ AC for incredible survivability • Shadow Blade is your main weapon, scaling with spell slots",
    "playstyle": "melee",
    "difficulty": "advanced",
    "tags": [
      "Nova Striker",
      "Critical Hits"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "sorcerer",
          "levels": 6
        },
        {
          "classId": "paladin",
          "levels": 2
        },
        {
          "classId": "warlock",
          "levels": 4
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "hexwing-phantom",
    "title": "Hexwing Phantom",
    "slug": "hexwing-phantom",
    "summary": "S+ tier multiclass utilizing Patch 8 subclasses • Elusive supernatural master duelist with swashbuckler's dirty tricks • Hexblade's cursed power + swarmkeeper's eerie moth swarm • Untouchable phantom with high burst and mobility",
    "classId": "warlock",
    "subclassId": "the-archfey",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 17
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Rogue 1",
        "notes": "Sneak Attack (1d6), Expertise: Stealth + Sleight of Hand"
      },
      {
        "level": 2,
        "class": "Rogue 2",
        "notes": "Cunning Action — Dash, Disengage, Hide as bonus action"
      },
      {
        "level": 3,
        "class": "Rogue 3",
        "notes": "Swashbuckler — Fancy Footwork (free disengage!), Rakish Sneak Attack (1v1 = Sneak Attack!)"
      },
      {
        "level": 4,
        "class": "Rogue 4",
        "notes": "Dirty Tricks unlocked! Feat: +2 CHA (to 19)"
      },
      {
        "level": 5,
        "class": "Warlock 1",
        "notes": "Hexblade — CHA to attack/damage, Hexblade's Curse. Cantrips: Booming Blade, Eldritch Blast. Spells: Hex, Shield"
      },
      {
        "level": 6,
        "class": "Warlock 2",
        "notes": "Invocations: Agonizing Blast, Repelling Blast. Spell: Armor of Agathys"
      },
      {
        "level": 7,
        "class": "Warlock 3",
        "notes": "Pact of the Blade (CHA weapons!). Spells: Darkness, Misty Step"
      },
      {
        "level": 8,
        "class": "Warlock 4",
        "notes": "Feat: +2 CHA (to 21 with Birthright). Cantrip: Minor Illusion"
      },
      {
        "level": 9,
        "class": "Warlock 5",
        "notes": "Extra Attack! Deepened Pact, Invocation: Devil's Sight. Spell: Counterspell"
      },
      {
        "level": 10,
        "class": "Ranger 1",
        "notes": "Favored Enemy: Mage Breaker (Arcana prof). Natural Explorer: Urban Tracker. Spells: Hunter's Mark, Cure Wounds"
      },
      {
        "level": 11,
        "class": "Ranger 2",
        "notes": "Fighting Style: Defense (+1 AC). Spell: Ensnaring Strike"
      },
      {
        "level": 12,
        "class": "Ranger 3",
        "notes": "Swarmkeeper (Moths) — Gathered Swarm: +1d6 psychic, OR blind enemy, OR teleport 4.5m! 🦋"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Leather Armour +1", "notes": "Various vendors - light armor for stealth" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Myconid Colony - Shrouded in Shadow ability" },
        { "slot": "Hands", "itemName": "Gloves of Thievery", "notes": "Zhentarim Hideout - +5 Sleight of Hand" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement, essential" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility spell" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement speed" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Melee Weapon", "itemName": "Rapier +1", "notes": "Various - finesse for Sneak Attack" },
        { "slot": "Offhand", "itemName": "Shortsword +1", "notes": "Dual wield option" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Studded Leather Armour +2", "notes": "Moonrise Towers - better AC, still light" },
        { "slot": "Head", "itemName": "Birthright", "notes": "Last Light Inn - +2 CHA, essential for Hexblade" },
        { "slot": "Hands", "itemName": "Gloves of Dexterity", "notes": "Gauntlet of Shar - sets DEX to 18" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Keep from Act 1 - too valuable to replace" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Moonrise Towers - disadvantage on attacks vs you" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - advantage on WIS saves" },
        { "slot": "Ring 1", "itemName": "Risky Ring", "notes": "Last Light Inn - advantage on attacks" },
        { "slot": "Ring 2", "itemName": "Ring of Evasion", "notes": "Moonrise Towers - Evasion reaction" },
        { "slot": "Melee Weapon", "itemName": "Knife of the Undermountain King", "notes": "Grymforge - advantage in dim light, crit range" },
        { "slot": "Offhand", "itemName": "Shortsword of First Blood", "notes": "Moonrise - bonus damage to full HP targets" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Armour of Persistence", "notes": "Lower City - Blade Ward, resistance, and Momentum" },
        { "slot": "Head", "itemName": "Birthright", "notes": "Keep from Act 2 - +2 CHA" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 weapon attacks, Rays of Fire" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Keep - Click Heels is irreplaceable" },
        { "slot": "Cloak", "itemName": "Cloak of Displacement", "notes": "Keep from Act 2" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Self-Same Trial - auto-crit once per long rest" },
        { "slot": "Ring 2", "itemName": "Ring of Evasion", "notes": "Keep from Act 2" },
        { "slot": "Melee Weapon", "itemName": "The Dancing Breeze", "notes": "Rivington - high crit, momentum on hit" },
        { "slot": "Offhand", "itemName": "Knife of the Undermountain King", "notes": "Keep from Act 2" }
      ]
    },
    "gameplayTips": "S+ tier multiclass utilizing Patch 8 subclasses • Elusive supernatural master duelist with swashbuckler's dirty tricks • Hexblade's cursed power + swarmkeeper's eerie moth swarm • Untouchable phantom with high burst and mobility",
    "playstyle": "hybrid",
    "difficulty": "advanced",
    "tags": [
      "Duelist",
      "Helldusk",
      "Critical Hits"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "warlock",
          "levels": 5
        },
        {
          "classId": "sorcerer",
          "levels": 4
        },
        {
          "classId": "paladin",
          "levels": 3
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "lightning-ek",
    "title": "Lightning EK",
    "slug": "lightning-ek",
    "summary": "Gish Fighter build featuring Charge-Bound Warhammer, Markoheshkir, The Joltshooter.",
    "classId": "fighter",
    "subclassId": "eldritch-knight",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 16,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Fighter 1",
        "notes": "Fighting Style: Defense. Second Wind"
      },
      {
        "level": 2,
        "class": "Fighter 2",
        "notes": "Action Surge!"
      },
      {
        "level": 3,
        "class": "Fighter 3",
        "notes": "Eldritch Knight — Cantrips: Booming Blade, Shocking Grasp. Spells: Magic Missile, Shield"
      },
      {
        "level": 4,
        "class": "Fighter 4",
        "notes": "Spell: Thunder Wave. Feat: Dual Wielder OR Alert"
      },
      {
        "level": 5,
        "class": "Fighter 5",
        "notes": "Extra Attack — major power spike!"
      },
      {
        "level": 6,
        "class": "Fighter 6",
        "notes": "Feat: Alert OR Tavern Brawler"
      },
      {
        "level": 7,
        "class": "Fighter 7",
        "notes": "WAR MAGIC — Booming Blade triggers bonus attack! Spell: Scorching Ray"
      },
      {
        "level": 8,
        "class": "Fighter 8",
        "notes": "Spells: Hold Person, Misty Step. Feat: Savage Attacker"
      },
      {
        "level": 9,
        "class": "Fighter 9",
        "notes": "Indomitable (reroll failed save)"
      },
      {
        "level": 10,
        "class": "Fighter 10",
        "notes": "ELDRITCH STRIKE — weapons impose disadvantage on saves!"
      },
      {
        "level": 11,
        "class": "Fighter 11",
        "notes": "THREE attacks per action! With War Magic: 4 total!"
      },
      {
        "level": 12,
        "class": "Fighter 12",
        "notes": "Feat: Sentinel, Lucky, or ASI"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Chain Mail", "notes": "Starting gear - heavy armor proficiency" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - free Scorching Ray" },
        { "slot": "Hands", "itemName": "Gloves of the Growling Underdog", "notes": "Blighted Village - advantage when surrounded" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - essential mobility" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - repositioning" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Melee Weapon", "itemName": "Sword of Justice", "notes": "Paladins of Tyr - Tyr's Protection shield spell" },
        { "slot": "Ranged Weapon", "itemName": "Joltshooter", "notes": "Rescue the Duke - lightning charges build starts!" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Adamantine Splint Armour", "notes": "Grymforge - crit immunity, attackers get Reeling" },
        { "slot": "Head", "itemName": "Helmet of Arcane Acuity", "notes": "Grymforge - stacking spell accuracy" },
        { "slot": "Hands", "itemName": "Gloves of Belligerent Skies", "notes": "Gauntlet of Shar - Reverberation on thunder/lightning" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation stacking" },
        { "slot": "Cloak", "itemName": "Thunderskin Cloak", "notes": "Moonrise Towers - +1 lightning charges, shocking grasp" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - WIS saves" },
        { "slot": "Ring 1", "itemName": "Ring of Elemental Infusion", "notes": "Last Light Inn - lightning bonus to weapons" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Keep or find better" },
        { "slot": "Melee Weapon", "itemName": "Charge-Bound Warhammer", "notes": "Last Light Inn - lightning charges on hit" },
        { "slot": "Ranged Weapon", "itemName": "Joltshooter", "notes": "Keep from Act 1 - 2 charges per hit" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Armour of Persistence", "notes": "Lower City - Blade Ward, resistance" },
        { "slot": "Head", "itemName": "Helmet of Arcane Acuity", "notes": "Keep from Act 2" },
        { "slot": "Hands", "itemName": "Gloves of Belligerent Skies", "notes": "Keep from Act 2" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Thunderskin Cloak", "notes": "Keep from Act 2" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Ring of Elemental Infusion", "notes": "Keep from Act 2" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Alternative option for acid damage" },
        { "slot": "Melee Weapon", "itemName": "Charge-Bound Warhammer", "notes": "Keep - core lightning weapon" },
        { "slot": "Staff", "itemName": "Markoheshkir", "notes": "Ramazith's Tower - Kereska's Favor lightning mode" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "hybrid",
    "difficulty": "advanced",
    "tags": [
      "Gish Fighter",
      "Staff"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "fighter",
          "levels": 8
        },
        {
          "classId": "cleric",
          "levels": 2
        },
        {
          "classId": "wizard",
          "levels": 2
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "magic-missile",
    "title": "Magic Missile Master",
    "slug": "magic-missile",
    "summary": "Guaranteed DPS build featuring Psychic Spark, The Spellsparkler, Markoheshkir.",
    "classId": "sorcerer",
    "subclassId": "evocation",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 14,
      "constitution": 14,
      "intelligence": 17,
      "wisdom": 10,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Wizard 1",
        "notes": "Evocation School. Cantrips: Fire Bolt, Ray of Frost. Spells: Magic Missile, Shield, Mage Armour"
      },
      {
        "level": 2,
        "class": "Wizard 2",
        "notes": "Arcane Recovery. Spell: Scorching Ray (triggers Lightning Charges!)"
      },
      {
        "level": 3,
        "class": "Wizard 3",
        "notes": "Spells: Misty Step, Mirror Image, Hold Person"
      },
      {
        "level": 4,
        "class": "Wizard 4",
        "notes": "Feat: +2 INT (to 18, or 19 with Hag Hair)"
      },
      {
        "level": 5,
        "class": "Wizard 5",
        "notes": "Spells: Fireball, Counterspell, Haste"
      },
      {
        "level": 6,
        "class": "Wizard 6",
        "notes": "Potent Cantrip — cantrips deal half damage even on successful saves"
      },
      {
        "level": 7,
        "class": "Wizard 7",
        "notes": "Spells: Greater Invisibility, Dimension Door"
      },
      {
        "level": 8,
        "class": "Wizard 8",
        "notes": "Feat: +2 INT (to 20)"
      },
      {
        "level": 9,
        "class": "Wizard 9",
        "notes": "Spells: Hold Monster, Cone of Cold"
      },
      {
        "level": 10,
        "class": "Wizard 10",
        "notes": "EMPOWERED EVOCATION — +INT to EACH dart! Magic Missile = +5 per dart!"
      },
      {
        "level": 11,
        "class": "Fighter 1",
        "notes": "Fighting Style: Defense (+1 AC), Second Wind"
      },
      {
        "level": 12,
        "class": "Fighter 2",
        "notes": "ACTION SURGE — cast Magic Missile TWICE per turn!"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Robe of Summer", "notes": "Emerald Grove - fire resistance" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - free Scorching Ray" },
        { "slot": "Hands", "itemName": "Gloves of Missile Snaring", "notes": "Grove - ranged damage reduction" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - mobility" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free repositioning" },
        { "slot": "Ring 1", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Weapon", "itemName": "The Spellsparkler", "notes": "Rescue Counselor Florrick - lightning charges on spell hit!" },
        { "slot": "Shield", "itemName": "Wood Woad Shield", "notes": "Grove - +1 AC, nature magic" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Potent Robe", "notes": "Last Light Inn (Alfira) - CHA to cantrip damage" },
        { "slot": "Head", "itemName": "Psychic Spark", "notes": "Last Light Inn - extra Magic Missile dart!" },
        { "slot": "Hands", "itemName": "Quickspell Gloves", "notes": "Last Light Inn - free cantrip after spell" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1" },
        { "slot": "Amulet", "itemName": "Spellcrux Amulet", "notes": "Mindflayer Colony - recover spell slot" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Last Light Inn - Radiating Orb on spell damage" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Gauntlet - +2 radiant to illuminated targets" },
        { "slot": "Weapon", "itemName": "The Spellsparkler", "notes": "Keep - essential for lightning charges" },
        { "slot": "Shield", "itemName": "Sentinel Shield", "notes": "Grymforge - advantage on Initiative" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Robe of the Weave", "notes": "Ramazith's Tower - +2 AC, +1 spell DC/attack" },
        { "slot": "Head", "itemName": "Psychic Spark", "notes": "Keep from Act 2 - essential for extra dart" },
        { "slot": "Hands", "itemName": "Quickspell Gloves", "notes": "Keep from Act 2" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of the Weave", "notes": "Sorcerous Sundries - +1 spell DC and spell save" },
        { "slot": "Amulet", "itemName": "Spellcrux Amulet", "notes": "Keep from Act 2" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Keep from Act 2" },
        { "slot": "Ring 2", "itemName": "Callous Glow Ring", "notes": "Keep from Act 2" },
        { "slot": "Weapon", "itemName": "Markoheshkir", "notes": "Ramazith's Tower - legendary staff, Kereska's Favor" },
        { "slot": "Offhand", "itemName": "The Spellsparkler", "notes": "Keep for lightning charges synergy" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "hybrid",
    "difficulty": "intermediate",
    "tags": [
      "Guaranteed DPS",
      "Staff"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "sorcerer",
          "levels": 6
        },
        {
          "classId": "wizard",
          "levels": 6
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "open-hand-monk",
    "title": "Open Hand Monk",
    "slug": "open-hand-monk",
    "summary": "Unarmed Striker build featuring Gloves of Soul Catching, Vest of Soul Rejuvenation, Haste Helm.",
    "classId": "monk",
    "subclassId": "way-of-the-open-hand",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 15,
      "intelligence": 8,
      "wisdom": 16,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Monk 1",
        "notes": "Unarmored Defense (WIS to AC), Martial Arts, Flurry of Blows (2 bonus attacks)"
      },
      {
        "level": 2,
        "class": "Monk 2",
        "notes": "Ki Points, +3m movement, Patient Defense, Step of the Wind"
      },
      {
        "level": 3,
        "class": "Monk 3",
        "notes": "Way of the Open Hand — Flurry: Topple/Push/Stagger, Deflect Missiles"
      },
      {
        "level": 4,
        "class": "Monk 4",
        "notes": "Feat: Tavern Brawler (+STR twice to unarmed!), +1 CON"
      },
      {
        "level": 5,
        "class": "Monk 5",
        "notes": "Extra Attack (3 attacks/action), Stunning Strike"
      },
      {
        "level": 6,
        "class": "Monk 6",
        "notes": "Ki-Empowered Strikes (magical), Manifestation of Body (+1d4), Wholeness of Body"
      },
      {
        "level": 7,
        "class": "Monk 7",
        "notes": "Evasion (no damage on DEX save success), Stillness of Mind"
      },
      {
        "level": 8,
        "class": "Monk 8",
        "notes": "Feat: +2 DEX or +2 WIS (both add to AC)"
      },
      {
        "level": 9,
        "class": "Monk 9",
        "notes": "Ki Resonation — Punch (mark target FREE), Blast (AOE explosion!), +6m jump"
      },
      {
        "level": 10,
        "class": "Rogue 1",
        "notes": "Sneak Attack (+1d6 with advantage), Expertise: Athletics"
      },
      {
        "level": 11,
        "class": "Rogue 2",
        "notes": "Cunning Action (Hide/Dash/Disengage as bonus — no Ki cost!)"
      },
      {
        "level": 12,
        "class": "Rogue 3",
        "notes": "Thief — EXTRA BONUS ACTION! Potentially 3 bonus actions per turn!"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "None (Unarmored)", "notes": "Monk's Unarmored Defense - AC = 10 + DEX + WIS" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - ranged option" },
        { "slot": "Hands", "itemName": "Gloves of Battling", "notes": "Early vendor - +1 attack rolls on unarmed" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - Click Heels essential for mobility" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - repositioning" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement speed" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Melee Weapon", "itemName": "Quarterstaff +1", "notes": "Backup weapon, fists are often better" },
        { "slot": "Consumable", "itemName": "Hill Giant Elixir", "notes": "Auntie Ethel's lair - sets STR to 21!" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "None (Unarmored)", "notes": "Stay unarmored for defense bonus" },
        { "slot": "Head", "itemName": "Haste Helm", "notes": "Grymforge - free Momentum on combat start" },
        { "slot": "Hands", "itemName": "Gloves of Crushing", "notes": "Gauntlet of Shar - +2 unarmed damage" },
        { "slot": "Feet", "itemName": "Boots of Uninhibited Kushigo", "notes": "Last Light Inn - +WIS to unarmed damage" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - advantage on WIS saves" },
        { "slot": "Ring 1", "itemName": "Ring of Free Action", "notes": "Last Light Inn - can't be Paralyzed" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Keep from Act 1" },
        { "slot": "Melee Weapon", "itemName": "Quarterstaff +2", "notes": "Backup, keep using fists" },
        { "slot": "Consumable", "itemName": "Hill Giant Elixir", "notes": "Find more or craft - essential for damage" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Vest of Soul Rejuvenation", "notes": "Mindflayer Colony - heal on save success, advantage vs magic" },
        { "slot": "Head", "itemName": "Haste Helm", "notes": "Keep from Act 2" },
        { "slot": "Hands", "itemName": "Gloves of Soul Catching", "notes": "House of Hope - +1d10 force, heal or bonus damage" },
        { "slot": "Feet", "itemName": "Boots of Uninhibited Kushigo", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from earlier" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Self-Same Trial - auto-crit once per long rest" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Keep - +1 AC" },
        { "slot": "Melee Weapon", "itemName": "Unarmed (Gloves of Soul Catching)", "notes": "Fists are your best weapons with these gloves" },
        { "slot": "Consumable", "itemName": "Hill Giant Elixir", "notes": "Sets STR to 21 - essential for Tavern Brawler damage" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "melee",
    "difficulty": "beginner",
    "tags": [
      "Unarmed Striker",
      "Unarmed",
      "Critical Hits",
      "Elixir Build"
    ],
    "isMulticlass": false,
    "multiclassInfo": null,
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "beast-master",
    "title": "Beast Master",
    "slug": "beast-master",
    "summary": "Stealth Striker build featuring Ring of Shadow Blade, Phalar Aluve, Cold Snap.",
    "classId": "ranger",
    "subclassId": "beast-master",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 16,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 8
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Ranger 1",
        "notes": "Ranger Knight (heavy armor) or Bounty Hunter. Wasteland Wanderer: Fire"
      },
      {
        "level": 2,
        "class": "Ranger 2",
        "notes": "Spells: Hunter's Mark, Ensnaring Strike, Longstrider. Fighting Style: Defense"
      },
      {
        "level": 3,
        "class": "Ranger 3",
        "notes": "Beast Master subclass. Companion: Ravens or Bear"
      },
      {
        "level": 4,
        "class": "Ranger 4",
        "notes": "Feat: +2 DEX (19) or Alert"
      },
      {
        "level": 5,
        "class": "Ranger 5",
        "notes": "Extra Attack + Companion's Bond. Spell: Pass Without Trace"
      },
      {
        "level": 6,
        "class": "Ranger 6",
        "notes": "Favored Enemy: Bounty Hunter. Wasteland Wanderer: Poison/Cold"
      },
      {
        "level": 7,
        "class": "Ranger 7",
        "notes": "Exceptional Training. Spell: Spike Growth"
      },
      {
        "level": 8,
        "class": "Ranger 8",
        "notes": "Land's Stride. Feat: +2 DEX (20) or Alert"
      },
      {
        "level": 9,
        "class": "Ranger 9",
        "notes": "Spell: Conjure Barrage or Lightning Arrow"
      },
      {
        "level": 10,
        "class": "Ranger 10",
        "notes": "Hide in Plain Sight. Mage Breaker. Natural Explorer"
      },
      {
        "level": 11,
        "class": "Ranger 11",
        "notes": "Bestial Fury (companion Extra Attack!). Spell: Lightning Arrow"
      },
      {
        "level": 12,
        "class": "Cleric 1",
        "notes": "War Domain. 3 bonus action attacks/long rest! Spells: Command, Healing Word"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Scale Mail +1", "notes": "Various vendors - medium armor for ranger" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Myconid Colony - Shrouded in Shadow" },
        { "slot": "Hands", "itemName": "Gloves of the Growling Underdog", "notes": "Blighted Village - advantage when surrounded" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement essential" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - repositioning" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement speed" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Melee Weapon", "itemName": "Phalar Aluve", "notes": "Underdark - Sing ability buffs party and companion!" },
        { "slot": "Ranged Weapon", "itemName": "Longbow +1", "notes": "Various vendors - solid ranged option" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Gauntlet of Shar - +2 AC medium armor" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Keep from Act 1" },
        { "slot": "Hands", "itemName": "Craterflesh Gloves", "notes": "Gauntlet of Shar - extra attacks on Momentum" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation on conditions" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - advantage WIS saves" },
        { "slot": "Ring 1", "itemName": "Shadowcloaked Ring", "notes": "Last Light Inn - obscured in shadow" },
        { "slot": "Ring 2", "itemName": "Strange Conduit Ring", "notes": "Last Light Inn - psychic damage on concentration" },
        { "slot": "Melee Weapon", "itemName": "Knife of the Undermountain King", "notes": "Grymforge - advantage in dim light" },
        { "slot": "Ranged Weapon", "itemName": "Titanstring Bow", "notes": "Last Light Inn - adds STR to damage" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Keep from Act 2" },
        { "slot": "Head", "itemName": "Circle of Hunting", "notes": "Lower City - bonus to companion attacks" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 attack, Rays of Fire" },
        { "slot": "Feet", "itemName": "Evasive Shoes", "notes": "Lower City - +1 AC, free Blur" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from earlier" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Self-Same Trial - auto-crit per long rest" },
        { "slot": "Ring 2", "itemName": "Ring of Shadow Blade", "notes": "Lower City - free Shadow Blade spell" },
        { "slot": "Melee Weapon", "itemName": "Cold Snap", "notes": "Lower City - creates ice surface, cold damage" },
        { "slot": "Offhand", "itemName": "Knife of the Undermountain King", "notes": "Keep from Act 2" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "melee",
    "difficulty": "intermediate",
    "tags": [
      "Stealth Striker",
      "Helldusk",
      "Critical Hits"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "ranger",
          "levels": 5
        },
        {
          "classId": "rogue",
          "levels": 4
        },
        {
          "classId": "fighter",
          "levels": 3
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "gloomstalker",
    "title": "Gloomstalker",
    "slug": "gloomstalker",
    "summary": "Ranged DPS build featuring Titanstring Bow, Gontr Mael, Phalar Aluve.",
    "classId": "ranger",
    "subclassId": "gloom-stalker",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 10,
      "dexterity": 17,
      "constitution": 14,
      "intelligence": 8,
      "wisdom": 16,
      "charisma": 10
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Ranger 1",
        "notes": "Bounty Hunter or Ranger Knight. Beast Tamer for Raven familiar"
      },
      {
        "level": 2,
        "class": "Ranger 2",
        "notes": "Fighting Style: Archery. Spells: Hunter's Mark, Ensnaring Strike"
      },
      {
        "level": 3,
        "class": "Ranger 3",
        "notes": "Gloomstalker subclass. Dread Ambusher, Darkvision, Umbral Shroud"
      },
      {
        "level": 4,
        "class": "Ranger 4",
        "notes": "Feat: +2 DEX (18) or Sharpshooter"
      },
      {
        "level": 5,
        "class": "Ranger 5",
        "notes": "Extra Attack. Spells: Misty Step, Pass Without Trace"
      },
      {
        "level": 6,
        "class": "Ranger 6",
        "notes": "Favored Enemy: Ranger Knight. Natural Explorer: Fire"
      },
      {
        "level": 7,
        "class": "Ranger 7",
        "notes": "Iron Mind (+4 WIS/INT saves). Spell: Spike Growth"
      },
      {
        "level": 8,
        "class": "Ranger 8",
        "notes": "Land's Stride. Feat: Sharpshooter or +2 DEX"
      },
      {
        "level": 9,
        "class": "Ranger 9",
        "notes": "Spell: Lightning Arrow or Conjure Barrage"
      },
      {
        "level": 10,
        "class": "Ranger 10",
        "notes": "Hide in Plain Sight. Natural Explorer: Cold"
      },
      {
        "level": 11,
        "class": "Ranger 11",
        "notes": "Stalker's Flurry (misses = free attacks!). Spell: Plant Growth"
      },
      {
        "level": 12,
        "class": "Ranger 12",
        "notes": "Feat: Alert (+5 initiative) or Crossbow Expert or +2 DEX"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Scale Mail +1", "notes": "Various vendors - medium armor for archery" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Myconid Colony - Shrouded in Shadow" },
        { "slot": "Hands", "itemName": "Gloves of Archery", "notes": "Zhentarim Hideout - +2 ranged damage" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - mobility for positioning" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - repositioning" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ranged Weapon", "itemName": "Joltshooter", "notes": "Rescue the Duke - lightning charges" },
        { "slot": "Melee Weapon", "itemName": "Phalar Aluve", "notes": "Underdark - Sing buff for party" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Gauntlet of Shar - +2 AC medium armor" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Keep - stealth from darkness" },
        { "slot": "Hands", "itemName": "Gloves of Belligerent Skies", "notes": "Gauntlet of Shar - Reverberation on lightning" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Grymforge - Misty Step, web immunity" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - WIS saves" },
        { "slot": "Ring 1", "itemName": "Eversight Ring", "notes": "Last Light Inn - immunity to Blindness" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Grymforge - +2 acid damage" },
        { "slot": "Ranged Weapon", "itemName": "Titanstring Bow", "notes": "Last Light Inn - adds STR to damage" },
        { "slot": "Melee Weapon", "itemName": "Phalar Aluve", "notes": "Keep from Act 1" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Keep from Act 2" },
        { "slot": "Head", "itemName": "Mask of Soul Perception", "notes": "Lower City - +2 attack, Initiative, perception" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 attack, Rays of Fire" },
        { "slot": "Feet", "itemName": "Evasive Shoes", "notes": "Lower City - +1 AC, free Blur" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from earlier" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Band of the Mystic Scoundrel", "notes": "Lower City - free spell after weapon hit" },
        { "slot": "Ring 2", "itemName": "Caustic Band", "notes": "Keep from Act 2" },
        { "slot": "Ranged Weapon", "itemName": "Gontr Mael", "notes": "Steel Watch Foundry - legendary bow, Guiding Bolt" },
        { "slot": "Melee Weapon", "itemName": "Phalar Aluve", "notes": "Keep - Shriek for debuffs" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "ranged",
    "difficulty": "advanced",
    "tags": [
      "Ranged DPS",
      "Helldusk",
      "Archery"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "ranger",
          "levels": 5
        },
        {
          "classId": "rogue",
          "levels": 4
        },
        {
          "classId": "fighter",
          "levels": 3
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "dark-knight",
    "title": "Dark Knight",
    "slug": "dark-knight",
    "summary": "Extremely powerful Shadow Paladin combining darkness with Divine Smite • Shadow Blade becomes a monster weapon when upcasted (doubled with Resonance Stone) • Fight from your own darkness bubble — enemies blinded, you see perfectly • Booming Blade + Divine Smite + Shadow Blade = 128+ damage per hit",
    "classId": "paladin",
    "subclassId": "oathbreaker",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 16
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Sorcerer 1",
        "notes": "Shadow Magic subclass. Superior Darkvision, Strength of the Grave. Cantrips: Booming Blade, Mage Hand, Shocking Grasp, Fire Bolt. Spells: Shield, Magic Missile"
      },
      {
        "level": 2,
        "class": "Sorcerer 2",
        "notes": "Metamagic: Twinned Spell, Distant Spell. Spell: Thunderwave"
      },
      {
        "level": 3,
        "class": "Sorcerer 3",
        "notes": "Metamagic: Quicken Spell. Spells: Shadow Blade, Hold Person"
      },
      {
        "level": 4,
        "class": "Sorcerer 4",
        "notes": "Feat: +2 CHA (18). Spell: Misty Step"
      },
      {
        "level": 5,
        "class": "Sorcerer 5",
        "notes": "Spells: Counterspell, Haste"
      },
      {
        "level": 6,
        "class": "Sorcerer 6",
        "notes": "Hound of Ill Omen (shadow dog). Spell: Fireball"
      },
      {
        "level": 7,
        "class": "Sorcerer 7",
        "notes": "Spell: Ice Storm"
      },
      {
        "level": 8,
        "class": "Paladin 1",
        "notes": "Oath of Vengeance. Lay on Hands, Divine Sense"
      },
      {
        "level": 9,
        "class": "Paladin 2",
        "notes": "Divine Smite! Fighting Style: Defense (+1 AC). Spells: Command, Bless"
      },
      {
        "level": 10,
        "class": "Paladin 3",
        "notes": "Vow of Enmity (advantage for 10 turns!). Spells: Hunter's Mark, Bane"
      },
      {
        "level": 11,
        "class": "Paladin 4",
        "notes": "Feat: +2 CHA (20). Spell: Shield of Faith"
      },
      {
        "level": 12,
        "class": "Paladin 5",
        "notes": "Extra Attack! Spells: Hold Person, Misty Step"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Robe of Summer", "notes": "Emerald Grove - fire resistance" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - free Scorching Ray" },
        { "slot": "Hands", "itemName": "Gloves of Missile Snaring", "notes": "Grove - ranged damage reduction" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility" },
        { "slot": "Ring 1", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Weapon", "itemName": "Rapier +1", "notes": "Use Shadow Blade when you get it at level 3" },
        { "slot": "Shield", "itemName": "Wood Woad Shield", "notes": "Grove - +1 AC" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Gauntlet of Shar - +2 AC medium armor" },
        { "slot": "Head", "itemName": "Diadem of Arcane Synergy", "notes": "Grymforge - arcane acuity from conditions" },
        { "slot": "Hands", "itemName": "Gloves of the Battlemage's Power", "notes": "Grymforge - arcane acuity on weapon hit" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation stacking" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1" },
        { "slot": "Amulet", "itemName": "Spellcrux Amulet", "notes": "Mindflayer Colony - recover spell slot" },
        { "slot": "Ring 1", "itemName": "Shadowcloaked Ring", "notes": "Last Light Inn - obscured in shadow" },
        { "slot": "Ring 2", "itemName": "Strange Conduit Ring", "notes": "Last Light Inn - psychic on concentration" },
        { "slot": "Weapon", "itemName": "Shadow Blade (spell)", "notes": "Your main weapon - upcast for more damage" },
        { "slot": "Offhand", "itemName": "Rhapsody", "notes": "Gauntlet of Shar - stacking damage on kills" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Keep from Act 2" },
        { "slot": "Head", "itemName": "Diadem of Arcane Synergy", "notes": "Keep from Act 2" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 attack, Rays of Fire" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from earlier" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Ring of Elemental Infusion", "notes": "Alternative - elemental weapon bonus" },
        { "slot": "Ring 2", "itemName": "Strange Conduit Ring", "notes": "Keep from Act 2" },
        { "slot": "Weapon", "itemName": "Shadow Blade (spell)", "notes": "Upcast to level 6 for maximum damage" },
        { "slot": "Staff", "itemName": "Markoheshkir", "notes": "Ramazith's Tower - use with Darkness spell" },
        { "slot": "Special", "itemName": "Resonance Stone", "notes": "Mindflayer Colony - doubles Shadow Blade" }
      ]
    },
    "gameplayTips": "Extremely powerful Shadow Paladin combining darkness with Divine Smite • Shadow Blade becomes a monster weapon when upcasted (doubled with Resonance Stone) • Fight from your own darkness bubble — enemies blinded, you see perfectly • Booming Blade + Divine Smite + Shadow Blade = 128+ damage per hit",
    "playstyle": "melee",
    "difficulty": "advanced",
    "tags": [
      "Nova Striker",
      "Helldusk",
      "Staff"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "paladin",
          "levels": 6
        },
        {
          "classId": "sorcerer",
          "levels": 6
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "swashbuckler",
    "title": "Swashbuckler",
    "slug": "swashbuckler",
    "summary": "Melee Duelist build featuring Crimson Mischief, Blade of the First Blood, Knife of the Undermountain King.",
    "classId": "rogue",
    "subclassId": "thief",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 17,
      "constitution": 16,
      "intelligence": 8,
      "wisdom": 10,
      "charisma": 14
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Rogue 1",
        "notes": "Sneak Attack 1d6. Skills: Stealth, Sleight of Hand, Persuasion, Perception"
      },
      {
        "level": 2,
        "class": "Rogue 2",
        "notes": "Cunning Action: Bonus action Hide, Dash, Disengage"
      },
      {
        "level": 3,
        "class": "Rogue 3",
        "notes": "Swashbuckler subclass. Fancy Footwork, Rakish Audacity. Sneak Attack 2d6"
      },
      {
        "level": 4,
        "class": "Rogue 4",
        "notes": "Dirty Tricks! Feat: +2 DEX (18)"
      },
      {
        "level": 5,
        "class": "Rogue 5",
        "notes": "Uncanny Dodge. Sneak Attack 3d6"
      },
      {
        "level": 6,
        "class": "Rogue 6",
        "notes": "Expertise: Acrobatics, Deception/Intimidation"
      },
      {
        "level": 7,
        "class": "Rogue 7",
        "notes": "Evasion. Sneak Attack 4d6"
      },
      {
        "level": 8,
        "class": "Rogue 8",
        "notes": "Feat: +2 DEX (20) or Alert"
      },
      {
        "level": 9,
        "class": "Rogue 9",
        "notes": "Panache. Sneak Attack 5d6"
      },
      {
        "level": 10,
        "class": "Rogue 10",
        "notes": "Feat: Alert or Defensive Duelist"
      },
      {
        "level": 11,
        "class": "Rogue 11",
        "notes": "Reliable Talent. Sneak Attack 6d6"
      },
      {
        "level": 12,
        "class": "Rogue 12",
        "notes": "Feat: Defensive Duelist, Alert, or Savage Attacker"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Leather Armour +1", "notes": "Various vendors - light armor for stealth" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Myconid Colony - Shrouded in Shadow" },
        { "slot": "Hands", "itemName": "Gloves of Thievery", "notes": "Zhentarim Hideout - +5 Sleight of Hand" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement essential" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - repositioning" },
        { "slot": "Ring 1", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Ring 2", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Melee Weapon", "itemName": "Rapier +1", "notes": "Various - finesse for Sneak Attack" },
        { "slot": "Offhand", "itemName": "Shortsword +1", "notes": "Dual wielding for extra attacks" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Studded Leather +2", "notes": "Various - better AC, still light" },
        { "slot": "Head", "itemName": "Shadow of Menzoberranzan", "notes": "Keep from Act 1" },
        { "slot": "Hands", "itemName": "Gloves of the Balanced Hand", "notes": "Last Light Inn - extra offhand attack" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Grymforge - Misty Step, web immunity" },
        { "slot": "Cloak", "itemName": "Deathstalker Mantle", "notes": "Moonrise Towers - invisibility on kill" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - WIS saves" },
        { "slot": "Ring 1", "itemName": "Eversight Ring", "notes": "Last Light Inn - immunity to Blindness" },
        { "slot": "Ring 2", "itemName": "Ring of Shadows", "notes": "Moonrise Towers - Shadow Blend" },
        { "slot": "Melee Weapon", "itemName": "Knife of the Undermountain King", "notes": "Grymforge - advantage in dim light" },
        { "slot": "Offhand", "itemName": "Blade of the First Blood", "notes": "Last Light Inn - bonus on full HP targets" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Bhaalist Armour", "notes": "Bhaal Temple - piercing vulnerability aura" },
        { "slot": "Head", "itemName": "Mask of Soul Perception", "notes": "Lower City - +2 attack, Initiative" },
        { "slot": "Hands", "itemName": "Gloves of the Balanced Hand", "notes": "Keep from Act 2" },
        { "slot": "Feet", "itemName": "Disintegrating Night Walkers", "notes": "Keep from Act 2" },
        { "slot": "Cloak", "itemName": "Deathstalker Mantle", "notes": "Keep from Act 2" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Eversight Ring", "notes": "Keep from Act 2" },
        { "slot": "Ring 2", "itemName": "Ring of Shadows", "notes": "Keep from Act 2" },
        { "slot": "Melee Weapon", "itemName": "Crimson Mischief", "notes": "Murder Tribunal - extra 1d4 and sneak attack" },
        { "slot": "Offhand", "itemName": "Knife of the Undermountain King", "notes": "Keep from Act 2" },
        { "slot": "Ranged Weapon", "itemName": "Hellrider Longbow", "notes": "Wyrm's Rock - bonus radiant damage" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "melee",
    "difficulty": "intermediate",
    "tags": [
      "Melee Duelist",
      "Archery"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "rogue",
          "levels": 5
        },
        {
          "classId": "fighter",
          "levels": 5
        },
        {
          "classId": "ranger",
          "levels": 2
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "draconic-crown",
    "title": "Draconic Crown",
    "slug": "draconic-crown",
    "summary": "Gish Support build featuring Birthright, Diadem of Arcane Synergy, Armor of Agility.",
    "classId": "sorcerer",
    "subclassId": "draconic-bloodline",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 16
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Sorcerer 1",
        "notes": "Draconic Bloodline (Lightning). Cantrips: Booming Blade, Bone Chill, Mage Hand, Ray of Frost. Spells: Shield, Magic Missile"
      },
      {
        "level": 2,
        "class": "Sorcerer 2",
        "notes": "Metamagic: Twinned Spell, Distant Spell. Spell: Thunderwave"
      },
      {
        "level": 3,
        "class": "Sorcerer 3",
        "notes": "Metamagic: Quicken Spell. Spell: Hold Person"
      },
      {
        "level": 4,
        "class": "Sorcerer 4",
        "notes": "Feat: +2 CHA (18). Spell: Misty Step"
      },
      {
        "level": 5,
        "class": "Sorcerer 5",
        "notes": "Spell: Lightning Bolt"
      },
      {
        "level": 6,
        "class": "Sorcerer 6",
        "notes": "Elemental Affinity: +CHA to lightning damage! Spell: Counterspell or Haste"
      },
      {
        "level": 7,
        "class": "Paladin 1",
        "notes": "Oath of the Crown. Lay on Hands, Divine Sense. Fighting Style: Defense (+1 AC)"
      },
      {
        "level": 8,
        "class": "Paladin 2",
        "notes": "Divine Smite! Spell: Command"
      },
      {
        "level": 9,
        "class": "Paladin 3",
        "notes": "Champion's Challenge, Turn of the Tides (bonus action heal)"
      },
      {
        "level": 10,
        "class": "Paladin 4",
        "notes": "Feat: +2 CHA (20). Divine Health"
      },
      {
        "level": 11,
        "class": "Paladin 5",
        "notes": "Extra Attack! Spells: Spiritual Weapon, Warding Bond"
      },
      {
        "level": 12,
        "class": "Paladin 6",
        "notes": "Aura of Protection: +CHA to all saves in 10m radius!"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Robe of Summer", "notes": "Emerald Grove - fire resistance" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - free Scorching Ray" },
        { "slot": "Hands", "itemName": "Gloves of Missile Snaring", "notes": "Grove - ranged damage reduction" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility" },
        { "slot": "Ring 1", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Weapon", "itemName": "Quarterstaff +1", "notes": "Various vendors - simple weapon" },
        { "slot": "Shield", "itemName": "Wood Woad Shield", "notes": "Grove - +1 AC" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Gauntlet of Shar - +2 AC medium armor" },
        { "slot": "Head", "itemName": "Birthright", "notes": "Last Light Inn - +2 CHA!" },
        { "slot": "Hands", "itemName": "Gloves of Belligerent Skies", "notes": "Gauntlet of Shar - Reverberation on lightning" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation stacking" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from Act 1" },
        { "slot": "Amulet", "itemName": "Amulet of the Harpers", "notes": "Last Light Inn - WIS saves" },
        { "slot": "Ring 1", "itemName": "Ring of Elemental Infusion", "notes": "Last Light Inn - lightning bonus" },
        { "slot": "Ring 2", "itemName": "Ring of Arcane Synergy", "notes": "Last Light Inn - damage bonus on conditions" },
        { "slot": "Weapon", "itemName": "Phalar Aluve", "notes": "Underdark - Sing/Shriek party buffs" },
        { "slot": "Shield", "itemName": "Sentinel Shield", "notes": "Grymforge - advantage on Initiative" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Armor of Agility", "notes": "Keep from Act 2" },
        { "slot": "Head", "itemName": "Diadem of Arcane Synergy", "notes": "Grymforge - arcane acuity from conditions" },
        { "slot": "Hands", "itemName": "Gloves of Belligerent Skies", "notes": "Keep from Act 2" },
        { "slot": "Feet", "itemName": "Evasive Shoes", "notes": "Lower City - +1 AC, free Blur" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Keep from earlier" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Band of the Mystic Scoundrel", "notes": "Lower City - free spell after hit" },
        { "slot": "Ring 2", "itemName": "Ring of Arcane Synergy", "notes": "Keep from Act 2" },
        { "slot": "Weapon", "itemName": "Phalar Aluve", "notes": "Keep from Act 2" },
        { "slot": "Shield", "itemName": "Viconia's Walking Fortress", "notes": "House of Grief - reflects projectiles" },
        { "slot": "Special", "itemName": "Resonance Stone", "notes": "Mindflayer Colony - extra spell effect" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "support",
    "difficulty": "advanced",
    "tags": [
      "Gish Support"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "sorcerer",
          "levels": 6
        },
        {
          "classId": "paladin",
          "levels": 2
        },
        {
          "classId": "bard",
          "levels": 4
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  },
  {
    "id": "sorlock",
    "title": "Sorlock",
    "slug": "sorlock",
    "summary": "Fire Blaster build featuring Hat of Fire Acuity, Birthright, Potent Robe.",
    "classId": "sorcerer",
    "subclassId": "draconic-bloodline",
    "raceId": null,
    "backgroundId": null,
    "origin": null,
    "abilityScores": {
      "strength": 8,
      "dexterity": 16,
      "constitution": 14,
      "intelligence": 10,
      "wisdom": 10,
      "charisma": 16
    },
    "levelProgression": [
      {
        "level": 1,
        "class": "Sorcerer 1",
        "notes": "Draconic Bloodline (Fire). Cantrips: Booming Blade, Mage Hand, Firebolt, Bone Chill. Spells: Shield, Magic Missile"
      },
      {
        "level": 2,
        "class": "Sorcerer 2",
        "notes": "Metamagic: Twinned Spell, Distant Spell. Spell: Chromatic Orb"
      },
      {
        "level": 3,
        "class": "Sorcerer 3",
        "notes": "Metamagic: Quicken Spell. Spell: Scorching Ray"
      },
      {
        "level": 4,
        "class": "Sorcerer 4",
        "notes": "Feat: +2 CHA (18). Spell: Hold Person"
      },
      {
        "level": 5,
        "class": "Sorcerer 5",
        "notes": "Spell: Fireball. Swap Shield → Counterspell"
      },
      {
        "level": 6,
        "class": "Sorcerer 6",
        "notes": "Elemental Affinity: +CHA to fire damage! Spell: Haste"
      },
      {
        "level": 7,
        "class": "Warlock 1",
        "notes": "Hexblade subclass. Cantrip: Eldritch Blast. Spell: Shield. Invocations: Devil's Sight, Repelling Blast"
      },
      {
        "level": 8,
        "class": "Warlock 2",
        "notes": "Pact of the Blade. Spell: Hex"
      },
      {
        "level": 9,
        "class": "Warlock 3",
        "notes": "Feat: +2 CHA (20). Spell: Hold Person"
      },
      {
        "level": 10,
        "class": "Warlock 4",
        "notes": "Extra Attack. Spell: Misty Step"
      },
      {
        "level": 11,
        "class": "Warlock 5",
        "notes": "Invocation: Agonizing Blast. Cursed Spectre! Spell: Hunger of Hadar"
      },
      {
        "level": 12,
        "class": "Sorcerer 7",
        "notes": "Spell: Ice Storm or Greater Invisibility"
      }
    ],
    "equipment": {
      "act1": [
        { "slot": "Armor", "itemName": "Robe of Summer", "notes": "Emerald Grove - fire resistance synergy" },
        { "slot": "Head", "itemName": "Circlet of Blasting", "notes": "Blighted Village - free Scorching Ray" },
        { "slot": "Hands", "itemName": "Gloves of Missile Snaring", "notes": "Grove - ranged damage reduction" },
        { "slot": "Feet", "itemName": "Boots of Speed", "notes": "Gnoll encounter - double movement" },
        { "slot": "Cloak", "itemName": "Cloak of Protection", "notes": "Toll House - +1 AC and saves" },
        { "slot": "Amulet", "itemName": "Amulet of Misty Step", "notes": "Shattered Sanctum - free mobility" },
        { "slot": "Ring 1", "itemName": "Ring of Protection", "notes": "Tiefling hideout - +1 AC" },
        { "slot": "Ring 2", "itemName": "Crusher's Ring", "notes": "Goblin Camp - +3m movement" },
        { "slot": "Weapon", "itemName": "Quarterstaff +1", "notes": "Various vendors - basic caster weapon" },
        { "slot": "Ranged Weapon", "itemName": "Longbow +1", "notes": "Various - ranged option" }
      ],
      "act2": [
        { "slot": "Armor", "itemName": "Potent Robe", "notes": "Last Light Inn (Alfira) - CHA to cantrip damage" },
        { "slot": "Head", "itemName": "Birthright", "notes": "Last Light Inn - +2 CHA!" },
        { "slot": "Hands", "itemName": "Gloves of Dexterity", "notes": "Gauntlet of Shar - sets DEX to 18" },
        { "slot": "Feet", "itemName": "Boots of Stormy Clamour", "notes": "Last Light Inn - Reverberation stacking" },
        { "slot": "Cloak", "itemName": "Deathstalker Mantle", "notes": "Moonrise Towers - invisibility on kill" },
        { "slot": "Amulet", "itemName": "Spellcrux Amulet", "notes": "Mindflayer Colony - recover spell slot" },
        { "slot": "Ring 1", "itemName": "Coruscation Ring", "notes": "Last Light Inn - Radiating Orb on spell damage" },
        { "slot": "Ring 2", "itemName": "Ring of Arcane Synergy", "notes": "Last Light Inn - damage bonus on conditions" },
        { "slot": "Weapon", "itemName": "Staff of Spell Power", "notes": "Last Light Inn - extra spell slot" },
        { "slot": "Ranged Weapon", "itemName": "Hellrider Longbow", "notes": "Wyrm's Rock - radiant damage" }
      ],
      "act3": [
        { "slot": "Armor", "itemName": "Potent Robe", "notes": "Keep - CHA to cantrip damage essential" },
        { "slot": "Head", "itemName": "Hat of Fire Acuity", "notes": "Sorcerous Sundries - fire spell attack stacking" },
        { "slot": "Hands", "itemName": "Helldusk Gloves", "notes": "House of Hope - +1 attack, Rays of Fire" },
        { "slot": "Feet", "itemName": "Evasive Shoes", "notes": "Lower City - +1 AC, free Blur" },
        { "slot": "Cloak", "itemName": "Deathstalker Mantle", "notes": "Keep from Act 2" },
        { "slot": "Amulet", "itemName": "Amulet of Greater Health", "notes": "House of Hope - sets CON to 23" },
        { "slot": "Ring 1", "itemName": "Killer's Sweetheart", "notes": "Self-Same Trial - auto-crit once per long rest" },
        { "slot": "Ring 2", "itemName": "Ring of Arcane Synergy", "notes": "Keep from Act 2" },
        { "slot": "Weapon", "itemName": "Markoheshkir", "notes": "Ramazith's Tower - legendary staff, Kereska's Favor" },
        { "slot": "Melee Weapon", "itemName": "Dolor Amarus", "notes": "Murder Tribunal - crit bonus" },
        { "slot": "Ranged Weapon", "itemName": "Hellrider Longbow", "notes": "Keep from Act 2" }
      ]
    },
    "gameplayTips": "",
    "playstyle": "caster",
    "difficulty": "advanced",
    "tags": [
      "Fire Blaster",
      "Helldusk",
      "Archery",
      "Staff",
      "Critical Hits"
    ],
    "isMulticlass": true,
    "multiclassInfo": {
      "classes": [
        {
          "classId": "sorcerer",
          "levels": 6
        },
        {
          "classId": "warlock",
          "levels": 5
        },
        {
          "classId": "paladin",
          "levels": 1
        }
      ]
    },
    "isPublic": true,
    "isVerified": true,
    "isFeatured": false,
    "patchVersion": "Patch 7"
  }
];

export const BUILD_ICONS: Record<string, string> = {
  "giant-barbarian": "🏔️",
  "ice-sorcerer": "❄️",
  "stealth-archer": "🎯",
  "battle-master": "⚔️",
  "tavern-brawler": "🔥",
  "savage-striker": "🩸",
  "gloom-weaver": "🌑",
  "land-warden": "🌍",
  "poison-sporekeeper": "☠️",
  "death-reaper": "💀",
  "light-cleric": "☀️",
  "tempest-cleric": "⛈️",
  "life-cleric": "💚",
  "stars-druid": "⭐",
  "starswarm": "🐝",
  "arcane-archer": "🏹",
  "god-blade": "✨",
  "hexwing-phantom": "🦋",
  "lightning-ek": "⚡",
  "magic-missile": "🎯",
  "open-hand-monk": "👊",
  "beast-master": "🐻",
  "gloomstalker": "🌑",
  "dark-knight": "🌑",
  "swashbuckler": "🏴‍☠️",
  "draconic-crown": "⚡",
  "sorlock": "🔥"
};

export const BUILD_ROLES: Record<string, string> = {
  "giant-barbarian": "Thrown DPS",
  "ice-sorcerer": "AOE Caster",
  "stealth-archer": "Ranged DPS",
  "battle-master": "Melee Tank",
  "tavern-brawler": "Melee Striker",
  "savage-striker": "Melee DPS",
  "gloom-weaver": "Hybrid Striker",
  "land-warden": "Support Caster",
  "poison-sporekeeper": "DOT Caster",
  "death-reaper": "Support/Control",
  "light-cleric": "Defensive Support",
  "tempest-cleric": "Lightning DPS",
  "life-cleric": "Healer/Support",
  "stars-druid": "Control/Debuff",
  "starswarm": "Hybrid Striker",
  "arcane-archer": "Ranged DPS",
  "god-blade": "Nova Striker",
  "hexwing-phantom": "Duelist",
  "lightning-ek": "Gish Fighter",
  "magic-missile": "Guaranteed DPS",
  "open-hand-monk": "Unarmed Striker",
  "beast-master": "Stealth Striker",
  "gloomstalker": "Ranged DPS",
  "dark-knight": "Nova Striker",
  "swashbuckler": "Melee Duelist",
  "draconic-crown": "Gish Support",
  "sorlock": "Fire Blaster"
};
