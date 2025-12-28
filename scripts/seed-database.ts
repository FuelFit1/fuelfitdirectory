// ============================================================================
// DATABASE SEEDING SCRIPT
// Run with: npx tsx scripts/seed-database.ts
// ============================================================================

import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp, GeoPoint } from 'firebase/firestore';

// Initialize Firebase
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const db = getFirestore(app);

// ============================================================================
// SAMPLE ARIZONA BUSINESSES
// ============================================================================

const listings = [
  {
    name: 'Phoenix Peak Performance',
    slug: 'phoenix-peak-performance',
    category: 'gym',
    description: 'Premier fitness center in downtown Phoenix with state-of-the-art equipment, personal training, and group classes including HIIT, yoga, and spin.',
    location: new GeoPoint(33.4484, -112.0740), // Phoenix coordinates
    address: {
      street: '201 E Washington St',
      city: 'Phoenix',
      state: 'AZ',
      zip: '85004',
    },
    phone: '(602) 555-0100',
    website: 'https://phoenixpeakperformance.com',
    hours: {
      monday: '5:00 AM - 10:00 PM',
      tuesday: '5:00 AM - 10:00 PM',
      wednesday: '5:00 AM - 10:00 PM',
      thursday: '5:00 AM - 10:00 PM',
      friday: '5:00 AM - 9:00 PM',
      saturday: '7:00 AM - 8:00 PM',
      sunday: '7:00 AM - 8:00 PM',
    },
    images: [],
    fuelFitScore: 4.8,
    reviewCount: 127,
    isClaimed: true,
    isPremium: true,
    affiliatePerksUrl: 'https://example.com/phoenix-peak-perks',
  },
  {
    name: 'Zen Flow Yoga Scottsdale',
    slug: 'zen-flow-yoga-scottsdale',
    category: 'yoga',
    description: 'Authentic yoga studio offering hot yoga, vinyasa, restorative, and meditation classes. Experienced instructors and peaceful atmosphere.',
    location: new GeoPoint(33.4942, -111.9261),
    address: {
      street: '7014 E Camelback Rd',
      city: 'Scottsdale',
      state: 'AZ',
      zip: '85251',
    },
    phone: '(480) 555-0200',
    website: 'https://zenflowyoga.com',
    hours: {
      monday: '6:00 AM - 8:00 PM',
      tuesday: '6:00 AM - 8:00 PM',
      wednesday: '6:00 AM - 8:00 PM',
      thursday: '6:00 AM - 8:00 PM',
      friday: '6:00 AM - 7:00 PM',
      saturday: '8:00 AM - 6:00 PM',
      sunday: '8:00 AM - 6:00 PM',
    },
    images: [],
    fuelFitScore: 4.9,
    reviewCount: 89,
    isClaimed: false,
    isPremium: false,
    affiliatePerksUrl: 'https://example.com/zen-flow-perks',
  },
  {
    name: 'Desert Nutrition Hub',
    slug: 'desert-nutrition-hub',
    category: 'nutrition',
    description: 'Certified nutritionists and dietitians offering personalized meal plans, health coaching, and nutritional counseling for weight loss and wellness.',
    location: new GeoPoint(33.4255, -111.9400),
    address: {
      street: '1060 E University Dr',
      city: 'Tempe',
      state: 'AZ',
      zip: '85281',
    },
    phone: '(480) 555-0300',
    website: 'https://desertnutritionhub.com',
    hours: {
      monday: '9:00 AM - 6:00 PM',
      tuesday: '9:00 AM - 6:00 PM',
      wednesday: '9:00 AM - 6:00 PM',
      thursday: '9:00 AM - 6:00 PM',
      friday: '9:00 AM - 5:00 PM',
    },
    images: [],
    fuelFitScore: 4.7,
    reviewCount: 56,
    isClaimed: true,
    isPremium: true,
  },
  {
    name: 'True REST Float Spa',
    slug: 'true-rest-float-spa',
    category: 'massage',
    description: 'Float therapy and massage services for relaxation and recovery. Sensory deprivation tanks, therapeutic massage, and wellness treatments.',
    location: new GeoPoint(33.5076, -112.0740),
    address: {
      street: '2502 E Camelback Rd',
      city: 'Phoenix',
      state: 'AZ',
      zip: '85016',
    },
    phone: '(602) 555-0400',
    website: 'https://truerest.com',
    hours: {
      monday: '9:00 AM - 10:00 PM',
      tuesday: '9:00 AM - 10:00 PM',
      wednesday: '9:00 AM - 10:00 PM',
      thursday: '9:00 AM - 10:00 PM',
      friday: '9:00 AM - 11:00 PM',
      saturday: '9:00 AM - 11:00 PM',
      sunday: '10:00 AM - 8:00 PM',
    },
    images: [],
    fuelFitScore: 4.6,
    reviewCount: 73,
    isClaimed: false,
    isPremium: false,
  },
  {
    name: 'The Green Kitchen',
    slug: 'the-green-kitchen',
    category: 'healthy-restaurant',
    description: 'Farm-to-table healthy restaurant specializing in organic smoothie bowls, salads, wraps, and cold-pressed juices. Vegan and gluten-free options.',
    location: new GeoPoint(33.5024, -111.8960),
    address: {
      street: '8300 N Hayden Rd',
      city: 'Scottsdale',
      state: 'AZ',
      zip: '85258',
    },
    phone: '(480) 555-0500',
    website: 'https://thegreenkitchenaz.com',
    hours: {
      monday: '7:00 AM - 8:00 PM',
      tuesday: '7:00 AM - 8:00 PM',
      wednesday: '7:00 AM - 8:00 PM',
      thursday: '7:00 AM - 8:00 PM',
      friday: '7:00 AM - 9:00 PM',
      saturday: '8:00 AM - 9:00 PM',
      sunday: '8:00 AM - 8:00 PM',
    },
    images: [],
    fuelFitScore: 4.8,
    reviewCount: 142,
    isClaimed: true,
    isPremium: false,
  },
];

