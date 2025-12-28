'use client';

import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { Clock, Heart } from 'lucide-react';

/**
 * RecentMeals Component
 * Displays user's recently generated meals
 */
export function RecentMeals() {
  // TODO: Fetch from Firestore
  const recentMeals = [
    {
      id: '1',
      title: 'Energizing Green Smoothie Bowl',
      mood: 'energized',
      emoji: '⚡',
      timestamp: '2 hours ago',
      calories: 350,
    },
    {
      id: '2',
      title: 'Calming Chamomile Overnight Oats',
      mood: 'calm',
      emoji: '😌',
      timestamp: '1 day ago',
      calories: 280,
    },
    {
      id: '3',
      title: 'Focus-Boosting Salmon Bowl',
      mood: 'focused',
      emoji: '🎯',
      timestamp: '2 days ago',
      calories: 520,
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-6">Recent Meals</h2>

      <div className="grid gap-4">
        {recentMeals.map((meal, index) => (
          <motion.div
            key={meal.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard className="p-5 hover:border-life-cyan/50 cursor-pointer group">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-health flex items-center justify-center text-3xl flex-shrink-0">
                  {meal.emoji}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-white mb-1 group-hover:text-life-cyan transition-colors">
                    {meal.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {meal.timestamp}
                    </span>
                    <span>{meal.calories} cal</span>
                  </div>
                </div>

                <button className="p-2 rounded-full glass hover:bg-white/10 transition-all">
                  <Heart size={20} className="text-gray-400 hover:text-phoenix-orange" />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
