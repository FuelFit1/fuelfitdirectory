'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { LISTING_CATEGORIES, ARIZONA_CITIES } from '@/lib/constants';
import { Star } from 'lucide-react';

interface SearchFiltersProps {
  currentParams: {
    q?: string;
    category?: string;
    location?: string;
    minScore?: string;
  };
}

export function SearchFilters({ currentParams }: SearchFiltersProps) {
  const router = useRouter();
  const [filters, setFilters] = useState({
    category: currentParams.category || '',
    location: currentParams.location || '',
    minScore: currentParams.minScore || '',
  });

  const applyFilters = () => {
    const params = new URLSearchParams();

    if (currentParams.q) params.set('q', currentParams.q);
    if (filters.category) params.set('category', filters.category);
    if (filters.location) params.set('location', filters.location);
    if (filters.minScore) params.set('minScore', filters.minScore);

    router.push(`/search?${params.toString()}`);
  };

  const clearFilters = () => {
    setFilters({ category: '', location: '', minScore: '' });
    const params = new URLSearchParams();
    if (currentParams.q) params.set('q', currentParams.q);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <GlassCard className="p-6 sticky top-24">
      <h3 className="text-xl font-bold text-white mb-6">Filters</h3>

      {/* Category Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => setFilters({ ...filters, category: e.target.value })}
          className="w-full px-3 py-2 bg-deep-space/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-life-cyan transition-all"
        >
          <option value="">All Categories</option>
          {LISTING_CATEGORIES.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.icon} {cat.label}
            </option>
          ))}
        </select>
      </div>

      {/* Location Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          City
        </label>
        <select
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
          className="w-full px-3 py-2 bg-deep-space/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-life-cyan transition-all"
        >
          <option value="">All Cities</option>
          {ARIZONA_CITIES.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* FuelFit Score Filter */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Minimum FuelFit Score
        </label>
        <div className="space-y-2">
          {[4.5, 4.0, 3.5, 3.0].map((score) => (
            <button
              key={score}
              onClick={() => setFilters({ ...filters, minScore: score.toString() })}
              className={`w-full px-3 py-2 rounded-lg transition-all flex items-center gap-2 ${
                filters.minScore === score.toString()
                  ? 'bg-life-cyan/20 border border-life-cyan text-life-cyan'
                  : 'glass border border-white/10 text-gray-300 hover:border-white/30'
              }`}
            >
              <Star
                size={16}
                className={filters.minScore === score.toString() ? 'fill-life-cyan' : ''}
              />
              {score}+ Stars
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <Button
          onClick={applyFilters}
          variant="primary"
          className="w-full"
        >
          Apply Filters
        </Button>
        <Button
          onClick={clearFilters}
          variant="ghost"
          className="w-full"
        >
          Clear All
        </Button>
      </div>

      {/* Active Filters Count */}
      {(filters.category || filters.location || filters.minScore) && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-sm text-gray-400">
            {Object.values(filters).filter(Boolean).length} active filter
            {Object.values(filters).filter(Boolean).length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </GlassCard>
  );
}
