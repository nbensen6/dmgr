import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Swords, BookOpen, Trophy, Users, Zap, Shield } from "lucide-react";

const POE2_CLASSES = [
  { name: "Warrior", color: "from-[#C02B37]/80 to-[#8a1f28]/90", image: "/classes/warrior.png" },
  { name: "Ranger", color: "from-[#64344D]/80 to-[#4a2639]/90", image: "/classes/ranger.png" },
  { name: "Witch", color: "from-[#303462]/80 to-[#232548]/90", image: "/classes/witch.png" },
  { name: "Mercenary", color: "from-amber-600/80 to-amber-800/90", image: "/classes/mercenary.png" },
  { name: "Monk", color: "from-[#85EFF7]/80 to-[#5bc4cc]/90", image: "/classes/monk.png" },
  { name: "Sorceress", color: "from-[#2D2437]/80 to-[#1e1827]/90", image: "/classes/sorceress.png" },
];

const FEATURES = [
  {
    icon: Swords,
    title: "Build Planner",
    description: "Interactive skill tree, gear selection, and gem linking with real-time stat calculations.",
  },
  {
    icon: BookOpen,
    title: "In-Depth Guides",
    description: "Comprehensive build guides with leveling tips, gear progression, and endgame strategies.",
  },
  {
    icon: Trophy,
    title: "Tier Lists",
    description: "Stay on top of the meta with community-voted and verified creator tier lists.",
  },
  {
    icon: Users,
    title: "Community Builds",
    description: "Share your builds, get feedback, and discover what others are playing.",
  },
  {
    icon: Zap,
    title: "Import/Export",
    description: "Easily share builds with build codes. Import from Path of Building and more.",
  },
  {
    icon: Shield,
    title: "Verified Creators",
    description: "Follow trusted content creators for quality-assured builds and guides.",
  },
];

export default function POE2Page() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background Image Layer */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/poe2/bg-witch.png')] bg-cover bg-center bg-fixed opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#64344D]/50">
          <div className="absolute inset-0 bg-gradient-to-br from-[#64344D]/20 via-transparent to-[#C02B37]/20" />

          <div className="relative container mx-auto px-4 py-24 text-center">
            <div className="mb-4">
              <Link href="/" className="text-gray-400 hover:text-white text-sm">
                &larr; Back to Games
              </Link>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-white">Path of Exile 2</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto">
              Build guides, tier lists, and tools for Path of Exile 2.
              Create, share, and discover the best builds.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="primary" asChild>
                <Link href="/poe2/builds">Browse Builds</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/poe2/planner">Build Planner</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Classes Grid */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-8">Choose Your Class</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {POE2_CLASSES.map((cls) => (
              <Link
                key={cls.name}
                href={`/poe2/builds?class=${cls.name.toLowerCase()}`}
                className="relative group overflow-hidden rounded-xl h-40 transition-transform hover:scale-105"
              >
                {/* Character Image Background */}
                <div className="absolute inset-0">
                  <Image
                    src={cls.image}
                    alt={cls.name}
                    fill
                    className="object-cover object-top scale-150"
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

        {/* Features */}
        <section className="container mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center mb-12">Everything You Need</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="bg-[#1a1a24]/80 backdrop-blur border-[#64344D]/50 hover:border-[#85EFF7]/50 transition-colors">
                <CardHeader>
                  <feature.icon className="w-10 h-10 text-[#85EFF7] mb-2" />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16">
          <Card className="bg-gradient-to-r from-[#1a1a24]/90 to-[#2a1a24]/90 backdrop-blur border-[#85EFF7]/30">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to create your first build?</h2>
              <p className="text-gray-400 mb-6">
                Sign in with Discord to save builds, join the community, and share your creations.
              </p>
              <Button size="lg" variant="primary" asChild>
                <Link href="/login">Get Started</Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-[#64344D]/50 py-8">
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
            <p className="text-gray-500 text-sm">DMGr is not affiliated with Grinding Gear Games.</p>
            <p className="text-gray-500 text-sm mt-1">Path of Exile 2 is a trademark of Grinding Gear Games.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
