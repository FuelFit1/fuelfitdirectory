'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { Zap, Clock, TrendingUp } from 'lucide-react';

/**
 * UsageStats Component
 * Shows user's daily usage and limits
 */
export function UsageStats() {
  // TODO: Fetch from user data
  const stats = {
    mealsToday: 2,
    mealsLimit: 3, // Free tier
    totalMeals: 47,
    streakDays: 7,
  };

  const percentUsed = (stats.mealsToday / stats.mealsLimit) * 100;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Today's Usage */}
      <GlassCard className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-life-cyan/10 flex items-center justify-center">
            <Zap className="text-life-cyan" size={24} />
          </div>
          <div>
            <h3 className="text-sm text-gray-400">Today's Meals</h3>
            <p className="text-2xl font-bold text-white">
              {stats.mealsToday}/{stats.mealsLimit}
            </p>
          </div>
        </div>
        <div className="w-full h-2 bg-deep-space-light rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-health"
            initial={{ width: 0 }}
            animate={{ width: `${percentUsed}%` }}
            transition={{ duration: 1, delay: 0.3 }}
          />
        </div>
        {stats.mealsToday >= stats.mealsLimit && (
          <p className="mt-3 text-sm text-phoenix-orange">
            Daily limit reached.{' '}
            <a href="/app/pricing" className="underline font-medium">
              Upgrade for unlimited
            </a>
          </p>
        )}
      </GlassCard>

      {/* Total Generated */}
      <GlassCard className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-organic-lime/10 flex items-center justify-center">
            <TrendingUp className="text-organic-lime" size={24} />
          </div>
          <div>
            <h3 className="text-sm text-gray-400">Total Meals</h3>
            <p className="text-2xl font-bold text-white">{stats.totalMeals}</p>
          </div>
        </div>
      </GlassCard>

      {/* Streak */}
      <GlassCard className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-premium-gold/10 flex items-center justify-center">
            <Clock className="text-premium-gold" size={24} />
          </div>
          <div>
            <h3 className="text-sm text-gray-400">Current Streak</h3>
            <p className="text-2xl font-bold text-white">{stats.streakDays} days 🔥</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
