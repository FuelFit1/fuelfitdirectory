// ============================================================================
// GEMINI AI SERVICE - MEAL GENERATION
// ============================================================================

import { GoogleGenerativeAI } from '@google/generative-ai';
import type { MoodTag, Recipe, Ingredient } from '@/types';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

interface MealGenerationParams {
  mood: MoodTag;
  dietaryRestrictions?: string[];
  allergies?: string[];
  preferredCuisine?: string;
}

/**
 * Generate a personalized meal based on user's mood
 */
export async function generateMoodMeal(params: MealGenerationParams): Promise<Omit<Recipe, 'id' | 'createdAt' | 'createdBy'>> {
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

  const prompt = buildMealPrompt(params);

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse the JSON response
    const mealData = parseGeminiResponse(text);

    return {
      title: mealData.title,
      description: mealData.description,
      moodTags: [params.mood],
      ingredients: mealData.ingredients,
      instructions: mealData.instructions,
      prepTime: mealData.prepTime,
      cookTime: mealData.cookTime,
      servings: mealData.servings || 1,
      macroData: mealData.macroData,
      imageUrl: undefined,
      affiliateIngredientsLinks: [],
    };
  } catch (error) {
    console.error('Gemini API Error:', error);
    // Return fallback meal
    return getFallbackMeal(params.mood);
  }
}

/**
 * Build the prompt for Gemini
 */
function buildMealPrompt(params: MealGenerationParams): string {
  const moodDescriptions = {
    stressed: 'calming and rich in magnesium and B-vitamins',
    energized: 'high in complex carbs and protein for sustained energy',
    calm: 'soothing with chamomile, oats, or warm spices',
    focused: 'brain-boosting with omega-3s and antioxidants',
    happy: 'vibrant and colorful with mood-enhancing nutrients',
    tired: 'iron-rich and energizing',
    anxious: 'grounding with tryptophan and whole grains',
    motivated: 'protein-packed for peak performance',
  };

  const moodDescription = moodDescriptions[params.mood];

  let prompt = `You are a nutritionist and chef. Create a healthy recipe for someone feeling ${params.mood}.

The meal should be ${moodDescription}.

${params.dietaryRestrictions?.length ? `Dietary restrictions: ${params.dietaryRestrictions.join(', ')}` : ''}
${params.allergies?.length ? `Allergies: ${params.allergies.join(', ')}` : ''}
${params.preferredCuisine ? `Preferred cuisine: ${params.preferredCuisine}` : ''}

Return ONLY a JSON object with this exact structure (no markdown, no code blocks):
{
  "title": "Recipe name",
  "description": "One sentence description",
  "ingredients": [
    {"name": "ingredient", "amount": "1", "unit": "cup"}
  ],
  "instructions": ["step 1", "step 2"],
  "prepTime": 10,
  "cookTime": 15,
  "servings": 2,
  "macroData": {
    "calories": 350,
    "protein": 25,
    "carbs": 40,
    "fat": 12,
    "fiber": 8
  }
}`;

  return prompt;
}

/**
 * Parse Gemini's response (handles both JSON and markdown-wrapped JSON)
 */
