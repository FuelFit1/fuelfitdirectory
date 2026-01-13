'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { MOOD_TAGS } from '@/lib/constants';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';

/**
 * Meal Generator Page
 * Calls Gemini AI to generate personalized recipes
 */
export default function MealGenPage() {
  const searchParams = useSearchParams();
  const moodParam = searchParams.get('mood');

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedMeal, setGeneratedMeal] = useState<any>(null);

  const currentMood = MOOD_TAGS.find((m) => m.value === moodParam);

  const generateMeal = useCallback(async () => {
    setIsGenerating(true);

    // TODO: Call Gemini API via Cloud Function
    // Simulated generation for now
    await new Promise((resolve) => setTimeout(resolve, 3000));

    setGeneratedMeal({
      title: `${currentMood?.label} Energy Bowl`,
      description: 'A nutrient-dense meal designed to support your current emotional state.',
      ingredients: [
        { name: 'Quinoa', amount: '1', unit: 'cup' },
        { name: 'Spinach', amount: '2', unit: 'cups' },
        { name: 'Avocado', amount: '1/2', unit: 'whole' },
        { name: 'Salmon', amount: '6', unit: 'oz' },
      ],
      instructions: [
        'Cook quinoa according to package directions.',
        'Grill salmon with olive oil and lemon.',
        'Combine spinach, quinoa, and sliced avocado.',
        'Top with grilled salmon and enjoy!',
      ],
      macros: {
        calories: 520,
        protein: 35,
        carbs: 45,
        fat: 22,
        fiber: 12,
      },
    });

    setIsGenerating(false);
  }, [currentMood]);

  useEffect(() => {
    if (moodParam && !generatedMeal) {
      generateMeal();
    }
  }, [moodParam, generatedMeal, generateMeal]);

  return (
    <div className="p-6 md:p-10 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/app/dashboard"
          className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-life-cyan transition-colors mb-4"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
        <h1 className="text-3xl font-bold text-white">Generate Meal</h1>
      </div>

      {/* Mood Display */}
      {currentMood && (
        <GlassCard className="p-6 mb-8 text-center">
          <div className="text-6xl mb-3">{currentMood.emoji}</div>
          <h2 className="text-2xl font-bold text-life-cyan">
            Feeling {currentMood.label}
          </h2>
        </GlassCard>
      )}

      {/* Loading State */}
      {isGenerating && (
        <GlassCard className="p-12 text-center">
          <Loader2 className="w-16 h-16 text-life-cyan animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-300">
            Crafting your personalized meal...
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Analyzing nutrition data and flavor profiles
          </p>
        </GlassCard>
      )}

      {/* Generated Meal */}
      {generatedMeal && !isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <GlassCard glowColor="lime" className="p-8">
            <h2 className="text-3xl font-bold text-white mb-4">
              {generatedMeal.title}
            </h2>
            <p className="text-gray-300 mb-6">{generatedMeal.description}</p>

            {/* Macros */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
              {Object.entries(generatedMeal.macros).map(([key, value]) => (
                <div key={key} className="text-center p-3 rounded-lg glass-strong">
                  <div className="text-2xl font-bold text-organic-lime">{value as number}</div>
                  <div className="text-xs text-gray-400 uppercase">{key}</div>
                </div>
              ))}
            </div>

            {/* Ingredients */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Ingredients</h3>
              <ul className="space-y-2">
                {generatedMeal.ingredients.map((ing: any, i: number) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="w-2 h-2 rounded-full bg-life-cyan" />
                    {ing.amount} {ing.unit} {ing.name}
                  </li>
                ))}
              </ul>
            </div>

            {/* Instructions */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-4">Instructions</h3>
              <ol className="space-y-3">
                {generatedMeal.instructions.map((step: string, i: number) => (
                  <li key={i} className="flex gap-3 text-gray-300">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-life-cyan/20 text-life-cyan flex items-center justify-center text-sm font-bold">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button variant="primary" className="flex-1">
                Save to Journal
              </Button>
              <Button variant="secondary" className="flex-1">
                Generate Another
              </Button>
            </div>
          </GlassCard>
        </motion.div>
      )}
    </div>
  );
}
