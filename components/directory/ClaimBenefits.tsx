'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { Edit, MessageSquare, TrendingUp, Star, Bell, Shield } from 'lucide-react';

const benefits = [
  {
    icon: Edit,
    title: 'Manage Your Profile',
    description: 'Update hours, photos, descriptions, and contact information anytime.',
    color: 'life-cyan',
  },
  {
    icon: MessageSquare,
    title: 'Respond to Reviews',
    description: 'Engage with customers and build trust by responding to feedback.',
    color: 'organic-lime',
  },
  {
    icon: TrendingUp,
    title: 'Track Analytics',
    description: 'See views, clicks, and engagement metrics for your listing.',
    color: 'premium-gold',
  },
  {
    icon: Star,
    title: 'Boost Your Score',
    description: 'Improve your FuelFit Score with verified information and customer service.',
    color: 'phoenix-orange',
  },
  {
    icon: Bell,
    title: 'Get Notifications',
    description: 'Receive alerts for new reviews, messages, and customer inquiries.',
    color: 'life-cyan',
  },
  {
    icon: Shield,
    title: 'Verified Badge',
    description: 'Display a verified badge to increase customer confidence.',
    color: 'organic-lime',
  },
];

export function ClaimBenefits() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {benefits.map((benefit, index) => {
        const Icon = benefit.icon;

        return (
          <motion.div
            key={benefit.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard className="p-6 h-full hover:scale-105 transition-transform">
              <div className={`w-14 h-14 rounded-xl bg-${benefit.color}/10 flex items-center justify-center mb-4`}>
                <Icon className={`text-${benefit.color}`} size={28} />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                {benefit.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
