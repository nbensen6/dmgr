import { auth } from "@/lib/auth/config";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header */}
        <div className="flex items-center gap-6 mb-8">
          {session.user.image ? (
            <img
              src={session.user.image}
              alt={session.user.name || "User"}
              className="w-24 h-24 rounded-full"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-zinc-800 flex items-center justify-center text-2xl font-bold text-zinc-500">
              {session.user.name?.[0] || "?"}
            </div>
          )}
          <div>
            <h1 className="text-2xl font-bold">{session.user.name}</h1>
            <p className="text-zinc-400">{session.user.email}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold">0</div>
              <div className="text-zinc-400 text-sm">Builds Created</div>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold">0</div>
              <div className="text-zinc-400 text-sm">Guides Written</div>
            </CardContent>
          </Card>
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardContent className="pt-6 text-center">
              <div className="text-3xl font-bold">0</div>
              <div className="text-zinc-400 text-sm">Saved Builds</div>
            </CardContent>
          </Card>
        </div>

        {/* My Builds */}
        <Card className="bg-zinc-900/50 border-zinc-800 mb-6">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>My Builds</CardTitle>
            <Button variant="primary" size="sm" asChild>
              <Link href="/planner">Create Build</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <p className="text-zinc-500 text-center py-8">
              You haven&apos;t created any builds yet.
            </p>
          </CardContent>
        </Card>

        {/* Saved Builds */}
        <Card className="bg-zinc-900/50 border-zinc-800">
          <CardHeader>
            <CardTitle>Saved Builds</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-zinc-500 text-center py-8">
              You haven&apos;t saved any builds yet.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
