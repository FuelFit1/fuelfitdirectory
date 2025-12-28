'use client';

import { useEffect, useState } from 'react';
import { ListingCard } from './ListingCard';
import { getListings } from '@/lib/firestore';
import type { Listing } from '@/types';
import { Loader2 } from 'lucide-react';

interface SearchResultsProps {
  query?: string;
  category?: string;
  location?: string;
  minScore?: number;
}

export function SearchResults({ query, category, location, minScore }: SearchResultsProps) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchListings() {
      setLoading(true);
      setError(null);

      try {
        let results = await getListings({
          category,
          city: location,
        });

        // Client-side filtering for query and minScore
        if (query) {
          const searchTerm = query.toLowerCase();
          results = results.filter(
            (listing) =>
              listing.name.toLowerCase().includes(searchTerm) ||
              listing.description.toLowerCase().includes(searchTerm)
          );
        }

        if (minScore) {
          results = results.filter((listing) => listing.fuelFitScore >= minScore);
        }

        setListings(results);
      } catch (err) {
        console.error('Search error:', err);
        setError('Failed to load listings. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    fetchListings();
  }, [query, category, location, minScore]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-12 h-12 text-life-cyan animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <p className="text-phoenix-orange mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-life-cyan hover:underline"
        >
          Try again
        </button>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-2xl font-bold text-white mb-2">No Results Found</h3>
        <p className="text-gray-400 mb-6">
          Try adjusting your filters or search term
        </p>
        <a href="/search" className="text-life-cyan hover:underline">
          Clear all filters
        </a>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <p className="text-gray-400">
          <span className="text-white font-semibold">{listings.length}</span> result
          {listings.length !== 1 ? 's' : ''} found
        </p>
      </div>

      <div className="space-y-6">
        {listings.map((listing, index) => (
          <ListingCard key={listing.id} listing={listing} index={index} />
        ))}
      </div>
    </div>
  );
}
