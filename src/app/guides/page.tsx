import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function GuidesPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Guides</h1>
        <p className="text-gray-400">In-depth guides for builds, mechanics, and more</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="bg-[#303462]/50 border-[#64344D]">
            <CardHeader>
              <div className="h-5 bg-[#64344D] rounded animate-pulse w-2/3 mb-2" />
              <CardDescription>
                <div className="h-3 bg-[#64344D] rounded animate-pulse w-full mb-1" />
                <div className="h-3 bg-[#64344D] rounded animate-pulse w-4/5" />
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <p className="text-center text-gray-500 mt-12">
        Guides coming soon. Connect your database to get started.
      </p>
    </div>
  );
}
