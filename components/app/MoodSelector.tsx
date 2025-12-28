'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { MOOD_TAGS } from '@/lib/constants';
import { useRouter } from 'next/navigation';

/**
 * MoodSelector Component
 * The core interaction for MoodMeal AI
 */
export function MoodSelector() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const router = useRouter();

  const handleGenerate = () => {
    if (selectedMood) {
      router.push(`/app/meal-gen?mood=${selectedMood}`);
    }
  };

  return (
    <GlassCard glowColor="cyan" className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        Select Your Current Mood
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {MOOD_TAGS.map((mood, index) => {
          const isSelected = selectedMood === mood.value;

          return (
            <motion.button
              key={mood.value}
              onClick={() => setSelectedMood(mood.value)}
              className={`p-6 rounded-xl glass-strong transition-all ${
                isSelected
                  ? 'border-2 border-life-cyan shadow-neon-cyan scale-105'
                  : 'border border-white/10 hover:border-white/30'
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: isSelected ? 1.05 : 1 }}
              transition={{ delay: index * 0.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="text-4xl mb-2">{mood.emoji}</div>
              <div className={`font-medium ${isSelected ? 'text-life-cyan' : 'text-white'}`}>
                {mood.label}
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="text-center">
        <Button
          onClick={handleGenerate}
          disabled={!selectedMood}
          size="lg"
          variant="primary"
          className="px-12"
        >
          ✨ Generate My Meal
        </Button>
      </div>
    </GlassCard>
  );
}
