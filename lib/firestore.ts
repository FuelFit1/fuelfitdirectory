// ============================================================================
// FIRESTORE DATABASE OPERATIONS
// ============================================================================

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  GeoPoint,
} from 'firebase/firestore';
import { db } from './firebase';
import type { User, Listing, Recipe, Affiliate, CharityCycle } from '@/types';

// ============================================================================
// USER OPERATIONS
// ============================================================================

export async function createUser(uid: string, email: string, displayName?: string): Promise<void> {
  await addDoc(collection(db, 'users'), {
    uid,
    email,
    displayName: displayName || '',
    role: 'user',
    premiumStatus: 'free',
    savedListings: [],
    createdAt: Timestamp.now(),
    lastLogin: Timestamp.now(),
  });
}

export async function getUser(uid: string): Promise<User | null> {
  const q = query(collection(db, 'users'), where('uid', '==', uid), limit(1));
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  return snapshot.docs[0].data() as User;
}

export async function updateUserPremiumStatus(
  uid: string,
  status: 'free' | 'premium',
  subscriptionId?: string
): Promise<void> {
  const q = query(collection(db, 'users'), where('uid', '==', uid), limit(1));
  const snapshot = await getDocs(q);

  if (!snapshot.empty) {
    const userDoc = snapshot.docs[0];
    await updateDoc(userDoc.ref, {
      premiumStatus: status,
      subscriptionId: subscriptionId || null,
      subscriptionStatus: status === 'premium' ? 'active' : null,
    });
  }
}

// ============================================================================
// LISTING OPERATIONS
// ============================================================================

export async function getListings(options?: {
  category?: string;
  city?: string;
  limitCount?: number;
}): Promise<Listing[]> {
  let q = query(collection(db, 'listings'));

  if (options?.category) {
    q = query(q, where('category', '==', options.category));
  }

  if (options?.city) {
    q = query(q, where('address.city', '==', options.city));
  }

  // Premium listings first
  q = query(q, orderBy('isPremium', 'desc'), orderBy('fuelFitScore', 'desc'));

  if (options?.limitCount) {
    q = query(q, limit(options.limitCount));
  }

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Listing));
}

export async function getListingBySlug(slug: string): Promise<Listing | null> {
  const q = query(collection(db, 'listings'), where('slug', '==', slug), limit(1));
  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as Listing;
}

export async function createListing(listing: Omit<Listing, 'id'>): Promise<string> {
  const docRef = await addDoc(collection(db, 'listings'), {
    ...listing,
    createdAt: Timestamp.now(),
    updatedAt: Timestamp.now(),
  });
  return docRef.id;
}

// ============================================================================
// RECIPE OPERATIONS
// ============================================================================

export async function saveRecipe(recipe: Omit<Recipe, 'id'>): Promise<string> {
  const docRef = await addDoc(collection(db, 'recipes'), {
    ...recipe,
    createdAt: Timestamp.now(),
  });
  return docRef.id;
}

export async function getUserRecipes(userId: string, limitCount: number = 10): Promise<Recipe[]> {
  const q = query(
    collection(db, 'recipes'),
    where('createdBy', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(limitCount)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Recipe));
}

// ============================================================================
// AFFILIATE OPERATIONS
// ============================================================================

export async function getAffiliates(category?: string): Promise<Affiliate[]> {
  let q = query(collection(db, 'affiliates'), where('isActive', '==', true));

  if (category) {
    q = query(q, where('category', '==', category));
  }

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Affiliate));
}

export async function trackAffiliateClick(affiliateId: string): Promise<void> {
  const docRef = doc(db, 'affiliates', affiliateId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const currentCount = docSnap.data().clickCount || 0;
    await updateDoc(docRef, {
      clickCount: currentCount + 1,
    });
  }

  // Also log to analytics
  await addDoc(collection(db, 'analytics_events'), {
    eventType: 'affiliate_click',
    metadata: { affiliateId },
    timestamp: Timestamp.now(),
  });
}

// ============================================================================
// CHARITY OPERATIONS
// ============================================================================

export async function getCurrentCharity(): Promise<CharityCycle | null> {
  const q = query(
    collection(db, 'charity_cycles'),
    where('isActive', '==', true),
    limit(1)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as CharityCycle;
}

// ============================================================================
// USAGE TRACKING (for Free Tier Limits)
// ============================================================================

export async function getUserMealsToday(userId: string): Promise<number> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTimestamp = Timestamp.fromDate(today);

  const q = query(
    collection(db, 'recipes'),
    where('createdBy', '==', userId),
    where('createdAt', '>=', todayTimestamp)
  );

  const snapshot = await getDocs(q);
  return snapshot.size;
}

export async function canGenerateMeal(userId: string, isPremium: boolean): Promise<boolean> {
  if (isPremium) return true;

  const mealsToday = await getUserMealsToday(userId);
  return mealsToday < 3; // Free tier limit
}
