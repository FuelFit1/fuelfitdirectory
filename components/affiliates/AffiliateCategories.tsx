'use client';

import { motion } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { GlassCard } from '@/components/shared/GlassCard';
import { Affiliate } from '@/types';
import { AFFILIATE_CATEGORIES } from '@/lib/constants';

interface AffiliateCategoriesProps {
  affiliatesByCategory: Record<string, Partial<Affiliate>[]>;
}

/**
 * AffiliateCategories Component
 * Collapsible accordion with affiliate links
 */
export function AffiliateCategories({ affiliatesByCategory }: AffiliateCategoriesProps) {
  const [openCategories, setOpenCategories] = useState<Set<string>>(
    new Set(['supplements']) // First category open by default
  );

  const toggleCategory = (category: string) => {
    const newOpen = new Set(openCategories);
    if (newOpen.has(category)) {
      newOpen.delete(category);
    } else {
      newOpen.add(category);
    }
    setOpenCategories(newOpen);
  };

  const handleLinkClick = (affiliateId: string, link: string) => {
    // TODO: Track click in Firestore analytics
    console.log('Affiliate click:', affiliateId);
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-4 mt-8">
      {AFFILIATE_CATEGORIES.map((category, index) => {
        const isOpen = openCategories.has(category.value);
        const affiliates = affiliatesByCategory[category.value] || [];

        return (
          <motion.div
            key={category.value}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <GlassCard className="overflow-hidden">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category.value)}
                className="w-full p-5 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  <div className="text-left">
                    <h3 className="font-bold text-white">{category.label}</h3>
                    <p className="text-sm text-gray-400">
                      {affiliates.length} {affiliates.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  size={24}
                  className={`text-life-cyan transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Category Content */}
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/10"
                >
                  <div className="p-4 space-y-3">
                    {affiliates.map((affiliate) => (
                      <motion.button
                        key={affiliate.id}
                        onClick={() => handleLinkClick(affiliate.id!, affiliate.link!)}
                        className="w-full p-4 rounded-lg glass-strong hover:border-life-cyan/50 transition-all text-left group"
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-white mb-1 group-hover:text-life-cyan transition-colors">
                              {affiliate.name}
                            </h4>
                            <p className="text-sm text-gray-400">
                              {affiliate.description}
                            </p>
                          </div>
                          <ExternalLink
                            size={20}
                            className="text-life-cyan flex-shrink-0 mt-1 group-hover:scale-110 transition-transform"
                          />
                        </div>
                      </motion.button>
                    ))}

                    {affiliates.length === 0 && (
                      <p className="text-center text-gray-500 py-4">
                        Coming soon...
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
