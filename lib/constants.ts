// ============================================================================
// APPLICATION CONSTANTS
// ============================================================================

export const APP_NAME = 'FuelFitDirectory';
export const APP_DESCRIPTION = 'Arizona\'s Living Wellness Ecosystem';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://fuelfitdirectory.com';

// Directory Categories
export const LISTING_CATEGORIES = [
  { value: 'gym', label: 'Gyms & Fitness Centers', icon: '💪' },
  { value: 'yoga', label: 'Yoga Studios', icon: '🧘' },
  { value: 'massage', label: 'Massage Therapy', icon: '💆' },
  { value: 'nutrition', label: 'Nutrition Coaching', icon: '🥗' },
  { value: 'personal-training', label: 'Personal Training', icon: '🏋️' },
  { value: 'wellness-center', label: 'Wellness Centers', icon: '🌿' },
  { value: 'healthy-restaurant', label: 'Healthy Restaurants', icon: '🥑' },
] as const;

// Mood Tags for AI
export const MOOD_TAGS = [
  { value: 'stressed', label: 'Stressed', emoji: '😤', color: 'phoenix-orange' },
  { value: 'energized', label: 'Energized', emoji: '⚡', color: 'life-cyan' },
  { value: 'calm', label: 'Calm', emoji: '😌', color: 'organic-lime' },
  { value: 'focused', label: 'Focused', emoji: '🎯', color: 'premium-gold' },
  { value: 'happy', label: 'Happy', emoji: '😊', color: 'organic-lime' },
  { value: 'tired', label: 'Tired', emoji: '😴', color: 'deep-space' },
  { value: 'anxious', label: 'Anxious', emoji: '😰', color: 'phoenix-orange' },
  { value: 'motivated', label: 'Motivated', emoji: '🔥', color: 'life-cyan' },
] as const;

// Affiliate Categories
export const AFFILIATE_CATEGORIES = [
  { value: 'supplements', label: 'Chapter 1: Supplements', icon: '💊' },
  { value: 'kitchen-gear', label: 'Chapter 2: Kitchen Gear', icon: '🍳' },
  { value: 'fitness-equipment', label: 'Chapter 3: Fitness Equipment', icon: '🏋️' },
  { value: 'detox-tools', label: 'Chapter 4: Detox Tools', icon: '🧪' },
  { value: 'books', label: 'Chapter 5: Recommended Reading', icon: '📚' },
  { value: 'wellness-apps', label: 'Chapter 6: Wellness Apps', icon: '📱' },
] as const;

// Subscription Tiers
export const SUBSCRIPTION_TIERS = {
  FREE: {
    name: 'Free',
    price: 0,
    mealsPerDay: 3,
    features: [
      '3 AI-generated meals per day',
      'Basic mood tracking',
      'Ad-supported experience',
      'Community recipes',
    ],
  },
  PREMIUM: {
    name: 'Premium',
    price: 9.99,
    priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_ID,
    mealsPerDay: Infinity,
    features: [
      'Unlimited AI-generated meals',
      'Advanced nutrition tracking',
      'Ad-free experience',
      'Personal meal journal',
      'Priority support',
      'Export meal plans (PDF)',
    ],
  },
} as const;

// Arizona Cities (for location filtering)
export const ARIZONA_CITIES = [
  'Phoenix',
  'Tucson',
  'Mesa',
  'Chandler',
  'Scottsdale',
  'Glendale',
  'Gilbert',
  'Tempe',
  'Peoria',
  'Surprise',
  'Yuma',
  'Avondale',
  'Flagstaff',
  'Goodyear',
  'Buckeye',
  'Casa Grande',
  'Sierra Vista',
  'Maricopa',
  'Lake Havasu City',
  'Prescott',
] as const;

// SEO Meta
export const DEFAULT_SEO = {
  title: 'FuelFitDirectory - Arizona\'s Living Wellness Ecosystem',
  description: 'Discover Arizona\'s best gyms, yoga studios, healthy restaurants, and wellness centers. Plus AI-powered meal planning with MoodMeal.',
  keywords: 'Arizona fitness, wellness directory, healthy eating, AI meal planner, gyms Arizona, yoga studios',
  ogImage: '/og-image.png',
} as const;
