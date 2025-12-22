"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import { ChevronDown, User, LogOut, BookOpen, Swords, Trophy } from "lucide-react";

export function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#64344D] bg-[#2D2437]/95 backdrop-blur supports-[backdrop-filter]:bg-[#2D2437]/60">
      <div className="flex h-14 items-center justify-between px-4 w-full">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold text-white">DMGr</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link
              href="/builds"
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#303462]"
            >
              <Swords className="w-4 h-4" />
              Builds
            </Link>
            <Link
              href="/guides"
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#303462]"
            >
              <BookOpen className="w-4 h-4" />
              Guides
            </Link>
            <Link
              href="/tier-lists"
              className="flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-[#303462]"
            >
              <Trophy className="w-4 h-4" />
              Tier Lists
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          {status === "loading" ? (
            <div className="w-8 h-8 rounded-full bg-[#303462] animate-pulse" />
          ) : session?.user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-[#303462] transition-colors">
                  {session.user.image ? (
                    <img
                      src={session.user.image}
                      alt={session.user.name || "User"}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-[#64344D] flex items-center justify-center">
                      <User className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                  <span className="text-sm text-gray-300 hidden sm:inline">
                    {session.user.name}
                  </span>
                  <ChevronDown className="w-4 h-4 text-[#85EFF7]" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-48 mt-2 p-1 bg-[#303462] border border-[#64344D] rounded-lg shadow-xl"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/profile"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#64344D] rounded-md cursor-pointer"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/create/build"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-white hover:bg-[#64344D] rounded-md cursor-pointer"
                  >
                    <Swords className="w-4 h-4" />
                    Create Build
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1 border-t border-[#64344D]" />
                <DropdownMenuItem
                  onClick={() => signOut()}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[#C02B37] hover:text-red-300 hover:bg-[#64344D] rounded-md cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button variant="primary" size="sm" asChild>
              <Link href="/login">Sign In</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
