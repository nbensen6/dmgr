import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Trophy, Swords, Sparkles, Target, Map } from "lucide-react";

const CATEGORIES = [
  { name: "Builds", slug: "builds", icon: Swords, description: "Overall build tier rankings" },
  { name: "Skills", slug: "skills", icon: Sparkles, description: "Best skills for each class" },
  { name: "League Starters", slug: "league_starters", icon: Target, description: "Budget-friendly starters" },
  { name: "Boss Killers", slug: "boss_killers", icon: Trophy, description: "Best for endgame bosses" },
  { name: "Mappers", slug: "mappers", icon: Map, description: "Fast clear speed builds" },
];

export default function TierListsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Tier Lists</h1>
        <p className="text-gray-400">Meta rankings updated for the latest patch</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((category) => (
          <Link key={category.slug} href={`/tier-lists/${category.slug}`}>
            <Card className="bg-[#303462]/50 border-[#64344D] hover:border-[#85EFF7] transition-colors cursor-pointer h-full">
              <CardHeader>
                <category.icon className="w-8 h-8 text-[#85EFF7] mb-2" />
                <CardTitle>{category.name}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
