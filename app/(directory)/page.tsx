import { PhoenixHero } from '@/components/directory/PhoenixHero';
import { FeaturedCategories } from '@/components/directory/FeaturedCategories';
import { ListingCard } from '@/components/directory/ListingCard';
import { CharitySection } from '@/components/directory/CharitySection';
import { AdContainer } from '@/components/shared/AdContainer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FuelFitDirectory - Find Arizona\'s Best Wellness Businesses',
  description: 'Discover gyms, yoga studios, massage therapy, nutrition coaching, and healthy restaurants across Arizona. Your complete wellness directory.',
};

/**
 * Homepage - Directory Zone
 */
export default function HomePage() {
  // TODO: Fetch featured listings from Firestore
  const featuredListings = [
    {
      id: '1',
      name: 'Phoenix Peak Performance',
      slug: 'phoenix-peak-performance',
      category: 'gym' as const,
      description: 'State-of-the-art fitness facility with personal training, group classes, and nutrition coaching.',
      fuelFitScore: 4.8,
      reviewCount: 127,
      address: { city: 'Phoenix', state: 'AZ', street: '123 Main St', zip: '85001' },
      isPremium: true,
      images: [],
    },
    {
      id: '2',
      name: 'Zen Flow Yoga Studio',
      slug: 'zen-flow-yoga',
      category: 'yoga' as const,
      description: 'Authentic yoga experience with certified instructors. Hot yoga, vinyasa, and meditation classes.',
      fuelFitScore: 4.9,
      reviewCount: 89,
      address: { city: 'Scottsdale', state: 'AZ', street: '456 Oak Ave', zip: '85251' },
      isPremium: false,
      affiliatePerksUrl: 'https://example.com/zen-flow-perks',
      images: [],
    },
    {
      id: '3',
      name: 'Desert Nutrition Hub',
      slug: 'desert-nutrition-hub',
      category: 'nutrition' as const,
      description: 'Certified nutritionists offering personalized meal plans and health coaching.',
      fuelFitScore: 4.7,
      reviewCount: 56,
      address: { city: 'Tempe', state: 'AZ', street: '789 University Dr', zip: '85281' },
      isPremium: true,
      images: [],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <PhoenixHero />

      {/* Featured Categories */}
      <FeaturedCategories />

      {/* Ad Container - Header */}
      <div className="max-w-7xl mx-auto px-4 my-8">
        <AdContainer slot="1234567890" format="horizontal" />
      </div>

      {/* Featured Listings */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-8">
            Featured <span className="text-life-cyan">Wellness Partners</span>
          </h2>
          <div className="grid gap-6">
            {featuredListings.map((listing, index) => (
              <ListingCard key={listing.id} listing={listing} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Charity Section */}
      <CharitySection />

      {/* MoodMeal AI Teaser */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-strong rounded-2xl p-12 border-2 border-life-cyan/30">
            <div className="text-6xl mb-6">🍽️✨</div>
            <h2 className="text-4xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-health">
                Meet MoodMeal AI
              </span>
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Your emotional nutrition assistant. Input your mood, get personalized recipes that fuel your body and mind.
            </p>
            <a
              href="/app/dashboard"
              className="inline-block px-8 py-4 bg-gradient-health text-deep-space font-bold rounded-xl hover:scale-105 transition-transform"
            >
              Try It Free →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
