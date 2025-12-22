// BG3 Seed Data

export const BG3_CLASSES = [
  { id: "barbarian", name: "Barbarian", hitDie: 12, primaryAbility: "strength" as const, spellcasting: false, iconUrl: "/bg3/classes/barbarian.png" },
  { id: "bard", name: "Bard", hitDie: 8, primaryAbility: "charisma" as const, spellcasting: true, iconUrl: "/bg3/classes/bard.png" },
  { id: "cleric", name: "Cleric", hitDie: 8, primaryAbility: "wisdom" as const, spellcasting: true, iconUrl: "/bg3/classes/cleric.png" },
  { id: "druid", name: "Druid", hitDie: 8, primaryAbility: "wisdom" as const, spellcasting: true, iconUrl: "/bg3/classes/druid.png" },
  { id: "fighter", name: "Fighter", hitDie: 10, primaryAbility: "strength" as const, spellcasting: false, iconUrl: "/bg3/classes/fighter.png" },
  { id: "monk", name: "Monk", hitDie: 8, primaryAbility: "dexterity" as const, spellcasting: false, iconUrl: "/bg3/classes/monk.png" },
  { id: "paladin", name: "Paladin", hitDie: 10, primaryAbility: "charisma" as const, spellcasting: true, iconUrl: "/bg3/classes/paladin.png" },
  { id: "ranger", name: "Ranger", hitDie: 10, primaryAbility: "dexterity" as const, spellcasting: true, iconUrl: "/bg3/classes/ranger.png" },
  { id: "rogue", name: "Rogue", hitDie: 8, primaryAbility: "dexterity" as const, spellcasting: false, iconUrl: "/bg3/classes/rogue.png" },
  { id: "sorcerer", name: "Sorcerer", hitDie: 6, primaryAbility: "charisma" as const, spellcasting: true, iconUrl: "/bg3/classes/sorcerer.png" },
  { id: "warlock", name: "Warlock", hitDie: 8, primaryAbility: "charisma" as const, spellcasting: true, iconUrl: "/bg3/classes/warlock.png" },
  { id: "wizard", name: "Wizard", hitDie: 6, primaryAbility: "intelligence" as const, spellcasting: true, iconUrl: "/bg3/classes/wizard.png" },
];

