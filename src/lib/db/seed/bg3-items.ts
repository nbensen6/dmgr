// BG3 Items data for seeding
// Scraped from bg3.wiki

export interface BG3ItemSeed {
  id: string;
  name: string;
  type: string;
  slot: string;
  rarity: string;
  description: string;
  effects: string[];
  location: string | null;
  act: number | null;
  iconUrl?: string | null;
}

// Generate wiki icon URL from item name
function getWikiIconUrl(name: string): string {
  const formatted = name.replace(/'/g, "'").replace(/ /g, "_");
  return `https://bg3.wiki/w/images/${formatted}_Icon.png`;
}

function slugify(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// HEADWEAR
const HEADWEAR: BG3ItemSeed[] = [
  { id: "warped-headband-of-intellect", name: "Warped Headband of Intellect", type: "headwear", slot: "head", rarity: "uncommon", description: "Set Intelligence score to 17", effects: ["Set Intelligence to 17"], location: "Blighted Village", act: 1 },
  { id: "haste-helm", name: "Haste Helm", type: "headwear", slot: "head", rarity: "uncommon", description: "Gain Momentum at start of combat", effects: ["Gain Momentum for 3 turns at start of combat"], location: "Blighted Village", act: 1 },
  { id: "circlet-of-blasting", name: "Circlet of Blasting", type: "headwear", slot: "head", rarity: "uncommon", description: "Cast Scorching Ray once per long rest", effects: ["Cast Scorching Ray (Long Rest)"], location: "Underdark", act: 1 },
  { id: "hat-of-fire-acuity", name: "Hat of Fire Acuity", type: "headwear", slot: "head", rarity: "uncommon", description: "Gain Arcane Acuity for 2 turns dealing fire damage", effects: ["Fire damage grants Arcane Acuity (2 turns)"], location: "Grymforge", act: 1 },
  { id: "hood-of-the-weave", name: "Hood of the Weave", type: "headwear", slot: "head", rarity: "very_rare", description: "+2 bonus to Spell Save DC and Spell Attack rolls", effects: ["+2 Spell Save DC", "+2 Spell Attack"], location: "Moonrise Towers", act: 2 },
  { id: "helm-of-balduran", name: "Helm of Balduran", type: "headwear", slot: "head", rarity: "legendary", description: "Critical Hits cannot land on you; heals 2 HP per turn", effects: ["Immune to Critical Hits", "Heal 2 HP per turn", "+1 AC", "+1 Saving Throws"], location: "Wyrmway", act: 3 },
  { id: "birthright", name: "Birthright", type: "headwear", slot: "head", rarity: "very_rare", description: "+2 Charisma", effects: ["+2 Charisma (max 22)"], location: "Sorcerous Sundries", act: 3 },
  { id: "helmet-of-arcane-acuity", name: "Helmet of Arcane Acuity", type: "headwear", slot: "head", rarity: "rare", description: "Gain Arcane Acuity when dealing weapon damage", effects: ["Weapon damage grants Arcane Acuity"], location: "Moonrise Towers", act: 2 },
  { id: "dark-justiciar-helmet", name: "Dark Justiciar Helmet", type: "headwear", slot: "head", rarity: "rare", description: "+1 spell save bonus when obscured by shadow", effects: ["+1 Spell Save DC in shadow"], location: "Gauntlet of Shar", act: 2 },
  { id: "shadow-of-menzoberranzan", name: "Shadow of Menzoberranzan", type: "headwear", slot: "head", rarity: "very_rare", description: "Cast Shrouded in Shadow to become invisible", effects: ["Cast Shrouded in Shadow (Short Rest)"], location: "Underdark", act: 1 },
  { id: "sarevoks-horned-helmet", name: "Sarevok's Horned Helmet", type: "headwear", slot: "head", rarity: "legendary", description: "Critical Hit threshold reduced by 1; immunity to Frightened", effects: ["Critical threshold -1", "Immune to Frightened"], location: "Bhaal Temple", act: 3 },
  { id: "grymskull-helm", name: "Grymskull Helm", type: "headwear", slot: "head", rarity: "very_rare", description: "Cannot receive critical hits; grants fire resistance", effects: ["Immune to Critical Hits", "Fire Resistance", "Hunter's Mark without concentration"], location: "Grymforge", act: 1 },
  { id: "cap-of-curing", name: "Cap of Curing", type: "headwear", slot: "head", rarity: "uncommon", description: "Regain 1d6 hit points when inspiring ally", effects: ["Heal 1d6 HP when using Bardic Inspiration"], location: "Emerald Grove", act: 1 },
  { id: "coldbrim-hat", name: "Coldbrim Hat", type: "headwear", slot: "head", rarity: "uncommon", description: "Apply 2 turns frost condition when inflicting conditions", effects: ["Inflicting conditions applies Encrusted with Frost"], location: "Last Light Inn", act: 2 },
  { id: "fistbreaker-helm", name: "Fistbreaker Helm", type: "headwear", slot: "head", rarity: "rare", description: "Attackers have disadvantage on melee attacks", effects: ["Melee attackers have Disadvantage"], location: "House of Hope", act: 3 },
];

// ARMOR
const ARMOR: BG3ItemSeed[] = [
  { id: "leather-armour", name: "Leather Armour", type: "armor", slot: "body", rarity: "common", description: "Basic light armor", effects: ["AC 11 + DEX"], location: "Starting equipment", act: 1 },
  { id: "studded-leather-armour", name: "Studded Leather Armour", type: "armor", slot: "body", rarity: "common", description: "Light armor with metal studs", effects: ["AC 12 + DEX"], location: "Various vendors", act: 1 },
  { id: "chain-shirt", name: "Chain Shirt", type: "armor", slot: "body", rarity: "common", description: "Medium armor made of interlocking rings", effects: ["AC 13 + DEX (max 2)"], location: "Various vendors", act: 1 },
  { id: "scale-mail", name: "Scale Mail", type: "armor", slot: "body", rarity: "common", description: "Medium armor with metal scales", effects: ["AC 14 + DEX (max 2)", "Stealth Disadvantage"], location: "Various vendors", act: 1 },
  { id: "breastplate", name: "Breastplate", type: "armor", slot: "body", rarity: "common", description: "Medium armor covering the chest", effects: ["AC 14 + DEX (max 2)"], location: "Various vendors", act: 1 },
  { id: "half-plate-armour", name: "Half Plate Armour", type: "armor", slot: "body", rarity: "common", description: "Medium armor with plate components", effects: ["AC 15 + DEX (max 2)", "Stealth Disadvantage"], location: "Various vendors", act: 1 },
  { id: "chain-mail", name: "Chain Mail", type: "armor", slot: "body", rarity: "common", description: "Heavy armor made of interlocking rings", effects: ["AC 16", "Stealth Disadvantage"], location: "Various vendors", act: 1 },
  { id: "splint-armour", name: "Splint Armour", type: "armor", slot: "body", rarity: "common", description: "Heavy armor with metal strips", effects: ["AC 17", "Stealth Disadvantage"], location: "Various vendors", act: 1 },
  { id: "plate-armour", name: "Plate Armour", type: "armor", slot: "body", rarity: "common", description: "Full plate armor", effects: ["AC 18", "Stealth Disadvantage"], location: "Various vendors", act: 2 },
  { id: "adamantine-splint-armour", name: "Adamantine Splint Armour", type: "armor", slot: "body", rarity: "rare", description: "Adamantine armor that reduces critical hits", effects: ["AC 18", "Immune to Critical Hits", "Attackers take Reeling"], location: "Grymforge", act: 1 },
  { id: "adamantine-scale-mail", name: "Adamantine Scale Mail", type: "armor", slot: "body", rarity: "rare", description: "Adamantine medium armor", effects: ["AC 16", "Immune to Critical Hits", "Attackers take Reeling"], location: "Grymforge", act: 1 },
  { id: "potent-robe", name: "Potent Robe", type: "armor", slot: "body", rarity: "rare", description: "Add CHA modifier to cantrip damage", effects: ["Cantrips deal extra damage = CHA modifier", "+1 AC", "Temp HP at start of turn"], location: "Last Light Inn", act: 2 },
  { id: "robe-of-the-weave", name: "Robe of the Weave", type: "armor", slot: "body", rarity: "very_rare", description: "+2 AC, +1 Spell Save DC", effects: ["+2 AC", "+1 Spell Save DC", "+1 Spell Attack"], location: "Sorcerous Sundries", act: 3 },
  { id: "armour-of-agility", name: "Armour of Agility", type: "armor", slot: "body", rarity: "very_rare", description: "AC 17 with full DEX modifier", effects: ["AC 17 + full DEX", "+2 Saving Throws"], location: "House of Hope", act: 3 },
  { id: "bhaalist-armour", name: "Bhaalist Armour", type: "armor", slot: "body", rarity: "very_rare", description: "Aura of Murder increases damage", effects: ["AC 14 + DEX", "Aura of Murder: +Piercing damage", "Advantage on Stealth"], location: "Bhaal Temple", act: 3 },
  { id: "helldusk-armour", name: "Helldusk Armour", type: "armor", slot: "body", rarity: "legendary", description: "Infernal armor with immense power", effects: ["AC 21", "Fire Resistance", "3 Fire damage to attackers", "Can't be Burned", "Proficiency not required", "Fly spell"], location: "House of Hope", act: 3 },
  { id: "elegant-studded-leather", name: "Elegant Studded Leather", type: "armor", slot: "body", rarity: "very_rare", description: "Stealth advantage and Shield spell", effects: ["AC 14 + DEX", "Advantage on Stealth", "Cast Shield once per Short Rest"], location: "Lower City", act: 3 },
  { id: "dark-justiciar-half-plate", name: "Dark Justiciar Half-Plate", type: "armor", slot: "body", rarity: "rare", description: "Shar's chosen armor", effects: ["AC 16 + DEX (max 2)", "+1 Stealth", "Advantage on CON saves in shadow"], location: "Gauntlet of Shar", act: 2 },
  { id: "luminous-armour", name: "Luminous Armour", type: "armor", slot: "body", rarity: "rare", description: "Radiant damage and Radiating Orb", effects: ["AC 16", "Dealing Radiant inflicts Radiating Orb", "Shining effect"], location: "Last Light Inn", act: 2 },
  { id: "vest-of-soul-rejuvenation", name: "Vest of Soul Rejuvenation", type: "armor", slot: "body", rarity: "very_rare", description: "Regenerate HP when enemies fail saves", effects: ["AC 10 + DEX", "Heal 1d4 when enemy fails save against your spell", "Advantage on saves vs spells"], location: "House of Hope", act: 3 },
];

// GLOVES/HANDWEAR
const HANDWEAR: BG3ItemSeed[] = [
  { id: "gloves-of-thievery", name: "Gloves of Thievery", type: "handwear", slot: "hands", rarity: "uncommon", description: "Advantage on Sleight of Hand checks", effects: ["Advantage on Sleight of Hand"], location: "Zhentarim Hideout", act: 1 },
  { id: "gloves-of-archery", name: "Gloves of Archery", type: "handwear", slot: "hands", rarity: "uncommon", description: "Proficiency with bows, +2 ranged damage", effects: ["Longbow & Shortbow Proficiency", "+2 ranged weapon damage"], location: "Goblin Camp", act: 1 },
  { id: "gloves-of-power", name: "Gloves of Power", type: "handwear", slot: "hands", rarity: "uncommon", description: "Weapon hits inflict penalty to saves", effects: ["+1 Sleight of Hand", "Hits inflict -1d4 to target's saves"], location: "Goblin Camp", act: 1 },
  { id: "gloves-of-missile-snaring", name: "Gloves of Missile Snaring", type: "handwear", slot: "hands", rarity: "rare", description: "Reduce missile damage with reaction", effects: ["Reaction: Reduce missile damage by 1d10 + DEX"], location: "Grymforge", act: 1 },
  { id: "bracers-of-defence", name: "Bracers of Defence", type: "handwear", slot: "hands", rarity: "rare", description: "+2 AC when unarmored", effects: ["+2 AC when unarmored and no shield"], location: "Grymforge", act: 1 },
  { id: "gloves-of-belligerent-skies", name: "Gloves of Belligerent Skies", type: "handwear", slot: "hands", rarity: "uncommon", description: "Thunder/Lightning/Radiant damage applies Reverberation", effects: ["Thunder/Lightning/Radiant damage inflicts Reverberation (2 turns)"], location: "Underdark", act: 1 },
  { id: "hellriders-pride", name: "Hellrider's Pride", type: "handwear", slot: "hands", rarity: "uncommon", description: "Healing grants resistance to weapon damage", effects: ["+1 STR saves", "Healing grants Resistance to Bludgeoning/Piercing/Slashing (2 turns)"], location: "Last Light Inn", act: 2 },
  { id: "luminous-gloves", name: "Luminous Gloves", type: "handwear", slot: "hands", rarity: "uncommon", description: "Radiant damage inflicts Radiating Orb", effects: ["+1 STR saves", "Radiant damage inflicts Radiating Orb (2 turns)"], location: "Last Light Inn", act: 2 },
  { id: "dark-justiciar-gauntlets", name: "Dark Justiciar Gauntlets", type: "handwear", slot: "hands", rarity: "rare", description: "Necrotic damage and shadow powers", effects: ["+1 STR saves", "+1d4 Necrotic damage", "Cast Beckoning Darkness"], location: "Gauntlet of Shar", act: 2 },
  { id: "gloves-of-battlemages-power", name: "Gloves of Battlemage's Power", type: "handwear", slot: "hands", rarity: "rare", description: "Spell hits grant Arcane Acuity", effects: ["+1 STR saves", "Spell hits grant Arcane Acuity"], location: "Moonrise Towers", act: 2 },
  { id: "gauntlets-of-hill-giant-strength", name: "Gauntlets of Hill Giant Strength", type: "handwear", slot: "hands", rarity: "very_rare", description: "Set Strength to 23", effects: ["+1 STR saves", "Set Strength to 23"], location: "House of Hope", act: 3 },
  { id: "helldusk-gloves", name: "Helldusk Gloves", type: "handwear", slot: "hands", rarity: "very_rare", description: "Infernal gloves with fire damage", effects: ["+1 STR saves", "Weapons deal +1d6 Fire", "Unarmed deal +1d6 Necrotic + Bleeding", "+1 Spell Save DC", "+1 Spell Attack", "Cast Rays of Fire"], location: "House of Hope", act: 3 },
  { id: "gloves-of-soul-catching", name: "Gloves of Soul Catching", type: "handwear", slot: "hands", rarity: "legendary", description: "Ultimate monk gloves", effects: ["+2 Constitution (max 20)", "Unarmed deal +1d10 Force", "Unarmed hits heal 10 HP or grant +5 attack/saves"], location: "Wyrmway", act: 3 },
  { id: "quickspell-gloves", name: "Quickspell Gloves", type: "handwear", slot: "hands", rarity: "very_rare", description: "Cast cantrips as bonus action", effects: ["Once per Short Rest: Action cantrips cost Bonus Action"], location: "Sorcerous Sundries", act: 3 },
  { id: "gloves-of-dexterity", name: "Gloves of Dexterity", type: "handwear", slot: "hands", rarity: "very_rare", description: "Set Dexterity to 18", effects: ["Set Dexterity to 18", "+1 Attack Rolls"], location: "Sorcerous Sundries", act: 3 },
  { id: "legacy-of-the-masters", name: "Legacy of the Masters", type: "handwear", slot: "hands", rarity: "very_rare", description: "+2 attack and damage with weapons", effects: ["+1 STR saves", "+2 Attack Rolls", "+2 Damage Rolls"], location: "Flymm Cargo", act: 3 },
  { id: "flawed-helldusk-gloves", name: "Flawed Helldusk Gloves", type: "handwear", slot: "hands", rarity: "rare", description: "Weaker version of Helldusk Gloves", effects: ["+1 STR saves", "Weapons deal +1d4 Fire", "Unarmed deal +1d4 Necrotic + Bleeding chance"], location: "Lower City", act: 3 },
  { id: "gemini-gloves", name: "Gemini Gloves", type: "handwear", slot: "hands", rarity: "very_rare", description: "Cantrips target additional creature", effects: ["Cantrips target 1 additional creature (once per Short Rest)"], location: "Sorcerous Sundries", act: 3 },
];

// BOOTS/FOOTWEAR
const FOOTWEAR: BG3ItemSeed[] = [
  { id: "boots-of-speed", name: "Boots of Speed", type: "footwear", slot: "feet", rarity: "rare", description: "Double movement speed", effects: ["Click Heels: Double movement, attackers have Disadvantage"], location: "Grymforge", act: 1 },
  { id: "boots-of-stormy-clamour", name: "Boots of Stormy Clamour", type: "footwear", slot: "feet", rarity: "uncommon", description: "Inflict Reverberation when applying conditions", effects: ["Inflicting conditions applies Reverberation (2 turns)"], location: "Underdark", act: 1 },
  { id: "spiderstep-boots", name: "Spiderstep Boots", type: "footwear", slot: "feet", rarity: "uncommon", description: "Immune to Enwebbed", effects: ["Immune to Enwebbed", "Web surfaces don't slow movement"], location: "Whispering Depths", act: 1 },
  { id: "boots-of-aid-and-comfort", name: "Boots of Aid and Comfort", type: "footwear", slot: "feet", rarity: "uncommon", description: "Healing grants temporary HP", effects: ["Healing grants +3 Temp HP"], location: "Grymforge", act: 1 },
  { id: "boots-of-genial-striding", name: "Boots of Genial Striding", type: "footwear", slot: "feet", rarity: "rare", description: "Ignore difficult terrain", effects: ["Movement unimpeded by Difficult Terrain"], location: "Last Light Inn", act: 2 },
  { id: "boots-of-striding", name: "Boots of Striding", type: "footwear", slot: "feet", rarity: "uncommon", description: "Momentum on concentration", effects: ["+1 Athletics", "Gain Momentum when casting concentration spells"], location: "Moonrise Towers", act: 2 },
  { id: "dark-justiciar-boots", name: "Dark Justiciar Boots", type: "footwear", slot: "feet", rarity: "rare", description: "Shadow teleportation", effects: ["+1 DEX saves", "Cast Shadow Teleportation"], location: "Gauntlet of Shar", act: 2 },
  { id: "evasive-shoes", name: "Evasive Shoes", type: "footwear", slot: "feet", rarity: "rare", description: "+1 AC and Acrobatics", effects: ["+1 Acrobatics", "+1 AC"], location: "Lower City", act: 3 },
  { id: "disintegrating-night-walkers", name: "Disintegrating Night Walkers", type: "footwear", slot: "feet", rarity: "very_rare", description: "Misty Step and immunity to terrain effects", effects: ["Cast Misty Step", "Immune to Enwebbed/Entangled/Ensnared", "Can't slip on ice or grease"], location: "Sorcerous Sundries", act: 3 },
  { id: "helldusk-boots", name: "Helldusk Boots", type: "footwear", slot: "feet", rarity: "very_rare", description: "Teleport and deal fire damage", effects: ["Hellcrawler: Teleport and deal 2d8 Fire damage", "Ignore Difficult Terrain", "Reroll failed saves (once per Long Rest)"], location: "House of Hope", act: 3 },
  { id: "boots-of-persistence", name: "Boots of Persistence", type: "footwear", slot: "feet", rarity: "very_rare", description: "Freedom of Movement and Longstrider", effects: ["Permanent Freedom of Movement", "Permanent Longstrider"], location: "House of Hope", act: 3 },
  { id: "boots-of-psionic-movement", name: "Boots of Psionic Movement", type: "footwear", slot: "feet", rarity: "very_rare", description: "Fly spell and psychic damage", effects: ["Cast Fly", "+1 DEX saves", "Bonus Psychic damage after flying"], location: "Mind Flayer Colony", act: 2 },
  { id: "bonespike-boots", name: "Bonespike Boots", type: "footwear", slot: "feet", rarity: "rare", description: "Leap attack and AC bonus", effects: ["Leap: Possibly knock enemies Prone", "+1 AC when unarmored", "+1 Saves when unarmored"], location: "Bone Collector", act: 3 },
  { id: "linebreaker-boots", name: "Linebreaker Boots", type: "footwear", slot: "feet", rarity: "rare", description: "Dashing grants Wrath", effects: ["Dashing grants Wrath (3 turns)"], location: "Moonrise Towers", act: 2 },
  { id: "springstep-boots", name: "Springstep Boots", type: "footwear", slot: "feet", rarity: "rare", description: "Dashing grants Momentum", effects: ["Dashing grants Momentum (3 turns)"], location: "Lower City", act: 3 },
];

// CLOAKS
const CLOAKS: BG3ItemSeed[] = [
  { id: "cloak-of-protection", name: "Cloak of Protection", type: "cloak", slot: "cloak", rarity: "rare", description: "+1 AC and Saving Throws", effects: ["+1 AC", "+1 Saving Throws"], location: "Last Light Inn", act: 2 },
  { id: "cloak-of-displacement", name: "Cloak of Displacement", type: "cloak", slot: "cloak", rarity: "rare", description: "Disadvantage on attacks against you", effects: ["Attackers have Disadvantage until you take damage"], location: "House of Hope", act: 3 },
  { id: "cloak-of-the-weave", name: "Cloak of the Weave", type: "cloak", slot: "cloak", rarity: "very_rare", description: "+1 Spell Save DC and absorb elements", effects: ["+1 Spell Save DC", "+1 Spell Attack", "Absorb Elements reaction"], location: "Lower City", act: 3 },
  { id: "cindermoth-cloak", name: "Cindermoth Cloak", type: "cloak", slot: "cloak", rarity: "uncommon", description: "Attackers receive Burning", effects: ["Melee attackers receive Burning"], location: "Grymforge", act: 1 },
  { id: "cloak-of-cunning-brume", name: "Cloak of Cunning Brume", type: "cloak", slot: "cloak", rarity: "uncommon", description: "Creates fog on Disengage", effects: ["Disengage creates foggy cloud"], location: "Underdark", act: 1 },
  { id: "cloak-of-elemental-absorption", name: "Cloak of Elemental Absorption", type: "cloak", slot: "cloak", rarity: "uncommon", description: "Absorb Elements reaction", effects: ["Absorb Elements: Halve damage, add 1d6 to next attack"], location: "Moonrise Towers", act: 2 },
  { id: "fleshmelter-cloak", name: "Fleshmelter Cloak", type: "cloak", slot: "cloak", rarity: "uncommon", description: "Attackers take Acid damage", effects: ["Melee attackers take 1d4 Acid damage"], location: "Underdark", act: 1 },
  { id: "vivacious-cloak", name: "Vivacious Cloak", type: "cloak", slot: "cloak", rarity: "uncommon", description: "Temp HP when casting in melee", effects: ["Gain 8 Temp HP when casting spell while threatened"], location: "Last Light Inn", act: 2 },
  { id: "the-deathstalker-mantle", name: "The Deathstalker Mantle", type: "cloak", slot: "cloak", rarity: "rare", description: "Become invisible on kill", effects: ["Become Invisible (2 turns) when killing enemy"], location: "Assassin's Guild", act: 3 },
  { id: "shade-slayer-cloak", name: "Shade-Slayer Cloak", type: "cloak", slot: "cloak", rarity: "very_rare", description: "Critical threshold reduced while hiding", effects: ["Reduce Critical Hit threshold by 1 while Hidden"], location: "Lower City", act: 3 },
  { id: "mantle-of-the-holy-warrior", name: "Mantle of the Holy Warrior", type: "cloak", slot: "cloak", rarity: "very_rare", description: "Cast Crusader's Mantle", effects: ["Cast Crusader's Mantle (Short Rest)"], location: "Stormshore Tabernacle", act: 3 },
  { id: "nymph-cloak", name: "Nymph Cloak", type: "cloak", slot: "cloak", rarity: "very_rare", description: "Cast Dominate Person", effects: ["Cast Dominate Person (Long Rest)"], location: "Sorcerous Sundries", act: 3 },
];

// AMULETS
const AMULETS: BG3ItemSeed[] = [
  { id: "amulet-of-misty-step", name: "Amulet of Misty Step", type: "amulet", slot: "amulet", rarity: "uncommon", description: "Cast Misty Step", effects: ["Cast Misty Step (Short Rest)"], location: "Shattered Sanctum", act: 1 },
  { id: "amulet-of-silvanus", name: "Amulet of Silvanus", type: "amulet", slot: "amulet", rarity: "uncommon", description: "Cast Lesser Restoration", effects: ["Cast Lesser Restoration (Short Rest)"], location: "Emerald Grove", act: 1 },
  { id: "broodmothers-revenge", name: "Broodmother's Revenge", type: "amulet", slot: "amulet", rarity: "uncommon", description: "Poison damage on heal", effects: ["When healed, weapon gains +1d6 Poison damage"], location: "Whispering Depths", act: 1 },
  { id: "moondrop-pendant", name: "Moondrop Pendant", type: "amulet", slot: "amulet", rarity: "uncommon", description: "No opportunity attacks at low HP", effects: ["At 50% HP or less, don't provoke Opportunity Attacks"], location: "Goblin Camp", act: 1 },
  { id: "psychic-spark", name: "Psychic Spark", type: "amulet", slot: "amulet", rarity: "uncommon", description: "Extra Magic Missile dart", effects: ["Cast Magic Missile", "Magic Missile shoots +1 dart"], location: "Blighted Village", act: 1 },
  { id: "spellcrux-amulet", name: "Spellcrux Amulet", type: "amulet", slot: "amulet", rarity: "very_rare", description: "Restore any spell slot", effects: ["Restore any spell slot (Long Rest)"], location: "Sorcerous Sundries", act: 3 },
  { id: "amulet-of-greater-health", name: "Amulet of Greater Health", type: "amulet", slot: "amulet", rarity: "very_rare", description: "Set Constitution to 23", effects: ["Set Constitution to 23", "Advantage on CON saves"], location: "House of Hope", act: 3 },
  { id: "amulet-of-the-devout", name: "Amulet of the Devout", type: "amulet", slot: "amulet", rarity: "very_rare", description: "+2 Spell Save DC for Clerics", effects: ["+2 Spell Save DC", "Extra Channel Divinity"], location: "Sorcerous Sundries", act: 3 },
  { id: "amulet-of-the-harpers", name: "Amulet of the Harpers", type: "amulet", slot: "amulet", rarity: "rare", description: "Advantage on WIS saves, cast Shield", effects: ["Advantage on WIS saves", "Cast Shield (Long Rest)"], location: "Last Light Inn", act: 2 },
  { id: "periapt-of-wound-closure", name: "Periapt of Wound Closure", type: "amulet", slot: "amulet", rarity: "rare", description: "Auto-stabilize and max healing", effects: ["Auto-stabilize when Downed", "Restore max HP when healed"], location: "Arcane Tower", act: 1 },
  { id: "strange-tendril-amulet", name: "Strange Tendril Amulet", type: "amulet", slot: "amulet", rarity: "rare", description: "Cast Evard's Black Tentacles", effects: ["Cast Evard's Black Tentacles (Long Rest)"], location: "Mind Flayer Colony", act: 2 },
  { id: "the-amulet-of-lost-voices", name: "The Amulet of Lost Voices", type: "amulet", slot: "amulet", rarity: "rare", description: "Cast Speak with Dead", effects: ["Cast Speak with Dead (Long Rest)"], location: "Dank Crypt", act: 1 },
  { id: "fey-semblance-amulet", name: "Fey Semblance Amulet", type: "amulet", slot: "amulet", rarity: "very_rare", description: "Advantage on mental saves", effects: ["Advantage on INT/WIS/CHA saves"], location: "House of Hope", act: 3 },
  { id: "corvid-token", name: "Corvid Token", type: "amulet", slot: "amulet", rarity: "very_rare", description: "Transform into dire raven", effects: ["Transform into Dire Raven (13 HP)", "Feather Fall benefit"], location: "Lower City", act: 3 },
  { id: "tressym-collar", name: "Tressym Collar", type: "amulet", slot: "amulet", rarity: "very_rare", description: "Cast Telekinesis", effects: ["Cast Telekinesis (Long Rest)"], location: "Lower City", act: 3 },
  { id: "amulet-of-bhaal", name: "Amulet of Bhaal", type: "amulet", slot: "amulet", rarity: "legendary", description: "Inflict Bleeding on full HP targets", effects: ["Attacks on full HP targets inflict Bleeding"], location: "Bhaal Temple", act: 3 },
];

// RINGS
const RINGS: BG3ItemSeed[] = [
  { id: "ring-of-protection", name: "Ring of Protection", type: "ring", slot: "ring", rarity: "rare", description: "+1 AC and Saving Throws", effects: ["+1 AC", "+1 Saving Throws"], location: "Various", act: 2 },
  { id: "ring-of-free-action", name: "Ring of Free Action", type: "ring", slot: "ring", rarity: "rare", description: "Immune to difficult terrain and restraints", effects: ["Ignore Difficult Terrain", "Immune to Paralyzed/Restrained"], location: "Moonrise Towers", act: 2 },
  { id: "crusher-s-ring", name: "Crusher's Ring", type: "ring", slot: "ring", rarity: "uncommon", description: "+3m movement speed", effects: ["+3m/10ft Movement Speed"], location: "Goblin Camp", act: 1 },
  { id: "caustic-band", name: "Caustic Band", type: "ring", slot: "ring", rarity: "uncommon", description: "+2 Acid damage on weapon attacks", effects: ["+2 Acid damage on weapon attacks"], location: "Grymforge", act: 1 },
  { id: "ring-of-jumping", name: "Ring of Jumping", type: "ring", slot: "ring", rarity: "uncommon", description: "Cast Enhance Leap", effects: ["Cast Enhance Leap (Short Rest)"], location: "Blighted Village", act: 1 },
  { id: "ring-of-shadows", name: "Ring of Shadows", type: "ring", slot: "ring", rarity: "uncommon", description: "Cast Pass Without Trace", effects: ["Cast Pass Without Trace (Long Rest)"], location: "Underdark", act: 1 },
  { id: "callous-glow-ring", name: "Callous Glow Ring", type: "ring", slot: "ring", rarity: "uncommon", description: "+2 Radiant vs illuminated", effects: ["+2 Radiant damage vs illuminated targets"], location: "Gauntlet of Shar", act: 2 },
  { id: "coruscation-ring", name: "Coruscation Ring", type: "ring", slot: "ring", rarity: "uncommon", description: "Spells inflict Radiating Orb", effects: ["Spell damage inflicts Radiating Orb"], location: "Last Light Inn", act: 2 },
  { id: "snowburst-ring", name: "Snowburst Ring", type: "ring", slot: "ring", rarity: "uncommon", description: "Cold damage creates ice", effects: ["Cold damage creates ice circle"], location: "Moonrise Towers", act: 2 },
  { id: "shadow-blade-ring", name: "Shadow Blade Ring", type: "ring", slot: "ring", rarity: "uncommon", description: "Cast Shadow Blade", effects: ["Cast Shadow Blade (Short Rest)"], location: "Gauntlet of Shar", act: 2 },
  { id: "ring-of-arcane-synergy", name: "Ring of Arcane Synergy", type: "ring", slot: "ring", rarity: "rare", description: "Cantrip damage grants Arcane Synergy", effects: ["Cantrip damage grants Arcane Synergy (2 turns)"], location: "Lower City", act: 3 },
  { id: "ring-of-blink", name: "Ring of Blink", type: "ring", slot: "ring", rarity: "rare", description: "Cast Blink", effects: ["Cast Blink (Long Rest)"], location: "Sorcerous Sundries", act: 3 },
  { id: "ring-of-evasion", name: "Ring of Evasion", type: "ring", slot: "ring", rarity: "very_rare", description: "Succeed on failed DEX save", effects: ["Reaction: Succeed on failed DEX save"], location: "Sorcerous Sundries", act: 3 },
  { id: "ring-of-regeneration", name: "Ring of Regeneration", type: "ring", slot: "ring", rarity: "very_rare", description: "Heal 1d4 per turn", effects: ["Heal 1d4 HP at turn start in combat"], location: "Lower City", act: 3 },
  { id: "killers-sweetheart", name: "Killer's Sweetheart", type: "ring", slot: "ring", rarity: "very_rare", description: "Auto-crit after kill", effects: ["Next attack is Critical Hit after killing (once per Long Rest)"], location: "Gauntlet of Shar", act: 2 },
  { id: "risky-ring", name: "Risky Ring", type: "ring", slot: "ring", rarity: "rare", description: "Attack Advantage, Save Disadvantage", effects: ["Advantage on Attack Rolls", "Disadvantage on Saving Throws"], location: "Circus of the Last Days", act: 3 },
  { id: "ring-of-feywild-sparks", name: "Ring of Feywild Sparks", type: "ring", slot: "ring", rarity: "very_rare", description: "+1 Spell DC, Wild Magic triggers", effects: ["+1 Spell Save DC", "Spells trigger Wild Magic"], location: "Sorcerous Sundries", act: 3 },
  { id: "crypt-lord-ring", name: "Crypt Lord Ring", type: "ring", slot: "ring", rarity: "very_rare", description: "Cast Create Undead", effects: ["Cast Create Undead (Long Rest)"], location: "Cazador's Palace", act: 3 },
  { id: "band-of-the-mystic-scoundrel", name: "Band of the Mystic Scoundrel", type: "ring", slot: "ring", rarity: "rare", description: "Bonus action illusion/enchantment after hit", effects: ["Cast illusion/enchantment as bonus action after weapon hit"], location: "Lower City", act: 3 },
  { id: "whispering-promise", name: "Whispering Promise", type: "ring", slot: "ring", rarity: "uncommon", description: "Healed creatures gain +1d4 attack/saves", effects: ["Healed creatures gain +1d4 Attack/Saves (2 turns)"], location: "Emerald Grove", act: 1 },
];

// SHIELDS
const SHIELDS: BG3ItemSeed[] = [
  { id: "shield", name: "Shield", type: "shield", slot: "offhand", rarity: "common", description: "Basic shield", effects: ["+2 AC"], location: "Starting equipment", act: 1 },
  { id: "adamantine-shield", name: "Adamantine Shield", type: "shield", slot: "offhand", rarity: "rare", description: "Immune to crits, attackers take Reeling", effects: ["+2 AC", "Immune to Critical Hits", "Attackers take Reeling"], location: "Grymforge", act: 1 },
  { id: "shield-of-devotion", name: "Shield of Devotion", type: "shield", slot: "offhand", rarity: "rare", description: "Cast Aid", effects: ["+2 AC", "Cast Aid (Long Rest)"], location: "Last Light Inn", act: 2 },
  { id: "sentinel-shield", name: "Sentinel Shield", type: "shield", slot: "offhand", rarity: "rare", description: "Initiative bonus, Perception advantage", effects: ["+2 AC", "+3 Initiative", "Advantage on Perception"], location: "Moonrise Towers", act: 2 },
  { id: "absolute-protector", name: "Absolute Protector", type: "shield", slot: "offhand", rarity: "rare", description: "Shield Blow and Fire Shield", effects: ["+2 AC", "Shield Blow attack", "Cast Fire Shield"], location: "Mind Flayer Colony", act: 2 },
  { id: "ketheric-s-shield", name: "Ketheric's Shield", type: "shield", slot: "offhand", rarity: "rare", description: "DEX save advantage", effects: ["+2 AC", "Advantage on DEX saves"], location: "Moonrise Towers", act: 2 },
  { id: "viconias-walking-fortress", name: "Viconia's Walking Fortress", type: "shield", slot: "offhand", rarity: "legendary", description: "Ultimate defensive shield", effects: ["+3 AC", "Bulwark: Reflect projectiles", "Warding Bond", "+2 Spell Save DC"], location: "House of Grief", act: 3 },
  { id: "glowing-shield", name: "Glowing Shield", type: "shield", slot: "offhand", rarity: "uncommon", description: "Loving Protection heals", effects: ["+2 AC", "Loving Protection: Temp HP when at 50% HP"], location: "Goblin Camp", act: 1 },
  { id: "wood-woad-shield", name: "Wood Woad Shield", type: "shield", slot: "offhand", rarity: "uncommon", description: "Ensnaring Strike", effects: ["+2 AC", "Cast Ensnaring Strike"], location: "Sunlit Wetlands", act: 1 },
  { id: "shield-of-shielding", name: "Shield of Shielding", type: "shield", slot: "offhand", rarity: "rare", description: "Cast Shield spell", effects: ["+2 AC", "Cast Shield (Short Rest)"], location: "Gauntlet of Shar", act: 2 },
  { id: "justiciar-s-greatshield", name: "Justiciar's Greatshield", type: "shield", slot: "offhand", rarity: "rare", description: "Darkness Cloak in shadows", effects: ["+2 AC", "Advantage on Perception", "Darkness Cloak in shadows"], location: "Gauntlet of Shar", act: 2 },
];

// WEAPONS - A selection of popular/meta weapons
const WEAPONS: BG3ItemSeed[] = [
  // Melee
  { id: "sword-of-justice", name: "Sword of Justice", type: "weapon", slot: "mainhand", rarity: "uncommon", description: "Greatsword that casts Tyr's Protection", effects: ["2d6 Slashing", "Cast Tyr's Protection"], location: "Risen Road", act: 1 },
  { id: "sussur-greatsword", name: "Sussur Greatsword", type: "weapon", slot: "mainhand", rarity: "rare", description: "Silence enemies on hit", effects: ["2d6+1 Slashing", "Silence on hit"], location: "Blighted Village", act: 1 },
  { id: "sorrow", name: "Sorrow", type: "weapon", slot: "mainhand", rarity: "rare", description: "Glaive with Sorrowful Lash", effects: ["1d10+2 Slashing", "Sorrowful Lash: Pull enemy"], location: "Underdark", act: 1 },
  { id: "phalar-aluve", name: "Phalar Aluve", type: "weapon", slot: "mainhand", rarity: "rare", description: "Longsword with song abilities", effects: ["1d8+1 Slashing", "Shriek: AoE Thunder + Frighten", "Sing: +1d4 Damage to allies"], location: "Underdark", act: 1 },
  { id: "bloodthirst", name: "Bloodthirst", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Dagger with True Strike and crits", effects: ["1d4+2 Piercing", "True Strike cantrip", "Auto-crit on Surprised/Sleeping", "+Sneak Attack damage dice"], location: "Orin's Lair", act: 3 },
  { id: "crimson-mischief", name: "Crimson Mischief", type: "weapon", slot: "mainhand", rarity: "very_rare", description: "Shortsword with piercing bonus", effects: ["1d6+2 Piercing", "+7 Piercing vs targets below full HP", "Advantage when offhand"], location: "Orin's Lair", act: 3 },
  { id: "knife-of-the-undermountain-king", name: "Knife of the Undermountain King", type: "weapon", slot: "mainhand", rarity: "very_rare", description: "Shortsword with Advantage in shadows", effects: ["1d6+2 Piercing", "Advantage in shadows", "Critical threshold -1"], location: "Grymforge", act: 1 },
  { id: "baldurans-giantslayer", name: "Balduran's Giantslayer", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Double damage to Large+", effects: ["2d6+3 Slashing", "Double damage vs Large+", "+STR to damage again", "Advantage vs Large+"], location: "Wyrmway", act: 3 },
  { id: "duellist-s-prerogative", name: "Duellist's Prerogative", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Rapier with reaction attack", effects: ["1d8+3 Piercing", "+Necrotic = Proficiency bonus", "Reaction attack when enemy misses"], location: "Cazador's Palace", act: 3 },
  // Ranged
  { id: "titanstring-bow", name: "Titanstring Bow", type: "weapon", slot: "mainhand", rarity: "rare", description: "Add STR to damage", effects: ["1d8+2 Piercing", "+STR modifier to damage"], location: "Zhentarim Hideout", act: 1 },
  { id: "gontr-mael", name: "Gontr Mael", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Legendary longbow", effects: ["1d8+3 Piercing", "+1d4 Lightning", "Celestial Haste once per Short Rest", "Guiding Bolt on hit"], location: "Steel Watch Foundry", act: 3 },
  { id: "hellfire-hand-crossbow", name: "Hellfire Hand Crossbow", type: "weapon", slot: "mainhand", rarity: "very_rare", description: "Cast Scorching Ray, Haste", effects: ["1d6+2 Piercing", "+Fire damage", "Cast Scorching Ray", "Cast Haste"], location: "House of Hope", act: 3 },
  { id: "harold", name: "Harold", type: "weapon", slot: "mainhand", rarity: "very_rare", description: "Heavy crossbow with Bane", effects: ["1d10+2 Piercing", "Cast Bane"], location: "Lower City", act: 3 },
  // Staves
  { id: "staff-of-arcane-blessing", name: "Staff of Arcane Blessing", type: "weapon", slot: "mainhand", rarity: "rare", description: "Bless allies with Arcane attack bonus", effects: ["1d8 Bludgeoning", "Mystra's Blessing: Extra Bless with spell attack bonus"], location: "Grymforge", act: 1 },
  { id: "markoheshkir", name: "Markoheshkir", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Legendary staff with elemental attunement", effects: ["1d8+1 Bludgeoning", "Attune to element for bonus", "Extra spell slot", "+1 Spell Save DC", "+1 Spell Attack"], location: "Sorcerous Sundries", act: 3 },
  { id: "mourning-frost", name: "Mourning Frost", type: "weapon", slot: "mainhand", rarity: "rare", description: "Cold damage quarterstaff", effects: ["1d8 Bludgeoning + 1d4 Cold", "+1 Cold damage per ray/hit", "Apply Chilled"], location: "Underdark (assembled)", act: 1 },
  // Special
  { id: "nyrulna", name: "Nyrulna", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Returning trident", effects: ["1d6+3 Piercing + 3 Thunder", "Returns after throw", "Immune to falling damage", "+3m movement"], location: "Circus of the Last Days", act: 3 },
  { id: "dwarven-thrower", name: "Dwarven Thrower", type: "weapon", slot: "mainhand", rarity: "very_rare", description: "Returning warhammer", effects: ["1d8+3 Bludgeoning", "Returns after throw", "+1d8 on throw (+2d8 vs Giants)", "Stun on throw"], location: "Lower City", act: 3 },
  // Legendary weapons from builds
  { id: "mourning-frost", name: "Mourning Frost", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Powerful cold staff", effects: ["2d6 Cold damage", "+1 Cold damage per ray/bolt", "Frostbite on hit", "Heart of Ice: +1 Cold damage"], location: "Underdark (3 pieces)", act: 1 },
  { id: "markoheshkir", name: "Markoheshkir", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Legendary quarterstaff", effects: ["1d8+2 Bludgeoning", "+1 Spell Save DC", "+1 Spell Attack", "Kereska's Favor (element choice)", "Arcane Battery"], location: "Sorcerous Sundries", act: 3 },
  { id: "baldurans-giantslayer", name: "Balduran's Giantslayer", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Giant-slaying greatsword", effects: ["2d6+3 Slashing", "Double damage vs Large+", "Advantage vs Large+", "Giant Form (Grow)"], location: "Wyrmway", act: 3 },
  { id: "bloodthirst", name: "Bloodthirst", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Vampire dagger", effects: ["1d4+2 Piercing", "True Strike cantrip", "+1 Attack per Bhaal cultist killed", "Heal on kill"], location: "Bhaal Temple", act: 3 },
  { id: "rhapsody", name: "Rhapsody", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Murderous dagger", effects: ["1d4+3 Piercing", "+1 damage per creature killed", "+1 Spell Save DC per kill", "Sweet Bloodletting"], location: "Bhaal Temple", act: 3 },
  { id: "gontr-mael", name: "Gontr Mael", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Legendary longbow", effects: ["1d8+3 Piercing", "1d4 Thunder on hit", "Celestial Haste", "Promised Victory (Guiding Bolt)"], location: "Steel Watch Foundry", act: 3 },
  { id: "titanstring-bow", name: "Titanstring Bow", type: "weapon", slot: "mainhand", rarity: "rare", description: "Strength-based bow", effects: ["1d8+2 Piercing", "Add STR modifier to damage", "Requires 18 STR for full bonus"], location: "Merchant", act: 2 },
  { id: "duellists-prerogative", name: "Duelist's Prerogative", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Elegant rapier", effects: ["1d8+3 Piercing", "Extra reaction", "+1d4 Necrotic (no offhand)", "Challenge to Duel"], location: "Wyrmway", act: 3 },
  { id: "sorrow", name: "Sorrow", type: "weapon", slot: "mainhand", rarity: "rare", description: "Glaive of suffering", effects: ["1d10+2 Slashing", "Sorrowful Lash: +1 Psychic", "Gloom Infliction"], location: "Underdark", act: 1 },
  { id: "devotees-mace", name: "Devotee's Mace", type: "weapon", slot: "mainhand", rarity: "rare", description: "Holy mace", effects: ["1d6+1 Bludgeoning", "Healing Incense Aura", "+1d8 Radiant to undead"], location: "Last Light Inn", act: 2 },
  { id: "lifebringer", name: "Lifebringer", type: "weapon", slot: "mainhand", rarity: "rare", description: "Life-giving mace", effects: ["1d6+2 Bludgeoning", "+2 Temp HP on hit"], location: "Grymforge", act: 1 },
  { id: "staff-of-cherished-necromancy", name: "Staff of Cherished Necromancy", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Necromancy staff", effects: ["1d8+1 Bludgeoning", "Death kills grant +1 spell slot", "+1 Necromancy Spell DC", "Animate Dead without slots"], location: "Cazador's Palace", act: 3 },
  { id: "staff-of-crones", name: "Staff of Crones", type: "weapon", slot: "mainhand", rarity: "rare", description: "Hag's staff", effects: ["1d8 Bludgeoning", "Ray of Sickness", "+2 damage to Nature spells"], location: "Auntie Ethel's Lair", act: 1 },
  { id: "pale-oak", name: "Pale Oak", type: "weapon", slot: "mainhand", rarity: "legendary", description: "Druid's legendary staff", effects: ["1d8+3 Bludgeoning", "+1 Spell DC", "Shillelagh: Use WIS modifier", "Nature's Gift (random buff)"], location: "Act 2 Druid", act: 2 },
  { id: "staff-of-arcane-blessing", name: "Staff of Arcane Blessing", type: "weapon", slot: "mainhand", rarity: "rare", description: "Blessing staff", effects: ["1d6 Bludgeoning", "Mystra's Blessing: +1d4 to saves/attacks for party"], location: "Last Light Inn", act: 2 },
];

// ADDITIONAL ARMOR FROM BUILDS
const ADDITIONAL_ARMOR: BG3ItemSeed[] = [
  { id: "armour-of-persistence", name: "Armour of Persistence", type: "armor", slot: "body", rarity: "rare", description: "Resistant armor", effects: ["AC 18", "Resistance to Slashing/Piercing/Bludgeoning", "Blade Ward reaction"], location: "Lower City", act: 3 },
  { id: "armour-of-the-sporekeeper", name: "Armour of the Sporekeeper", type: "armor", slot: "body", rarity: "rare", description: "Poison-themed armor", effects: ["AC 12 + DEX", "Bibberbang Spores", "+1 CON saves", "Poison immunity"], location: "Underdark", act: 1 },
  { id: "poisoners-robe", name: "Poisoner's Robe", type: "armor", slot: "body", rarity: "rare", description: "Poison enhancement robe", effects: ["AC 10 + DEX", "+1 Poison damage", "Poison Trails"], location: "Underdark", act: 1 },
];

// ADDITIONAL HEADWEAR FROM BUILDS
const ADDITIONAL_HEADWEAR: BG3ItemSeed[] = [
  { id: "covert-cowl", name: "Covert Cowl", type: "headwear", slot: "head", rarity: "rare", description: "Stealth hood", effects: ["+1 Initiative", "Critical hits blind targets", "Advantage on Stealth while obscured"], location: "House of Hope", act: 3 },
  { id: "holy-lance-helm", name: "Holy Lance Helm", type: "headwear", slot: "head", rarity: "rare", description: "Divine helm", effects: ["+1 Spell Save DC", "Smite damage +1", "Divine Smite +1d6"], location: "Creche Y'llek", act: 1 },
  { id: "mask-of-soul-perception", name: "Mask of Soul Perception", type: "headwear", slot: "head", rarity: "rare", description: "Perception mask", effects: ["+2 Attack vs creatures with souls", "Detect Thoughts", "+2 Initiative"], location: "Devil's Fee", act: 3 },
  { id: "bonespike-helmet", name: "Bonespike Helmet", type: "headwear", slot: "head", rarity: "rare", description: "Aggressive helm", effects: ["+2 Unarmed damage", "Bone Spike: 2d6 Piercing on grapple"], location: "Bone Collector", act: 3 },
];

// ADDITIONAL GLOVES FROM BUILDS
const ADDITIONAL_HANDWEAR: BG3ItemSeed[] = [
  { id: "poisoners-gloves", name: "Poisoner's Gloves", type: "handwear", slot: "hands", rarity: "rare", description: "Poison gloves", effects: ["Poison damage +1d4 to weapon attacks", "Advantage on Poison checks"], location: "Underdark", act: 1 },
];

// ADDITIONAL BOOTS FROM BUILDS
const ADDITIONAL_FOOTWEAR: BG3ItemSeed[] = [
  { id: "boots-of-the-giants", name: "Boots of the Giants", type: "footwear", slot: "feet", rarity: "legendary", description: "Giant's boots", effects: ["+2 STR (max 23)", "Resistance to Bludgeoning/Slashing/Piercing while throwing"], location: "House of Hope", act: 3 },
  { id: "boots-of-uninhibited-kushigo", name: "Boots of Uninhibited Kushigo", type: "footwear", slot: "feet", rarity: "very_rare", description: "Monk boots", effects: ["+2 Unarmed damage when not wearing armor", "Ki Restoration on melee kill"], location: "Moonrise Towers", act: 2 },
  { id: "watersparkers", name: "Watersparkers", type: "footwear", slot: "feet", rarity: "rare", description: "Lightning boots", effects: ["Create water surface on movement", "+1 Lightning damage to wet targets"], location: "Grymforge", act: 1 },
];

// ADDITIONAL CLOAKS FROM BUILDS
const ADDITIONAL_CLOAKS: BG3ItemSeed[] = [
  { id: "thunderskin-cloak", name: "Thunderskin Cloak", type: "cloak", slot: "cloak", rarity: "rare", description: "Thunder cloak", effects: ["Thunder damage heals you", "Resistance to Thunder"], location: "Sorcerous Sundries", act: 3 },
];

// ADDITIONAL AMULETS FROM BUILDS
const ADDITIONAL_AMULETS: BG3ItemSeed[] = [
  { id: "blast-pendant", name: "Blast Pendant", type: "amulet", slot: "amulet", rarity: "rare", description: "Fire pendant", effects: ["+1d4 Fire damage when throwing", "Fire Resistance"], location: "Grymforge", act: 1 },
  { id: "whispering-promise", name: "Whispering Promise", type: "amulet", slot: "amulet", rarity: "uncommon", description: "Blessing amulet", effects: ["When healing, target gains Bless (2 turns)"], location: "Underdark", act: 1 },
];

// ADDITIONAL RINGS FROM BUILDS
const ADDITIONAL_RINGS: BG3ItemSeed[] = [
  { id: "killers-sweetheart", name: "Killer's Sweetheart", type: "ring", slot: "ring", rarity: "legendary", description: "Assassin's ring", effects: ["Automatic Critical Hit after killing enemy (once per Long Rest)"], location: "Self-Same Trial", act: 2 },
  { id: "risky-ring", name: "Risky Ring", type: "ring", slot: "ring", rarity: "rare", description: "High risk ring", effects: ["Advantage on all Attack Rolls", "Disadvantage on all Saving Throws"], location: "Lower City", act: 3 },
  { id: "ring-of-flinging", name: "Ring of Flinging", type: "ring", slot: "ring", rarity: "uncommon", description: "Throwing ring", effects: ["+1d4 damage when throwing"], location: "Rosymorn Monastery", act: 1 },
  { id: "resonance-stone", name: "Resonance Stone", type: "ring", slot: "ring", rarity: "rare", description: "Psychic ring", effects: ["+1d4 Psychic to unarmed attacks", "Psychic Dominance: End charm/frighten"], location: "Mind Flayer Colony", act: 2 },
  { id: "poisoners-ring", name: "Poisoner's Ring", type: "ring", slot: "ring", rarity: "rare", description: "Poison ring", effects: ["+1d4 Poison damage", "Poison Immunity"], location: "Underdark", act: 1 },
  { id: "ring-of-elemental-infusion", name: "Ring of Elemental Infusion", type: "ring", slot: "ring", rarity: "rare", description: "Elemental ring", effects: ["Weapon attacks deal +1d6 of last element you dealt"], location: "House of Hope", act: 3 },
];

// ADDITIONAL SHIELDS FROM BUILDS
const ADDITIONAL_SHIELDS: BG3ItemSeed[] = [
  { id: "viconias-walking-fortress", name: "Viconia's Walking Fortress", type: "shield", slot: "offhand", rarity: "legendary", description: "Legendary shield", effects: ["+3 AC", "Reflective Shell: Reflect projectiles", "Warding Bond", "Advantage vs spell saves"], location: "House of Grief", act: 3 },
  { id: "sentinel-shield", name: "Sentinel Shield", type: "shield", slot: "offhand", rarity: "rare", description: "Vigilant shield", effects: ["+2 AC", "Advantage on Initiative", "Advantage on Perception"], location: "Grymforge", act: 1 },
];

// Export all items
export const BG3_ITEMS: BG3ItemSeed[] = [
  ...HEADWEAR,
  ...ADDITIONAL_HEADWEAR,
  ...ARMOR,
  ...ADDITIONAL_ARMOR,
  ...HANDWEAR,
  ...ADDITIONAL_HANDWEAR,
  ...FOOTWEAR,
  ...ADDITIONAL_FOOTWEAR,
  ...CLOAKS,
  ...ADDITIONAL_CLOAKS,
  ...AMULETS,
  ...ADDITIONAL_AMULETS,
  ...RINGS,
  ...ADDITIONAL_RINGS,
  ...SHIELDS,
  ...ADDITIONAL_SHIELDS,
  ...WEAPONS,
];

// Equipment slot definitions for the planner
export const EQUIPMENT_SLOTS = [
  { id: "head", name: "Head", icon: "crown" },
  { id: "body", name: "Armor", icon: "shirt" },
  { id: "hands", name: "Gloves", icon: "hand" },
  { id: "feet", name: "Boots", icon: "footprints" },
  { id: "cloak", name: "Cloak", icon: "scroll" },
  { id: "amulet", name: "Amulet", icon: "gem" },
  { id: "ring1", name: "Ring 1", icon: "circle" },
  { id: "ring2", name: "Ring 2", icon: "circle" },
  { id: "mainhand", name: "Main Hand", icon: "sword" },
  { id: "offhand", name: "Off Hand", icon: "shield" },
] as const;
