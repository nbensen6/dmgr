"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useBG3Builds } from "@/lib/hooks/use-bg3-builds";
import { BuildCard } from "@/components/bg3/build-card";
import { BuildFilters } from "@/components/bg3/build-filters";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import type { BG3BuildFilters, BG3BuildSortOption } from "@/types/bg3";

function BG3BuildsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Parse initial filters from URL
  const initialFilters: BG3BuildFilters = {
    class: searchParams.get("class") || undefined,
    subclass: searchParams.get("subclass") || undefined,
    origin: searchParams.get("origin") || undefined,
    playstyle: searchParams.get("playstyle") || undefined,
    difficulty: searchParams.get("difficulty") || undefined,
    search: searchParams.get("search") || undefined,
  };

  const initialSort = (searchParams.get("sort") as BG3BuildSortOption) || "newest";
  const initialPage = parseInt(searchParams.get("page") || "1");

  const [filters, setFilters] = useState<BG3BuildFilters>(initialFilters);
  const [sort, setSort] = useState<BG3BuildSortOption>(initialSort);
  const [page, setPage] = useState(initialPage);

  const { data, isLoading, error } = useBG3Builds(filters, sort, page, 12);

  // Update URL when filters change
  const updateUrl = (newFilters: BG3BuildFilters, newSort: BG3BuildSortOption, newPage: number) => {
    const params = new URLSearchParams();
    if (newFilters.class) params.set("class", newFilters.class);
    if (newFilters.subclass) params.set("subclass", newFilters.subclass);
    if (newFilters.origin) params.set("origin", newFilters.origin);
    if (newFilters.playstyle) params.set("playstyle", newFilters.playstyle);
    if (newFilters.difficulty) params.set("difficulty", newFilters.difficulty);
    if (newFilters.search) params.set("search", newFilters.search);
    if (newSort !== "newest") params.set("sort", newSort);
    if (newPage > 1) params.set("page", newPage.toString());

    const queryString = params.toString();
    router.push(`/bg3/builds${queryString ? `?${queryString}` : ""}`);
  };

  const handleFiltersChange = (newFilters: BG3BuildFilters) => {
    setFilters(newFilters);
    setPage(1);
    updateUrl(newFilters, sort, 1);
  };

  const handleSortChange = (newSort: BG3BuildSortOption) => {
    setSort(newSort);
    setPage(1);
    updateUrl(filters, newSort, 1);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    updateUrl(filters, sort, newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] relative">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/bg3/bg-act2.webp')] bg-cover bg-center bg-fixed opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f] via-[#0a0a0f]/80 to-[#0a0a0f]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/bg3"
              className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to BG3
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
              Baldur&apos;s Gate 3 Builds
            </h1>
            <p className="text-gray-400">
              Discover optimized builds for every class and playstyle
            </p>
          </div>

          {/* Filters */}
          <div className="mb-8">
            <BuildFilters
              filters={filters}
              sort={sort}
              onFiltersChange={handleFiltersChange}
              onSortChange={handleSortChange}
            />
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-24">
              <p className="text-red-400 mb-4">Failed to load builds</p>
              <Button variant="outline" onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </div>
          )}

          {/* Empty State */}
          {data && data.items.length === 0 && (
            <div className="text-center py-24">
              <p className="text-gray-400 mb-4">No builds found matching your criteria</p>
              <Button variant="outline" onClick={() => handleFiltersChange({})}>
                Clear Filters
              </Button>
            </div>
          )}

          {/* Builds Grid */}
          {data && data.items.length > 0 && (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {data.items.map((build) => (
                  <BuildCard key={build.id} build={build} />
                ))}
              </div>

              {/* Pagination */}
              {data.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page === 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>
                  <span className="px-4 text-gray-400">
                    Page {page} of {data.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={page === data.totalPages}
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BG3BuildsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
      }
    >
      <BG3BuildsContent />
    </Suspense>
  );
}