export const BG3_SUBCLASSES = [
  // Barbarian
  { id: "berserker", classId: "barbarian", name: "Berserker", levelAvailable: 3 },
  { id: "wildheart", classId: "barbarian", name: "Wildheart", levelAvailable: 3 },
  { id: "wild-magic-barbarian", classId: "barbarian", name: "Wild Magic", levelAvailable: 3 },

  // Bard
  { id: "college-of-lore", classId: "bard", name: "College of Lore", levelAvailable: 3 },
  { id: "college-of-valour", classId: "bard", name: "College of Valour", levelAvailable: 3 },
  { id: "college-of-swords", classId: "bard", name: "College of Swords", levelAvailable: 3 },

  // Cleric
  { id: "life-domain", classId: "cleric", name: "Life Domain", levelAvailable: 1 },
  { id: "light-domain", classId: "cleric", name: "Light Domain", levelAvailable: 1 },
  { id: "trickery-domain", classId: "cleric", name: "Trickery Domain", levelAvailable: 1 },
  { id: "knowledge-domain", classId: "cleric", name: "Knowledge Domain", levelAvailable: 1 },
  { id: "nature-domain", classId: "cleric", name: "Nature Domain", levelAvailable: 1 },
  { id: "tempest-domain", classId: "cleric", name: "Tempest Domain", levelAvailable: 1 },
  { id: "war-domain", classId: "cleric", name: "War Domain", levelAvailable: 1 },

  // Druid
  { id: "circle-of-the-land", classId: "druid", name: "Circle of the Land", levelAvailable: 2 },
  { id: "circle-of-the-moon", classId: "druid", name: "Circle of the Moon", levelAvailable: 2 },
  { id: "circle-of-spores", classId: "druid", name: "Circle of Spores", levelAvailable: 2 },

  // Fighter
  { id: "battle-master", classId: "fighter", name: "Battle Master", levelAvailable: 3 },
  { id: "eldritch-knight", classId: "fighter", name: "Eldritch Knight", levelAvailable: 3 },
  { id: "champion", classId: "fighter", name: "Champion", levelAvailable: 3 },

  // Monk
  { id: "way-of-the-open-hand", classId: "monk", name: "Way of the Open Hand", levelAvailable: 3 },
  { id: "way-of-shadow", classId: "monk", name: "Way of Shadow", levelAvailable: 3 },
  { id: "way-of-the-four-elements", classId: "monk", name: "Way of the Four Elements", levelAvailable: 3 },

  // Paladin
  { id: "oath-of-devotion", classId: "paladin", name: "Oath of Devotion", levelAvailable: 1 },
  { id: "oath-of-the-ancients", classId: "paladin", name: "Oath of the Ancients", levelAvailable: 1 },
  { id: "oath-of-vengeance", classId: "paladin", name: "Oath of Vengeance", levelAvailable: 1 },
  { id: "oathbreaker", classId: "paladin", name: "Oathbreaker", levelAvailable: 1 },

  // Ranger
  { id: "beast-master", classId: "ranger", name: "Beast Master", levelAvailable: 3 },
  { id: "hunter", classId: "ranger", name: "Hunter", levelAvailable: 3 },
  { id: "gloom-stalker", classId: "ranger", name: "Gloom Stalker", levelAvailable: 3 },

  // Rogue
  { id: "thief", classId: "rogue", name: "Thief", levelAvailable: 3 },
  { id: "arcane-trickster", classId: "rogue", name: "Arcane Trickster", levelAvailable: 3 },
  { id: "assassin", classId: "rogue", name: "Assassin", levelAvailable: 3 },

  // Sorcerer
  { id: "draconic-bloodline", classId: "sorcerer", name: "Draconic Bloodline", levelAvailable: 1 },
  { id: "wild-magic-sorcerer", classId: "sorcerer", name: "Wild Magic", levelAvailable: 1 },
  { id: "storm-sorcery", classId: "sorcerer", name: "Storm Sorcery", levelAvailable: 1 },

  // Warlock
  { id: "the-fiend", classId: "warlock", name: "The Fiend", levelAvailable: 1 },
  { id: "the-great-old-one", classId: "warlock", name: "The Great Old One", levelAvailable: 1 },
  { id: "the-archfey", classId: "warlock", name: "The Archfey", levelAvailable: 1 },

  // Wizard
  { id: "abjuration", classId: "wizard", name: "School of Abjuration", levelAvailable: 2 },
  { id: "conjuration", classId: "wizard", name: "School of Conjuration", levelAvailable: 2 },
  { id: "divination", classId: "wizard", name: "School of Divination", levelAvailable: 2 },
  { id: "enchantment", classId: "wizard", name: "School of Enchantment", levelAvailable: 2 },
  { id: "evocation", classId: "wizard", name: "School of Evocation", levelAvailable: 2 },
  { id: "illusion", classId: "wizard", name: "School of Illusion", levelAvailable: 2 },
  { id: "necromancy", classId: "wizard", name: "School of Necromancy", levelAvailable: 2 },
  { id: "transmutation", classId: "wizard", name: "School of Transmutation", levelAvailable: 2 },
];

