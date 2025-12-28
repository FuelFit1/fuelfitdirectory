'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import Link from 'next/link';
import { LISTING_CATEGORIES } from '@/lib/constants';

/**
 * FeaturedCategories Component
 * Grid of clickable category cards
 */
export function FeaturedCategories() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-3">
            <span className="text-white">Explore Arizona's</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-life-cyan to-premium-gold">
              Wellness Scene
            </span>
          </h2>
          <p className="text-gray-400">Find the perfect fit for your fitness journey</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {LISTING_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.value}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Link href={`/search?category=${category.value}`}>
                <GlassCard
                  glowColor="cyan"
                  className="p-6 text-center hover:scale-105 cursor-pointer group"
                >
                  <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-white group-hover:text-life-cyan transition-colors">
                    {category.label}
                  </h3>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
