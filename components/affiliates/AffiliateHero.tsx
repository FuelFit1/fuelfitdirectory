'use client';

import { motion } from 'framer-motion';
import { Book, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

/**
 * AffiliateHero Component
 * Mobile-optimized header for book companion page
 */
export function AffiliateHero() {
  return (
    <div className="sticky top-0 z-50 glass-strong border-b border-white/10 backdrop-blur-xl">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-life-cyan transition-colors mb-4"
        >
          <ArrowLeft size={16} />
          Back to Directory
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Book Icon */}
          <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-phoenix flex items-center justify-center shadow-neon-orange">
            <Book size={40} className="text-white" />
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            <span className="text-transparent bg-clip-text bg-gradient-phoenix">
              Book Resources
            </span>
          </h1>

          <p className="text-gray-300 mb-2">
            As seen in <strong className="text-premium-gold">"FuelFit: The Complete Guide"</strong>
          </p>

          <p className="text-sm text-gray-400">
            Tap any link below to access exclusive deals on products mentioned in the book.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