export const BG3_RACES = [
  // Dragonborn
  { id: "dragonborn-black", name: "Black Dragonborn" },
  { id: "dragonborn-blue", name: "Blue Dragonborn" },
  { id: "dragonborn-brass", name: "Brass Dragonborn" },
  { id: "dragonborn-bronze", name: "Bronze Dragonborn" },
  { id: "dragonborn-copper", name: "Copper Dragonborn" },
  { id: "dragonborn-gold", name: "Gold Dragonborn" },
  { id: "dragonborn-green", name: "Green Dragonborn" },
  { id: "dragonborn-red", name: "Red Dragonborn" },
  { id: "dragonborn-silver", name: "Silver Dragonborn" },
  { id: "dragonborn-white", name: "White Dragonborn" },

  // Dwarves
  { id: "dwarf-gold", name: "Gold Dwarf" },
  { id: "dwarf-shield", name: "Shield Dwarf" },
  { id: "dwarf-duergar", name: "Duergar" },

  // Elves
  { id: "elf-high", name: "High Elf" },
  { id: "elf-wood", name: "Wood Elf" },
  { id: "elf-drow", name: "Drow" },

  // Gnomes
  { id: "gnome-forest", name: "Forest Gnome" },
  { id: "gnome-rock", name: "Rock Gnome" },
  { id: "gnome-deep", name: "Deep Gnome" },

  // Half-Elves
  { id: "half-elf-high", name: "High Half-Elf" },
  { id: "half-elf-wood", name: "Wood Half-Elf" },
  { id: "half-elf-drow", name: "Drow Half-Elf" },

  // Halflings
  { id: "halfling-lightfoot", name: "Lightfoot Halfling" },
  { id: "halfling-strongheart", name: "Strongheart Halfling" },

  // Half-Orc
  { id: "half-orc", name: "Half-Orc" },

  // Human
  { id: "human", name: "Human" },

  // Githyanki
  { id: "githyanki", name: "Githyanki" },

  // Tieflings
  { id: "tiefling-asmodeus", name: "Asmodeus Tiefling" },
  { id: "tiefling-mephistopheles", name: "Mephistopheles Tiefling" },
  { id: "tiefling-zariel", name: "Zariel Tiefling" },
];

export const BG3_BACKGROUNDS = [
  { id: "acolyte", name: "Acolyte", skillProficiencies: ["insight", "religion"] },
  { id: "charlatan", name: "Charlatan", skillProficiencies: ["deception", "sleight-of-hand"] },
  { id: "criminal", name: "Criminal", skillProficiencies: ["deception", "stealth"] },
  { id: "entertainer", name: "Entertainer", skillProficiencies: ["acrobatics", "performance"] },
  { id: "folk-hero", name: "Folk Hero", skillProficiencies: ["animal-handling", "survival"] },
  { id: "guild-artisan", name: "Guild Artisan", skillProficiencies: ["insight", "persuasion"] },
  { id: "noble", name: "Noble", skillProficiencies: ["history", "persuasion"] },
  { id: "outlander", name: "Outlander", skillProficiencies: ["athletics", "survival"] },
  { id: "sage", name: "Sage", skillProficiencies: ["arcana", "history"] },
  { id: "soldier", name: "Soldier", skillProficiencies: ["athletics", "intimidation"] },
  { id: "urchin", name: "Urchin", skillProficiencies: ["sleight-of-hand", "stealth"] },
  { id: "haunted-one", name: "Haunted One", skillProficiencies: ["medicine", "intimidation"] },
];

export const BG3_SKILLS = [
  { id: "acrobatics", name: "Acrobatics", ability: "dexterity" as const },
  { id: "animal-handling", name: "Animal Handling", ability: "wisdom" as const },
  { id: "arcana", name: "Arcana", ability: "intelligence" as const },
  { id: "athletics", name: "Athletics", ability: "strength" as const },
  { id: "deception", name: "Deception", ability: "charisma" as const },
  { id: "history", name: "History", ability: "intelligence" as const },
  { id: "insight", name: "Insight", ability: "wisdom" as const },
  { id: "intimidation", name: "Intimidation", ability: "charisma" as const },
  { id: "investigation", name: "Investigation", ability: "intelligence" as const },
  { id: "medicine", name: "Medicine", ability: "wisdom" as const },
  { id: "nature", name: "Nature", ability: "intelligence" as const },
  { id: "perception", name: "Perception", ability: "wisdom" as const },
  { id: "performance", name: "Performance", ability: "charisma" as const },
  { id: "persuasion", name: "Persuasion", ability: "charisma" as const },
  { id: "religion", name: "Religion", ability: "intelligence" as const },
  { id: "sleight-of-hand", name: "Sleight of Hand", ability: "dexterity" as const },
  { id: "stealth", name: "Stealth", ability: "dexterity" as const },
  { id: "survival", name: "Survival", ability: "wisdom" as const },
];

export const BG3_ORIGINS = [
  "Custom",
  "Astarion",
  "Gale",
  "Karlach",
  "Lae'zel",
  "Shadowheart",
  "Wyll",
  "The Dark Urge",
];