function parseGeminiResponse(text: string): any {
  // Remove markdown code blocks if present
  let cleanText = text.trim();
  if (cleanText.startsWith('```json')) {
    cleanText = cleanText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
  } else if (cleanText.startsWith('```')) {
    cleanText = cleanText.replace(/```\n?/g, '');
  }

  try {
    return JSON.parse(cleanText);
  } catch (error) {
    console.error('Failed to parse Gemini response:', error);
    throw new Error('Invalid response format from AI');
  }
}

/**
 * Fallback meals for each mood (in case API fails)
 */
function getFallbackMeal(mood: MoodTag): Omit<Recipe, 'id' | 'createdAt' | 'createdBy'> {
  const fallbacks: Record<MoodTag, any> = {
    stressed: {
      title: 'Calming Chamomile Overnight Oats',
      description: 'Magnesium-rich oats with calming chamomile and blueberries',
      ingredients: [
        { name: 'Rolled oats', amount: '1', unit: 'cup' },
        { name: 'Chamomile tea', amount: '1', unit: 'cup' },
        { name: 'Blueberries', amount: '1/2', unit: 'cup' },
        { name: 'Almonds', amount: '2', unit: 'tbsp' },
        { name: 'Honey', amount: '1', unit: 'tsp' },
      ],
      instructions: [
        'Brew chamomile tea and let cool',
        'Mix oats with cooled tea',
        'Refrigerate overnight',
        'Top with blueberries and almonds',
        'Drizzle with honey',
      ],
      prepTime: 5,
      cookTime: 0,
      servings: 1,
      macroData: { calories: 280, protein: 8, carbs: 48, fat: 7, fiber: 8 },
    },
    energized: {
      title: 'Power-Up Quinoa Bowl',
      description: 'Protein-packed quinoa with grilled chicken and avocado',
      ingredients: [
        { name: 'Quinoa', amount: '1', unit: 'cup' },
        { name: 'Chicken breast', amount: '6', unit: 'oz' },
        { name: 'Avocado', amount: '1/2', unit: 'whole' },
        { name: 'Spinach', amount: '2', unit: 'cups' },
        { name: 'Lemon', amount: '1', unit: 'whole' },
      ],
      instructions: [
        'Cook quinoa according to package',
        'Grill chicken with olive oil',
        'Combine spinach and quinoa',
        'Top with sliced chicken and avocado',
        'Squeeze lemon juice over bowl',
      ],
      prepTime: 10,
      cookTime: 20,
      servings: 1,
      macroData: { calories: 520, protein: 42, carbs: 45, fat: 18, fiber: 12 },
    },
    focused: {
      title: 'Brain-Boosting Salmon Bowl',
      description: 'Omega-3 rich salmon with sweet potato and kale',
      ingredients: [
        { name: 'Wild salmon', amount: '6', unit: 'oz' },
        { name: 'Sweet potato', amount: '1', unit: 'medium' },
        { name: 'Kale', amount: '2', unit: 'cups' },
        { name: 'Walnuts', amount: '2', unit: 'tbsp' },
        { name: 'Olive oil', amount: '1', unit: 'tbsp' },
      ],
      instructions: [
        'Roast sweet potato at 400°F for 25 minutes',
        'Grill salmon with herbs',
        'Sauté kale with garlic',
        'Assemble bowl with all ingredients',
        'Top with walnuts',
      ],
      prepTime: 10,
      cookTime: 25,
      servings: 1,
      macroData: { calories: 540, protein: 38, carbs: 42, fat: 22, fiber: 9 },
    },
    calm: {
      title: 'Soothing Miso Soup',
      description: 'Warm and grounding miso with tofu and seaweed',
      ingredients: [
        { name: 'Miso paste', amount: '2', unit: 'tbsp' },
        { name: 'Tofu', amount: '4', unit: 'oz' },
        { name: 'Seaweed', amount: '1', unit: 'sheet' },
        { name: 'Green onions', amount: '2', unit: 'stalks' },
        { name: 'Water', amount: '3', unit: 'cups' },
      ],
      instructions: [
        'Bring water to a simmer',
        'Add tofu and seaweed',
        'Dissolve miso paste in bowl',
        'Add hot broth to miso',
        'Garnish with green onions',
      ],
      prepTime: 5,
      cookTime: 10,
      servings: 2,
      macroData: { calories: 120, protein: 10, carbs: 12, fat: 4, fiber: 3 },
    },
    happy: {
      title: 'Rainbow Buddha Bowl',
      description: 'Colorful vegetables with tahini dressing',
      ingredients: [
        { name: 'Chickpeas', amount: '1', unit: 'cup' },
        { name: 'Red cabbage', amount: '1', unit: 'cup' },
        { name: 'Carrots', amount: '2', unit: 'medium' },
        { name: 'Cucumber', amount: '1', unit: 'whole' },
        { name: 'Tahini', amount: '3', unit: 'tbsp' },
      ],
      instructions: [
        'Roast chickpeas until crispy',
        'Shred cabbage and carrots',
        'Slice cucumber',
        'Make tahini dressing with lemon',
        'Arrange all in a bowl',
      ],
      prepTime: 15,
      cookTime: 25,
      servings: 2,
      macroData: { calories: 380, protein: 14, carbs: 52, fat: 14, fiber: 14 },
    },
    tired: {
      title: 'Iron-Rich Spinach Power Smoothie',
      description: 'Energizing smoothie with spinach, banana, and spirulina',
      ingredients: [
        { name: 'Spinach', amount: '2', unit: 'cups' },
        { name: 'Banana', amount: '1', unit: 'large' },
        { name: 'Spirulina', amount: '1', unit: 'tsp' },
        { name: 'Almond milk', amount: '1', unit: 'cup' },
        { name: 'Dates', amount: '2', unit: 'whole' },
      ],
      instructions: [
        'Add all ingredients to blender',
        'Blend until smooth',
        'Add ice if desired',
        'Pour and enjoy immediately',
      ],
      prepTime: 5,
      cookTime: 0,
      servings: 1,
      macroData: { calories: 220, protein: 6, carbs: 48, fat: 3, fiber: 7 },
    },
    anxious: {
      title: 'Grounding Turkey & Sweet Potato',
      description: 'Tryptophan-rich meal for relaxation',
      ingredients: [
        { name: 'Ground turkey', amount: '6', unit: 'oz' },
        { name: 'Sweet potato', amount: '1', unit: 'large' },
        { name: 'Brussels sprouts', amount: '1', unit: 'cup' },
        { name: 'Sage', amount: '1', unit: 'tsp' },
        { name: 'Olive oil', amount: '1', unit: 'tbsp' },
      ],
      instructions: [
        'Bake sweet potato at 400°F',
        'Sauté turkey with sage',
        'Roast Brussels sprouts',
        'Assemble on plate',
        'Season with herbs',
      ],
      prepTime: 10,
      cookTime: 30,
      servings: 1,
      macroData: { calories: 460, protein: 36, carbs: 48, fat: 12, fiber: 10 },
    },
    motivated: {
      title: 'Champion Steak Bowl',
      description: 'High-protein bowl for peak performance',
      ingredients: [
        { name: 'Grass-fed steak', amount: '6', unit: 'oz' },
        { name: 'Brown rice', amount: '1', unit: 'cup' },
        { name: 'Broccoli', amount: '2', unit: 'cups' },
        { name: 'Red pepper', amount: '1', unit: 'whole' },
        { name: 'Chimichurri', amount: '2', unit: 'tbsp' },
      ],
      instructions: [
        'Cook brown rice',
        'Grill steak to desired doneness',
        'Steam broccoli and peppers',
        'Slice steak',
        'Top with chimichurri sauce',
      ],
      prepTime: 10,
      cookTime: 25,
      servings: 1,
      macroData: { calories: 580, protein: 48, carbs: 52, fat: 18, fiber: 8 },
    },
  };

  const fallback = fallbacks[mood];
  return {
    ...fallback,
    moodTags: [mood],
    imageUrl: undefined,
    affiliateIngredientsLinks: [],
  };
}

/**
 * Test the Gemini API connection
 */
export async function testGeminiConnection(): Promise<boolean> {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent('Say "connected" if you can read this.');
    const response = await result.response;
    return response.text().toLowerCase().includes('connected');
  } catch (error) {
    console.error('Gemini connection test failed:', error);
    return false;
  }
}
