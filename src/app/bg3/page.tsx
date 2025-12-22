import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Swords, BookOpen, Users, Map, Sparkles, Shield, ScrollText, Wand2, Hammer } from "lucide-react";

const BG3_CLASSES = [
  { name: "Barbarian", icon: "/bg3/classes/barbarian.png", character: "/bg3/characters/karlach.png", color: "from-red-700/80 to-red-900/90" },
  { name: "Bard", icon: "/bg3/classes/bard.png", character: "/bg3/characters/alfira.png", color: "from-pink-600/80 to-pink-800/90" },
  { name: "Cleric", icon: "/bg3/classes/cleric.png", character: "/bg3/characters/shadowheart.png", color: "from-yellow-600/80 to-yellow-800/90" },
  { name: "Druid", icon: "/bg3/classes/druid.png", character: "/bg3/characters/halsin.png", color: "from-green-700/80 to-green-900/90" },
  { name: "Fighter", icon: "/bg3/classes/fighter.png", character: "/bg3/characters/laezel.png", color: "from-orange-600/80 to-orange-800/90" },
  { name: "Monk", icon: "/bg3/classes/monk.png", character: "/bg3/characters/wwargaz.png", color: "from-cyan-600/80 to-cyan-800/90" },
  { name: "Paladin", icon: "/bg3/classes/paladin.png", character: "/bg3/characters/minthara.jpg", color: "from-amber-500/80 to-amber-700/90" },
  { name: "Ranger", icon: "/bg3/classes/ranger.png", character: "/bg3/characters/minsc.png", color: "from-emerald-600/80 to-emerald-800/90" },
  { name: "Rogue", icon: "/bg3/classes/rogue.png", character: "/bg3/characters/astarion.png", color: "from-gray-600/80 to-gray-800/90" },
  { name: "Sorcerer", icon: "/bg3/classes/sorcerer.png", character: "/bg3/characters/lorroakan.png", color: "from-purple-600/80 to-purple-800/90" },
  { name: "Warlock", icon: "/bg3/classes/warlock.png", character: "/bg3/characters/wyll.png", color: "from-violet-700/80 to-violet-900/90" },
  { name: "Wizard", icon: "/bg3/classes/wizard.png", character: "/bg3/characters/gale.png", color: "from-blue-600/80 to-blue-800/90" },
];

const CATEGORIES = [
  {
    icon: Swords,
    title: "Builds",
    description: "Optimized builds for every class and playstyle. Solo, party, and multiclass options.",
    href: "/bg3/builds",
  },
  {
    icon: Hammer,
    title: "Build Planner",
    description: "Create your own custom build with equipment, abilities, and level progression.",
    href: "/bg3/planner",
  },
  {
    icon: BookOpen,
    title: "Guides",
    description: "Comprehensive guides for quests, companions, romance, and game mechanics.",
    href: "/bg3/guides",
  },
  {
    icon: Map,
    title: "Walkthrough",
    description: "Act-by-act walkthrough covering all major quests and decisions.",
    href: "/bg3/walkthrough",
  },
  {
    icon: Users,
    title: "Companions",
    description: "Everything about your party members - builds, quests, romance, and approval.",
    href: "/bg3/companions",
  },
  {
    icon: ScrollText,
    title: "Database",
    description: "Complete database of spells, items, feats, races, and backgrounds.",
    href: "/bg3/database",
  },
  {
    icon: Wand2,
    title: "Spells",
    description: "All spells organized by class and level with detailed descriptions.",
    href: "/bg3/spells",
  },
];

