'use client';

import { useEffect, useState } from 'react';
import { GlassCard } from '@/components/shared/GlassCard';
import { getUserRecipes } from '@/lib/firestore';
import { Utensils, TrendingUp, Target, Flame } from 'lucide-react';
import type { Recipe } from '@/types';

interface ProfileStatsProps {
  userId: string;
  isPremium: boolean;
}

export function ProfileStats({ userId, isPremium }: ProfileStatsProps) {
  const [stats, setStats] = useState({
    totalMeals: 0,
    thisWeek: 0,
    favoriteMood: 'energized',
    avgCalories: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const recipes = await getUserRecipes(userId, 100);

        // Calculate stats
        const now = new Date();
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

        const thisWeekCount = recipes.filter(
          (r) => r.createdAt.toDate() >= weekAgo
        ).length;

        // Find most common mood
        const moodCounts: Record<string, number> = {};
        recipes.forEach((r) => {
          r.moodTags.forEach((mood) => {
            moodCounts[mood] = (moodCounts[mood] || 0) + 1;
          });
        });

        const favMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || 'energized';

        // Average calories
        const avgCal = recipes.length > 0
          ? Math.round(recipes.reduce((sum, r) => sum + r.macroData.calories, 0) / recipes.length)
          : 0;

        setStats({
          totalMeals: recipes.length,
          thisWeek: thisWeekCount,
          favoriteMood: favMood,
          avgCalories: avgCal,
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, [userId]);

  const statCards = [
    {
      icon: Utensils,
      label: 'Total Meals',
      value: stats.totalMeals,
      color: 'life-cyan',
    },
    {
      icon: Flame,
      label: 'This Week',
      value: stats.thisWeek,
      color: 'phoenix-orange',
    },
    {
      icon: Target,
      label: 'Favorite Mood',
      value: stats.favoriteMood,
      color: 'organic-lime',
    },
    {
      icon: TrendingUp,
      label: 'Avg Calories',
      value: `${stats.avgCalories}`,
      color: 'premium-gold',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <GlassCard key={i} className="p-6 animate-pulse">
            <div className="h-20 bg-deep-space-light rounded" />
          </GlassCard>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <GlassCard key={i} className="p-6 hover:scale-105 transition-transform">
            <div className={`w-12 h-12 rounded-full bg-${stat.color}/10 flex items-center justify-center mb-4`}>
              <Icon className={`text-${stat.color}`} size={24} />
            </div>
            <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white capitalize">{stat.value}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}
