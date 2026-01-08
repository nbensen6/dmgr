import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Swords, BookOpen, Trophy, Users, Zap, Shield } from "lucide-react";

const TFT_TRAITS = [
  { name: "Arcana", color: "from-purple-600/80 to-purple-900/90" },
  { name: "Chrono", color: "from-cyan-500/80 to-cyan-800/90" },
  { name: "Dragon", color: "from-red-600/80 to-red-900/90" },
  { name: "Eldritch", color: "from-green-600/80 to-green-900/90" },
  { name: "Frost", color: "from-blue-400/80 to-blue-700/90" },
  { name: "Honeymancy", color: "from-amber-500/80 to-amber-800/90" },
  { name: "Portal", color: "from-indigo-500/80 to-indigo-800/90" },
  { name: "Pyro", color: "from-orange-500/80 to-orange-800/90" },
  { name: "Sugarcraft", color: "from-pink-400/80 to-pink-700/90" },
  { name: "Witchcraft", color: "from-violet-600/80 to-violet-900/90" },
];

const FEATURES = [
  {
    icon: Swords,
    title: "Team Comps",
    description: "Top-tier team compositions with positioning guides and item priorities.",
  },
  {
    icon: BookOpen,
    title: "In-Depth Guides",
    description: "Learn when to pivot, how to scout, and master your economy.",
  },
  {
    icon: Trophy,
    title: "Tier Lists",
    description: "Champion and item tier lists updated every patch.",
  },
  {
    icon: Users,
    title: "Community Builds",
    description: "Share your comps and discover what's climbing the ladder.",
  },
  {
    icon: Zap,
    title: "Augment Guides",
    description: "Know which augments to pick for every comp and situation.",
  },
  {
    icon: Shield,
    title: "Meta Reports",
    description: "Stay ahead of the meta with data-driven analysis.",
  },
];

export default function TFTPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1510] via-[#0a0a0f] to-[#0f1a1a]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#C8AA6E]/10 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#C8AA6E]/30">
          <div className="absolute inset-0 bg-gradient-to-br from-[#C8AA6E]/10 via-transparent to-[#785A28]/10" />

          <div className="relative container mx-auto px-4 py-24 text-center">
            <div className="mb-4">
              <Link href="/" className="text-gray-400 hover:text-white text-sm">
                &larr; Back to Games
              </Link>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-[#C8AA6E] via-[#F0E6D2] to-[#C8AA6E] bg-clip-text text-transparent">
                Teamfight Tactics
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Team comps, tier lists, and guides for TFT.
              Climb the ladder with the best strategies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="primary" asChild>
                <Link href="/tft/builds">Browse Comps</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/tft/tier-list">Tier List</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Traits Grid */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-8">Browse by Trait</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {TFT_TRAITS.map((trait) => (
              <Link
                key={trait.name}
                href={`/tft/builds?trait=${trait.name.toLowerCase()}`}
                className="relative group overflow-hidden rounded-xl h-24 transition-transform hover:scale-105"
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${trait.color} group-hover:opacity-80 transition-opacity`} />
                {/* Trait Name */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-semibold text-white drop-shadow-lg">
                    {trait.name}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-12">Everything You Need</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="bg-[#1a1a24]/80 backdrop-blur border-[#C8AA6E]/30 hover:border-[#C8AA6E]/60 transition-colors">
                <CardHeader>
                  <feature.icon className="w-10 h-10 text-[#C8AA6E] mb-2" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16">
          <Card className="bg-gradient-to-r from-[#1a1a24]/90 to-[#241a1a]/90 backdrop-blur border-[#C8AA6E]/30">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to climb?</h2>
              <p className="text-gray-400 mb-6">
                Sign in with Discord to save your favorite comps and share your own builds.
              </p>
              <Button size="lg" variant="primary" asChild>
                <Link href="/login">Get Started</Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#C8AA6E]/30 py-8">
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
            <p className="text-gray-500 text-sm">DMGr is not affiliated with Riot Games.</p>
            <p className="text-gray-500 text-sm mt-1">Teamfight Tactics is a trademark of Riot Games, Inc.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