export default function BG3Page() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/bg3/bg-act2.webp')] bg-cover bg-center bg-fixed opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-amber-900/30">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-transparent to-red-900/20" />

          <div className="relative container mx-auto px-4 py-24 text-center">
            <div className="mb-4">
              <Link href="/" className="text-gray-400 hover:text-white text-sm">
                &larr; Back to Games
              </Link>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">Baldur&apos;s Gate 3</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Builds, guides, and tools for your adventure in the Forgotten Realms.
              Master every class and conquer Faerûn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="primary" asChild>
                <Link href="/bg3/builds">Browse Builds</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/bg3/walkthrough">Walkthrough</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Classes Grid */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-8">Choose Your Class</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {BG3_CLASSES.map((cls) => (
              <Link
                key={cls.name}
                href={`/bg3/builds?class=${cls.name.toLowerCase()}`}
                className="relative group overflow-hidden rounded-xl h-40 transition-transform hover:scale-105"
              >
                {/* Character Portrait Background */}
                <div className="absolute inset-0">
                  <Image
                    src={cls.character}
                    alt={cls.name}
                    fill
                    className="object-cover object-top scale-125"
                  />
                </div>
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${cls.color} group-hover:opacity-70 transition-opacity`} />
                {/* Class Name */}
                <div className="absolute inset-0 flex items-end justify-center pb-4">
                  <span className="text-lg font-semibold text-white drop-shadow-lg">
                    {cls.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-12">Explore</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <Link key={category.title} href={category.href}>
                <Card className="bg-[#1a1a24]/80 backdrop-blur border-amber-900/30 hover:border-amber-500/50 transition-colors h-full">
                  <CardHeader>
                    <category.icon className="w-10 h-10 text-amber-500 mb-2" />
                    <CardTitle>{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Builds Preview */}
        <section className="container mx-auto px-4 py-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Popular Builds</h2>
            <Link href="/bg3/builds" className="text-amber-500 hover:text-amber-400 text-sm">
              View All &rarr;
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: "Swords Bard", class: "Bard", desc: "Versatile melee/support hybrid" },
              { name: "Assassin Rogue", class: "Rogue", desc: "One-shot burst damage" },
              { name: "Tempest Cleric", class: "Cleric", desc: "Lightning-powered divine striker" },
              { name: "Vengeance Paladin", class: "Paladin", desc: "Holy smite damage dealer" },
            ].map((build) => (
              <Card key={build.name} className="bg-[#1a1a24]/80 border-gray-800 hover:border-amber-900/50 transition-colors">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{build.name}</CardTitle>
                  <CardDescription className="text-amber-500">{build.class}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-400">{build.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16">
          <Card className="bg-gradient-to-r from-[#1a1a24]/90 to-[#241a1a]/90 backdrop-blur border-amber-900/30">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to share your builds?</h2>
              <p className="text-gray-400 mb-6">
                Sign in with Discord to save builds, rate guides, and join the community.
              </p>
              <Button size="lg" variant="primary" asChild>
                <Link href="/login">Get Started</Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-amber-900/30 py-8">
          <div className="container mx-auto px-4 text-center">
            <a
              href="https://ko-fi.com/dmgr773737"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF5E5B] hover:bg-[#ff4744] text-white font-medium rounded-lg transition-colors mb-4"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.881 8.948c-.773-4.085-4.859-4.593-4.859-4.593H.723c-.604 0-.679.798-.679.798s-.082 7.324-.022 11.822c.164 2.424 2.586 2.672 2.586 2.672s8.267-.023 11.966-.049c2.438-.426 2.683-2.566 2.658-3.734 4.352.24 7.422-2.831 6.649-6.916zm-11.062 3.511c-1.246 1.453-4.011 3.976-4.011 3.976s-.121.119-.31.023c-.076-.057-.108-.09-.108-.09-.443-.441-3.368-3.049-4.034-3.954-.709-.965-1.041-2.7-.091-3.71.951-1.01 3.005-1.086 4.363.407 0 0 1.565-1.782 3.468-.963 1.904.82 1.832 3.011.723 4.311z"/>
              </svg>
              Support on Ko-fi
            </a>
            <p className="text-gray-500 text-sm">DMGr is not affiliated with Larian Studios or Wizards of the Coast.</p>
            <p className="text-gray-500 text-sm mt-1">Baldur&apos;s Gate 3 is a trademark of Larian Studios.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
