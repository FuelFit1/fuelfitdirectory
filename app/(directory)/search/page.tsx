import { Metadata } from 'next';
import { SearchFilters } from '@/components/directory/SearchFilters';
import { SearchResults } from '@/components/directory/SearchResults';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Search Arizona Wellness - FuelFitDirectory',
  description: 'Find gyms, yoga studios, massage therapy, nutrition coaches, and healthy restaurants across Arizona.',
};

interface SearchPageProps {
  searchParams: {
    q?: string;
    category?: string;
    location?: string;
    minScore?: string;
  };
}

/**
 * Search Results Page
 * Dynamic filtering and search for Arizona wellness businesses
 */
export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white mb-3">
            Search Results
          </h1>
          {searchParams.q && (
            <p className="text-gray-400">
              Showing results for: <span className="text-life-cyan">"{searchParams.q}"</span>
            </p>
          )}
        </div>

        {/* Layout: Filters + Results */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-1">
            <SearchFilters currentParams={searchParams} />
          </aside>

          {/* Results */}
          <main className="lg:col-span-3">
            <Suspense fallback={<LoadingResults />}>
              <SearchResults
                query={searchParams.q}
                category={searchParams.category}
                location={searchParams.location}
                minScore={searchParams.minScore ? parseFloat(searchParams.minScore) : undefined}
              />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}

function LoadingResults() {
  return (
    <div className="space-y-6">
      {[1, 2, 3].map((i) => (
        <div key={i} className="glass rounded-xl p-6 animate-pulse">
          <div className="h-32 bg-deep-space-light rounded-lg" />
        </div>
      ))}
    </div>
  );
}
