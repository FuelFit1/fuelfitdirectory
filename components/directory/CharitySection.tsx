'use client';

import { motion } from 'framer-motion';
import { Heart, ExternalLink } from 'lucide-react';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';

/**
 * CharitySection Component
 * Displays the "Charity of the Month" with zero-fee donations
 */
export function CharitySection() {
  // TODO: Fetch from Firestore
  const currentCharity = {
    name: 'Phoenix Children\'s Hospital',
    ein: '86-0234567',
    description: 'Supporting health and wellness programs for Arizona kids.',
    logoUrl: '',
    donationLink: 'https://donate.phoenixchildrens.org',
  };

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-3">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-organic-lime to-life-cyan">
                Charity of the Month
              </span>
            </h2>
            <p className="text-gray-400">
              100% of donations go directly to verified 501(c)(3) organizations
            </p>
          </div>

          <GlassCard glowColor="lime" className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              {/* Logo */}
              <div className="w-32 h-32 rounded-full bg-organic-lime/10 border-2 border-organic-lime flex items-center justify-center flex-shrink-0">
                <Heart size={64} className="text-organic-lime" />
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {currentCharity.name}
                </h3>
                <p className="text-gray-300 mb-4">{currentCharity.description}</p>
                <div className="flex items-center gap-2 text-sm text-gray-400 justify-center md:justify-start mb-4">
                  <span className="px-3 py-1 rounded-full glass border border-organic-lime/30">
                    Verified EIN: {currentCharity.ein}
                  </span>
                </div>
              </div>

              {/* Donate Button */}
              <div className="flex-shrink-0">
                <a
                  href={currentCharity.donationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="primary" size="lg" className="bg-gradient-health">
                    <Heart size={20} className="mr-2" />
                    Donate Now
                    <ExternalLink size={16} className="ml-2" />
                  </Button>
                </a>
              </div>
            </div>

            {/* Zero Fee Banner */}
            <div className="mt-6 p-4 rounded-lg glass-strong border border-organic-lime/30 text-center">
              <p className="text-sm text-organic-lime font-medium">
                ✓ Zero Transaction Fees • ✓ Verified 501(c)(3) • ✓ Tax Deductible
              </p>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
