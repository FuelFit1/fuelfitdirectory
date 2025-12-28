'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { getUserRecipes } from '@/lib/firestore';
import { Calendar, Clock, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import type { Recipe } from '@/types';

interface MealHistoryProps {
  userId: string;
}

export function MealHistory({ userId }: MealHistoryProps) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');

  useEffect(() => {
    async function fetchRecipes() {
      setLoading(true);
      try {
        const data = await getUserRecipes(userId, 50);
        setRecipes(data);
      } catch (error) {
        console.error('Failed to fetch recipes:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchRecipes();
  }, [userId]);

  const filteredRecipes = recipes.filter((recipe) => {
    if (filter === 'all') return true;

    const now = new Date();
    const recipeDate = recipe.createdAt.toDate();

    if (filter === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return recipeDate >= weekAgo;
    }

    if (filter === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      return recipeDate >= monthAgo;
    }

    return true;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Meal History</h2>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {['all', 'week', 'month'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as typeof filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? 'bg-life-cyan/20 border border-life-cyan text-life-cyan'
                  : 'glass border border-white/10 text-gray-400 hover:border-white/30'
              }`}
            >
              {f === 'all' ? 'All Time' : f === 'week' ? 'This Week' : 'This Month'}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <GlassCard key={i} className="p-6 animate-pulse">
              <div className="h-24 bg-deep-space-light rounded" />
            </GlassCard>
          ))}
        </div>
      ) : filteredRecipes.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-xl font-bold text-white mb-2">No Meals Yet</h3>
          <p className="text-gray-400 mb-6">
            Start generating meals based on your mood!
          </p>
          <a
            href="/app/dashboard"
            className="inline-block px-6 py-3 bg-gradient-health text-deep-space font-semibold rounded-lg hover:scale-105 transition-transform"
          >
            Generate Your First Meal
          </a>
        </GlassCard>
      ) : (
        <div className="grid gap-4">
          {filteredRecipes.map((recipe, index) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <GlassCard className="p-6 hover:border-life-cyan/50 cursor-pointer group">
                <div className="flex items-start gap-4">
                  {/* Mood Icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-health flex items-center justify-center text-3xl flex-shrink-0">
                    {recipe.moodTags[0] === 'stressed' && '😤'}
                    {recipe.moodTags[0] === 'energized' && '⚡'}
                    {recipe.moodTags[0] === 'calm' && '😌'}
                    {recipe.moodTags[0] === 'focused' && '🎯'}
                    {recipe.moodTags[0] === 'happy' && '😊'}
                    {recipe.moodTags[0] === 'tired' && '😴'}
                    {recipe.moodTags[0] === 'anxious' && '😰'}
                    {recipe.moodTags[0] === 'motivated' && '🔥'}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-life-cyan transition-colors">
                      {recipe.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-3 line-clamp-1">
                      {recipe.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {format(recipe.createdAt.toDate(), 'MMM d, yyyy')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {recipe.prepTime + recipe.cookTime} min
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp size={14} />
                        {recipe.macroData.calories} cal
                      </div>
                      <div className="px-2 py-1 rounded-full bg-life-cyan/10 text-life-cyan border border-life-cyan/30 capitalize">
                        {recipe.moodTags[0]}
                      </div>
                    </div>
                  </div>

                  {/* Macros */}
                  <div className="hidden md:grid grid-cols-2 gap-2 text-center flex-shrink-0">
                    {[
                      { label: 'Protein', value: recipe.macroData.protein, unit: 'g' },
                      { label: 'Carbs', value: recipe.macroData.carbs, unit: 'g' },
                      { label: 'Fat', value: recipe.macroData.fat, unit: 'g' },
                      { label: 'Fiber', value: recipe.macroData.fiber, unit: 'g' },
                    ].map((macro) => (
                      <div key={macro.label} className="glass rounded-lg p-2">
                        <div className="text-xs text-gray-500">{macro.label}</div>
                        <div className="text-sm font-semibold text-organic-lime">
                          {macro.value}{macro.unit}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