// ============================================================================
// AFFILIATE PRODUCTS
// ============================================================================

const affiliates = [
  {
    name: 'Athletic Greens AG1',
    description: 'All-in-one nutritional supplement with 75 vitamins, minerals, and whole food ingredients. Recommended in Chapter 1 for daily wellness.',
    link: 'https://athleticgreens.com/?ref=fuelfitdirectory',
    category: 'supplements',
    relatedBookChapter: 'Chapter 1',
    clickCount: 0,
    isActive: true,
    commission: 20,
  },
  {
    name: 'Nordic Naturals Omega-3',
    description: 'High-quality fish oil with EPA and DHA for heart health and inflammation support. Pharmaceutical grade and sustainably sourced.',
    link: 'https://www.nordicnaturals.com/?ref=fuelfitdirectory',
    category: 'supplements',
    relatedBookChapter: 'Chapter 1',
    clickCount: 0,
    isActive: true,
    commission: 15,
  },
  {
    name: 'Vitamix Professional Series 750',
    description: 'The exact blender used in all book recipes. Powerful motor, variable speed control, and self-cleaning feature.',
    link: 'https://www.vitamix.com/us/en_us/shop/professional-series-750?ref=fuelfitdirectory',
    category: 'kitchen-gear',
    relatedBookChapter: 'Chapter 2',
    clickCount: 0,
    isActive: true,
    commission: 10,
  },
  {
    name: 'Instant Pot Duo',
    description: '7-in-1 programmable pressure cooker for quick, healthy meals. Perfect for meal prep mentioned in Chapter 2.',
    link: 'https://www.instantpot.com/?ref=fuelfitdirectory',
    category: 'kitchen-gear',
    relatedBookChapter: 'Chapter 2',
    clickCount: 0,
    isActive: true,
    commission: 12,
  },
  {
    name: 'Resistance Bands Set',
    description: 'Complete 5-band set for home workouts. Includes door anchor and carrying bag. Featured in Chapter 3 workout routines.',
    link: 'https://www.amazon.com/resistance-bands?ref=fuelfitdirectory',
    category: 'fitness-equipment',
    relatedBookChapter: 'Chapter 3',
    clickCount: 0,
    isActive: true,
    commission: 8,
  },
  {
    name: 'TRX Home2 System',
    description: 'Suspension training system for full-body workouts at home. Chapter 3 recommended equipment.',
    link: 'https://www.trxtraining.com/?ref=fuelfitdirectory',
    category: 'fitness-equipment',
    relatedBookChapter: 'Chapter 3',
    clickCount: 0,
    isActive: true,
    commission: 15,
  },
  {
    name: 'Berkey Water Filter',
    description: 'Gravity-fed water purification system for clean drinking water. Essential detox tool from Chapter 4.',
    link: 'https://www.berkeyfilters.com/?ref=fuelfitdirectory',
    category: 'detox-tools',
    relatedBookChapter: 'Chapter 4',
    clickCount: 0,
    isActive: true,
    commission: 10,
  },
];

// ============================================================================
// CHARITY OF THE MONTH
// ============================================================================

const charity = {
  month: '2025-01',
  charityName: "Phoenix Children's Hospital Foundation",
  ein: '86-0207671',
  description: 'Supporting health and wellness programs for children across Arizona. Your donations help fund pediatric care, research, and family support services.',
  logoUrl: '',
  donationLink: 'https://phoenixchildrensfoundation.org/donate',
  totalDonations: 0,
  isActive: true,
  verifiedAt: Timestamp.now(),
};

// ============================================================================
// SEED FUNCTIONS
// ============================================================================

async function seedListings() {
  console.log('🏢 Seeding listings...');

  for (const listing of listings) {
    try {
      await addDoc(collection(db, 'listings'), {
        ...listing,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      console.log(`  ✓ Added: ${listing.name}`);
    } catch (error) {
      console.error(`  ✗ Failed: ${listing.name}`, error);
    }
  }
}

async function seedAffiliates() {
  console.log('\n🔗 Seeding affiliates...');

  for (const affiliate of affiliates) {
    try {
      await addDoc(collection(db, 'affiliates'), {
        ...affiliate,
        createdAt: Timestamp.now(),
      });
      console.log(`  ✓ Added: ${affiliate.name}`);
    } catch (error) {
      console.error(`  ✗ Failed: ${affiliate.name}`, error);
    }
  }
}

async function seedCharity() {
  console.log('\n❤️  Seeding charity...');

  try {
    await addDoc(collection(db, 'charity_cycles'), charity);
    console.log(`  ✓ Added: ${charity.charityName}`);
  } catch (error) {
    console.error(`  ✗ Failed: ${charity.charityName}`, error);
  }
}

// ============================================================================
// MAIN EXECUTION
// ============================================================================

async function main() {
  console.log('🌱 Starting database seed...\n');

  await seedListings();
  await seedAffiliates();
  await seedCharity();

  console.log('\n✅ Database seeding complete!');
  console.log('\nNext steps:');
  console.log('1. Check Firebase Console to verify data');
  console.log('2. Run "npm run dev" to see data on site');
  console.log('3. Test search and filtering functionality\n');
}

main().catch(console.error);