export const BG3_PLAYSTYLES = [
  "melee",
  "ranged",
  "caster",
  "support",
  "stealth",
  "hybrid",
];

export const BG3_DIFFICULTIES = [
  "beginner",
  "intermediate",
  "advanced",
];

// Sample builds for seeding
export const BG3_SAMPLE_BUILDS = [
  {
    id: "one-man-army-paladin",
    title: "The One Man Army Paladin",
    slug: "the-one-man-army-paladin",
    summary: "A versatile Paladin build that can tank, heal, and deal massive damage. Perfect for solo or party play.",
    classId: "paladin",
    subclassId: "oath-of-the-ancients",
    raceId: "dragonborn-white",
    backgroundId: "soldier",
    origin: "Custom",
    abilityScores: {
      strength: 17,
      dexterity: 10,
      constitution: 14,
      intelligence: 8,
      wisdom: 10,
      charisma: 14,
    },
    skillProficiencies: ["athletics", "intimidation", "persuasion", "religion"],
    levelProgression: [
      { level: 1, class: "Paladin", subclass: "Oath of the Ancients", notes: "Choose Divine Sense and Lay on Hands" },
      { level: 2, class: "Paladin", features: ["Fighting Style: Defence", "Divine Smite"], notes: "Pick Defence for survivability" },
      { level: 3, class: "Paladin", features: ["Healing Radiance", "Nature's Wrath"], notes: "Oath spells unlock" },
      { level: 4, class: "Paladin", abilityScoreImprovement: { type: "asi", choices: ["+2 Strength"] }, notes: "Boost STR to 19" },
      { level: 5, class: "Paladin", features: ["Extra Attack"], notes: "Major power spike" },
      { level: 6, class: "Paladin", features: ["Aura of Protection"], notes: "Party-wide saving throw bonus" },
      { level: 7, class: "Paladin", features: ["Aura of Warding"], notes: "Spell damage resistance for party" },
      { level: 8, class: "Paladin", abilityScoreImprovement: { type: "feat", choices: ["Heavy Armour Master"] }, notes: "Reduce physical damage taken" },
      { level: 9, class: "Paladin", notes: "3rd level spells" },
      { level: 10, class: "Paladin", features: ["Aura of Courage"], notes: "Fear immunity for party" },
      { level: 11, class: "Paladin", features: ["Improved Divine Smite"], notes: "Free 1d8 radiant on every hit" },
      { level: 12, class: "Paladin", abilityScoreImprovement: { type: "feat", choices: ["Tough"] }, notes: "+24 HP" },
    ],
    spellRecommendations: {
      level1: ["Cure Wounds", "Searing Smite", "Shield of Faith"],
      level2: ["Aid", "Lesser Restoration", "Magic Weapon"],
      level3: ["Warden of Vitality", "Crusader's Mantle"],
    },
    equipment: {
      act1: [
        { slot: "Weapon", itemName: "Sword of Justice", notes: "Quest reward from Karlach" },
        { slot: "Shield", itemName: "Wood Woad Shield" },
        { slot: "Armour", itemName: "Adamantine Splint Armour", notes: "Grymforge" },
      ],
      act2: [
        { slot: "Weapon", itemName: "Blood of Lathander", notes: "Creche Y'llek" },
        { slot: "Armour", itemName: "Reaper's Embrace" },
      ],
      act3: [
        { slot: "Weapon", itemName: "Nyrulna", notes: "Legendary trident from Circus" },
        { slot: "Shield", itemName: "Viconia's Walking Fortress" },
        { slot: "Armour", itemName: "Helldusk Armour", notes: "House of Hope" },
        { slot: "Helmet", itemName: "Helm of Balduran" },
      ],
    },
    raceExplanation: "White Dragonborn provides cold resistance and a frost breath attack. The +2 STR and +1 CHA bonuses align perfectly with Paladin's needs.",
    abilityExplanation: "Prioritize Strength for attack/damage and Charisma for spellcasting and Aura of Protection. Constitution ensures survivability.",
    gameplayTips: "Use Divine Smite on critical hits for maximum damage. Save spell slots for clutch heals and smites. Your Aura of Protection is one of the strongest abilities in the game - stay close to allies.",
    playstyle: "melee" as const,
    difficulty: "beginner" as const,
    tags: ["Tank", "Healer", "Smite", "Solo Viable", "Party Support"],
    isMulticlass: false,
    isPublic: true,
    isVerified: true,
    isFeatured: true,
    patchVersion: "Patch 7",
  },
  {
    id: "swords-bard",
    title: "Swords Bard - The Dancing Blade",
    slug: "swords-bard-the-dancing-blade",
    summary: "A melee-focused Bard that combines martial prowess with full spellcasting. Excellent for players who want versatility.",
    classId: "bard",
    subclassId: "college-of-swords",
    raceId: "half-elf-high",
    backgroundId: "entertainer",
    origin: "Custom",
    abilityScores: {
      strength: 8,
      dexterity: 17,
      constitution: 14,
      intelligence: 10,
      wisdom: 10,
      charisma: 16,
    },
    skillProficiencies: ["acrobatics", "performance", "persuasion", "deception", "perception", "insight"],
    levelProgression: [
      { level: 1, class: "Bard", notes: "Bardic Inspiration, lots of skill proficiencies" },
      { level: 2, class: "Bard", features: ["Jack of All Trades", "Song of Rest"] },
      { level: 3, class: "Bard", subclass: "College of Swords", features: ["Fighting Style: Two-Weapon Fighting", "Blade Flourish"] },
      { level: 4, class: "Bard", abilityScoreImprovement: { type: "asi", choices: ["+1 DEX", "+1 CHA"] } },
      { level: 5, class: "Bard", features: ["Font of Inspiration"], notes: "Inspiration recharges on short rest" },
      { level: 6, class: "Bard", features: ["Extra Attack", "Countercharm"] },
      { level: 7, class: "Bard", notes: "4th level spells" },
      { level: 8, class: "Bard", abilityScoreImprovement: { type: "asi", choices: ["+2 DEX"] }, notes: "DEX to 20" },
      { level: 9, class: "Bard", notes: "5th level spells - Greater Invisibility" },
      { level: 10, class: "Bard", features: ["Magical Secrets"], notes: "Take Counterspell and Haste" },
      { level: 11, class: "Bard", notes: "6th level spells" },
      { level: 12, class: "Bard", abilityScoreImprovement: { type: "asi", choices: ["+2 CHA"] }, notes: "CHA to 18" },
    ],
    spellRecommendations: {
      cantrips: ["Vicious Mockery", "Minor Illusion", "Mage Hand"],
      level1: ["Healing Word", "Thunderwave", "Dissonant Whispers"],
      level2: ["Hold Person", "Shatter", "Invisibility"],
      level3: ["Hypnotic Pattern", "Fear"],
      level4: ["Greater Invisibility", "Dimension Door"],
      level5: ["Hold Monster", "Synaptic Static"],
    },
    equipment: {
      act1: [
        { slot: "Weapon (Main)", itemName: "Phalar Aluve", notes: "Underdark - Sing for party buff" },
        { slot: "Weapon (Off)", itemName: "Shortsword +1" },
        { slot: "Armour", itemName: "Studded Leather +1" },
      ],
      act2: [
        { slot: "Weapon (Main)", itemName: "Sword of Screams" },
        { slot: "Armour", itemName: "Armour of Agility" },
      ],
      act3: [
        { slot: "Weapon (Main)", itemName: "Belm", notes: "Extra attack!" },
        { slot: "Weapon (Off)", itemName: "Crimson Mischief" },
        { slot: "Armour", itemName: "Elegant Studded Leather" },
      ],
    },
    raceExplanation: "High Half-Elf gives +2 CHA and flexibility in other stats. The free cantrip (take Booming Blade) and Fey Ancestry are excellent bonuses.",
    abilityExplanation: "DEX is primary for attack/damage/AC. CHA powers spells and inspiration dice. CON keeps you alive in melee.",
    gameplayTips: "Open fights with Blade Flourish for extra damage and effects. Use Bardic Inspiration on allies or for Defensive Flourish. Don't forget you're a full caster - Hypnotic Pattern can trivialize encounters.",
    playstyle: "hybrid" as const,
    difficulty: "intermediate" as const,
    tags: ["Melee", "Caster", "Support", "Skill Monkey", "Dual Wield"],
    isMulticlass: false,
    isPublic: true,
    isVerified: true,
    isFeatured: true,
    patchVersion: "Patch 7",
  },
  {
    id: "assassin-rogue",
    title: "Assassin Rogue - The Silent Death",
    slug: "assassin-rogue-the-silent-death",
    summary: "A pure Assassin build focused on devastating opening strikes. Perfect for players who love stealth and high burst damage.",
    classId: "rogue",
    subclassId: "assassin",
    raceId: "elf-wood",
    backgroundId: "criminal",
    origin: "Astarion",
    abilityScores: {
      strength: 8,
      dexterity: 17,
      constitution: 14,
      intelligence: 10,
      wisdom: 14,
      charisma: 10,
    },
    skillProficiencies: ["stealth", "sleight-of-hand", "deception", "perception", "acrobatics", "investigation"],
    levelProgression: [
      { level: 1, class: "Rogue", features: ["Sneak Attack", "Expertise"], notes: "Expertise in Stealth and Sleight of Hand" },
      { level: 2, class: "Rogue", features: ["Cunning Action"], notes: "Bonus action Hide is key" },
      { level: 3, class: "Rogue", subclass: "Assassin", features: ["Assassinate"], notes: "Advantage and auto-crit on surprised enemies" },
      { level: 4, class: "Rogue", abilityScoreImprovement: { type: "feat", choices: ["Alert"] }, notes: "Never be surprised, high initiative" },
      { level: 5, class: "Rogue", features: ["Uncanny Dodge"] },
      { level: 6, class: "Rogue", features: ["Expertise"], notes: "Add Perception and Deception" },
      { level: 7, class: "Rogue", features: ["Evasion"], notes: "Half/no damage on DEX saves" },
      { level: 8, class: "Rogue", abilityScoreImprovement: { type: "asi", choices: ["+2 DEX"] }, notes: "DEX to 19" },
      { level: 9, class: "Rogue", features: ["Infiltration Expertise"] },
      { level: 10, class: "Rogue", abilityScoreImprovement: { type: "asi", choices: ["+1 DEX", "+1 WIS"] }, notes: "DEX to 20" },
      { level: 11, class: "Rogue", features: ["Reliable Talent"], notes: "Minimum 10 on proficient skills" },
      { level: 12, class: "Rogue", abilityScoreImprovement: { type: "feat", choices: ["Sharpshooter"] }, notes: "For ranged assassinations" },
    ],
    equipment: {
      act1: [
        { slot: "Weapon (Main)", itemName: "Knife of the Undermountain King", notes: "Advantage on attacks!" },
        { slot: "Weapon (Off)", itemName: "Shortsword +1" },
        { slot: "Armour", itemName: "Studded Leather +1" },
      ],
      act2: [
        { slot: "Weapon (Main)", itemName: "Ambusher" },
        { slot: "Armour", itemName: "Armour of Agility" },
        { slot: "Gloves", itemName: "Gloves of Thievery" },
      ],
      act3: [
        { slot: "Weapon (Main)", itemName: "Crimson Mischief", notes: "Massive bonus damage" },
        { slot: "Weapon (Off)", itemName: "Bloodthirst" },
        { slot: "Armour", itemName: "Armour of Agility" },
        { slot: "Gloves", itemName: "Helldusk Gloves" },
      ],
    },
    raceExplanation: "Wood Elf provides +2 DEX, enhanced movement speed, and Mask of the Wild for better stealth. Fey Ancestry protects against charm.",
    abilityExplanation: "DEX is everything - attacks, damage, AC, stealth, initiative. WIS helps with Perception. CON for HP.",
    gameplayTips: "Always start combat from stealth. Use elevation for advantage. Save your assassinate for high-value targets. In turn-based, hide every turn to guarantee Sneak Attack.",
    playstyle: "stealth" as const,
    difficulty: "intermediate" as const,
    tags: ["Stealth", "Burst Damage", "Sneak Attack", "Critical Hits", "Single Target"],
    isMulticlass: false,
    isPublic: true,
    isVerified: true,
    isFeatured: true,
    patchVersion: "Patch 7",
  },
];
