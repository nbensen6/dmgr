import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const GAMES = [
  {
    id: "poe2",
    name: "Path of Exile 2",
    description: "Build guides, tier lists, and tools for the dark fantasy ARPG.",
    image: "/poe2/bg-chimera.png",
    href: "/poe2",
    available: true,
    color: "from-[#C02B37] to-[#64344D]",
  },
  {
    id: "bg3",
    name: "Baldur's Gate 3",
    description: "Builds, guides, and walkthroughs for the Forgotten Realms.",
    image: "/bg3/bg-act1.webp",
    href: "/bg3",
    available: true,
    color: "from-amber-700 to-amber-900",
  },
  {
    id: "tft",
    name: "Teamfight Tactics",
    description: "Team comps, tier lists, and guides for Riot's auto battler.",
    image: null,
    href: "/tft",
    available: true,
    color: "from-[#C8AA6E] to-[#785A28]",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#0a0a0f] to-[#16213e] opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero */}
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
            DMGr
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-4 max-w-2xl mx-auto">
            Build guides, tier lists, and tools for your favorite games.
          </p>
          <p className="text-gray-500 mb-12">
            Choose a game to get started
          </p>
        </section>

        {/* Games Grid */}
        <section className="container mx-auto px-4 pb-24">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {GAMES.map((game) => (
              <Link
                key={game.id}
                href={game.href}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-300 ${
                  game.available
                    ? "hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/20"
                    : "opacity-60 cursor-not-allowed pointer-events-none"
                }`}
              >
                <div className="aspect-[16/10] relative">
                  {/* Background Image or Gradient */}
                  {game.image ? (
                    <>
                      <Image
                        src={game.image}
                        alt={game.name}
                        fill
                        className="object-cover"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-t ${game.color} opacity-60 group-hover:opacity-50 transition-opacity`} />
                    </>
                  ) : (
                    <div className={`absolute inset-0 bg-gradient-to-br ${game.color}`} />
                  )}

                  {/* Content Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow-lg">
                      {game.name}
                    </h2>
                    <p className="text-gray-200 text-sm md:text-base drop-shadow">
                      {game.description}
                    </p>
                    {game.available && (
                      <div className="mt-4">
                        <span className="inline-flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all">
                          Explore
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </span>
                      </div>
                    )}
                    {!game.available && (
                      <div className="mt-4">
                        <span className="inline-flex items-center gap-2 text-gray-400 font-medium">
                          Coming Soon
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="container mx-auto px-4 py-16 border-t border-gray-800">
          <h2 className="text-2xl font-bold text-center mb-12 text-gray-200">Why DMGr?</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-purple-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2">Fast & Modern</h3>
              <p className="text-gray-400 text-sm">Built with the latest tech for a smooth experience.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2">Community Driven</h3>
              <p className="text-gray-400 text-sm">Share builds, vote on tier lists, and collaborate.</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="font-semibold text-white mb-2">Verified Creators</h3>
              <p className="text-gray-400 text-sm">Trusted content from verified community members.</p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-white">Join the Community</h2>
            <p className="text-gray-400 mb-6">
              Sign in with Discord to save your builds, follow creators, and share your knowledge.
            </p>
            <Button size="lg" variant="primary" asChild>
              <Link href="/login">Sign in with Discord</Link>
            </Button>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-gray-800 py-8">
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
            <p className="text-gray-500 text-sm">DMGr is a community project.</p>
            <p className="text-gray-500 text-sm mt-1">Game trademarks belong to their respective owners.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
