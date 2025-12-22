import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function BuildsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Builds</h1>
        <p className="text-gray-400">Discover community and verified builds for Path of Exile 2</p>
      </div>

      {/* Placeholder grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} className="bg-[#303462]/50 border-[#64344D]">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#64344D] animate-pulse" />
                <div className="flex-1">
                  <div className="h-4 bg-[#64344D] rounded animate-pulse w-3/4 mb-2" />
                  <div className="h-3 bg-[#64344D] rounded animate-pulse w-1/2" />
                </div>
              </div>
              <CardDescription>
                <div className="h-3 bg-[#64344D] rounded animate-pulse w-full mb-1" />
                <div className="h-3 bg-[#64344D] rounded animate-pulse w-2/3" />
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <p className="text-center text-gray-500 mt-12">
        Builds coming soon. Connect your database to get started.
      </p>
    </div>
  );
}
