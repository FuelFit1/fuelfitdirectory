// ============================================================================
// FIRESTORE DATABASE SCHEMA - TypeScript Interfaces
// ============================================================================

import { Timestamp, GeoPoint } from 'firebase/firestore';

// User Management
export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'user' | 'business' | 'admin';
  premiumStatus: 'free' | 'premium';
  stripeCustomerId?: string;
  subscriptionId?: string;
  subscriptionStatus?: 'active' | 'canceled' | 'past_due';
  savedListings: string[]; // Array of listing IDs
  createdAt: Timestamp;
  lastLogin: Timestamp;
}

// Directory Listings
export type ListingCategory =
  | 'gym'
  | 'yoga'
  | 'massage'
  | 'nutrition'
  | 'personal-training'
  | 'wellness-center'
  | 'healthy-restaurant';

export interface Listing {
  id: string;
  name: string;
  category: ListingCategory;
  description: string;
  location: GeoPoint; // Firestore GeoPoint for Arizona locations
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  phone?: string;
  email?: string;
  website?: string;
  hours?: {
    [key: string]: string; // e.g., "monday": "9:00 AM - 5:00 PM"
  };
  images: string[]; // Firebase Storage URLs
  affiliatePerksUrl?: string; // Link to affiliate offers
  fuelFitScore: number; // 1-5 rating
  reviewCount: number;
  isClaimed: boolean;
  claimedBy?: string; // User UID of business owner
  isPremium: boolean; // Premium listings show first
  createdAt: Timestamp;
  updatedAt: Timestamp;
  slug: string; // URL-friendly version of name
}

// MoodMeal AI Recipes
export type MoodTag =
  | 'stressed'
  | 'energized'
  | 'calm'
  | 'focused'
  | 'happy'
  | 'tired'
  | 'anxious'
  | 'motivated';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  moodTags: MoodTag[];
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number; // minutes
  cookTime: number;
  servings: number;
  macroData: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
  imageUrl?: string;
  affiliateIngredientsLinks?: AffiliateIngredient[];
  createdAt: Timestamp;
  createdBy?: string; // User UID or 'ai'
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

export interface AffiliateIngredient {
  ingredientName: string;
  affiliateUrl: string;
  merchantName: string;
}

// Affiliate System
export type AffiliateCategory =
  | 'supplements'
  | 'kitchen-gear'
  | 'fitness-equipment'
  | 'detox-tools'
  | 'books'
  | 'wellness-apps';

export interface Affiliate {
  id: string;
  name: string;
  description: string;
  link: string; // Full affiliate URL with tracking params
  category: AffiliateCategory;
  relatedBookChapter?: string; // e.g., "Chapter 1"
  imageUrl?: string;
  clickCount: number;
  isActive: boolean;
  commission?: number; // Percentage
  createdAt: Timestamp;
}

// Charity Giveback Program
export interface CharityCycle {
  id: string;
  month: string; // "2024-01" format
  charityName: string;
  ein: string; // Verified 501c3 EIN
  description: string;
  logoUrl: string;
  donationLink: string;
  totalDonations: number;
  isActive: boolean;
  verifiedAt: Timestamp;
}

// AI Journal (Premium Feature)
export interface JournalEntry {
  id: string;
  userId: string;
  mood: MoodTag;
  energyLevel: number; // 1-10
  notes: string;
  mealsEaten: string[];
  createdAt: Timestamp;
}

// Analytics & Tracking
export interface AnalyticsEvent {
  id: string;
  eventType: 'listing_view' | 'recipe_generated' | 'affiliate_click' | 'donation_made';
  userId?: string;
  metadata: Record<string, any>;
  timestamp: Timestamp;
}

// Ad Placement Tracking (for optimization)
export interface AdPerformance {
  id: string;
  placementId: string;
  impressions: number;
  clicks: number;
  revenue: number;
  date: string; // "2024-01-15" format
}
