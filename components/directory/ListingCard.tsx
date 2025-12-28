'use client';

import { motion } from 'framer-motion';
import { MapPin, Star, ExternalLink, Heart } from 'lucide-react';
import { GlassCard } from '@/components/shared/GlassCard';
import { Listing } from '@/types';
import { getScoreColor, formatPhone } from '@/lib/utils';
import Link from 'next/link';
import { useState } from 'react';

interface ListingCardProps {
  listing: Partial<Listing>;
  index?: number;
}

/**
 * ListingCard Component
 * Displays a business listing with FuelFit Score
 */
export function ListingCard({ listing, index = 0 }: ListingCardProps) {
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    setIsSaved(!isSaved);
    // TODO: Implement Firebase save functionality
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <GlassCard
        glowColor="cyan"
        className="p-6 hover:scale-[1.02] cursor-pointer"
      >
        <div className="flex gap-4">
          {/* Image */}
          <div className="w-32 h-32 rounded-lg bg-deep-space-light flex items-center justify-center text-4xl flex-shrink-0 overflow-hidden">
            {listing.images && listing.images[0] ? (
              <img
                src={listing.images[0]}
                alt={listing.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <span>🏋️</span>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div className="flex-1">
                <Link href={`/listing/${listing.slug}`}>
                  <h3 className="text-xl font-bold text-white hover:text-life-cyan transition-colors mb-1">
                    {listing.name}
                  </h3>
                </Link>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <span className="px-2 py-1 rounded-full bg-life-cyan/10 text-life-cyan border border-life-cyan/30">
                    {listing.category?.replace('-', ' ')}
                  </span>
                  {listing.isPremium && (
                    <span className="px-2 py-1 rounded-full bg-premium-gold/10 text-premium-gold border border-premium-gold/30">
                      ⭐ Premium
                    </span>
                  )}
                </div>
              </div>

              {/* Save Button */}
              <button
                onClick={handleSave}
                className="p-2 rounded-full glass hover:bg-white/10 transition-all"
              >
                <Heart
                  size={20}
                  className={isSaved ? 'fill-phoenix-orange text-phoenix-orange' : 'text-gray-400'}
                />
              </button>
            </div>

            {/* FuelFit Score */}
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(listing.fuelFitScore || 0)
                        ? 'fill-premium-gold text-premium-gold'
                        : 'text-gray-600'
                    }
                  />
                ))}
              </div>
              <span className={`font-bold ${getScoreColor(listing.fuelFitScore || 0)}`}>
                {listing.fuelFitScore?.toFixed(1)}
              </span>
              <span className="text-sm text-gray-400">
                ({listing.reviewCount || 0} reviews)
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-300 text-sm mb-3 line-clamp-2">
              {listing.description}
            </p>

            {/* Location & Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <MapPin size={14} />
                <span>
                  {listing.address?.city}, {listing.address?.state}
                </span>
              </div>

              {listing.affiliatePerksUrl && (
                <a
                  href={listing.affiliatePerksUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-organic-lime hover:text-organic-lime-dark transition-colors"
                >
                  <ExternalLink size={14} />
                  Special Offers
                </a>
              )}
            </div>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}
