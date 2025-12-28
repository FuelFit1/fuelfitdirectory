// ============================================================================
// API ROUTE: Generate Meal with Gemini AI
// ============================================================================

import { NextRequest, NextResponse } from 'next/server';
import { generateMoodMeal } from '@/lib/gemini';
import { saveRecipe, canGenerateMeal, getUser } from '@/lib/firestore';
import type { MoodTag } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, mood, dietaryRestrictions, allergies, preferredCuisine } = body;

    // Validate inputs
    if (!userId || !mood) {
      return NextResponse.json(
        { error: 'Missing required fields: userId, mood' },
        { status: 400 }
      );
    }

    // Check user's premium status and daily limit
    const user = await getUser(userId);
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const isPremium = user.premiumStatus === 'premium';
    const canGenerate = await canGenerateMeal(userId, isPremium);

    if (!canGenerate) {
      return NextResponse.json(
        {
          error: 'Daily limit reached',
          message: 'You have reached your free tier limit of 3 meals per day. Upgrade to Premium for unlimited meals!',
          upgradeUrl: '/app/pricing',
        },
        { status: 403 }
      );
    }

    // Generate meal with Gemini AI
    const recipe = await generateMoodMeal({
      mood: mood as MoodTag,
      dietaryRestrictions,
      allergies,
      preferredCuisine,
    });

    // Save to Firestore
    const recipeId = await saveRecipe({
      ...recipe,
      createdBy: userId,
    });

    return NextResponse.json({
      success: true,
      recipe: {
        id: recipeId,
        ...recipe,
      },
    });
  } catch (error: any) {
    console.error('Meal generation error:', error);

    return NextResponse.json(
      {
        error: 'Failed to generate meal',
        message: error.message || 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}

// Health check endpoint
export async function GET() {
  return NextResponse.json({
    status: 'ok',
    endpoint: 'generate-meal',
    timestamp: new Date().toISOString(),
  });
}
