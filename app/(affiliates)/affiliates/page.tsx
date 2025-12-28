import { Metadata } from 'next';
import { AffiliateHero } from '@/components/affiliates/AffiliateHero';
import { AffiliateCategories } from '@/components/affiliates/AffiliateCategories';
import { AFFILIATE_CATEGORIES } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Book Resources - FuelFitDirectory Affiliate Hub',
  description: 'Exclusive affiliate links and resources from the FuelFit book. Premium supplements, kitchen gear, and wellness tools.',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
};

/**
 * Affiliates Page - Book Companion Hub
 * Optimized for mobile (QR Code scanning)
 */
export default function AffiliatesPage() {
  // TODO: Fetch from Firestore
  const affiliatesByCategory = {
    supplements: [
      {
        id: '1',
        name: 'Athletic Greens AG1',
        description: 'All-in-one nutritional supplement recommended in Chapter 1',
        link: 'https://example.com/ag1?ref=fuelfit',
        category: 'supplements' as const,
        imageUrl: '',
        isActive: true,
      },
      {
        id: '2',
        name: 'Omega-3 Fish Oil',
        description: 'High-quality EPA/DHA for inflammation support',
        link: 'https://example.com/omega3?ref=fuelfit',
        category: 'supplements' as const,
        imageUrl: '',
        isActive: true,
      },
    ],
    'kitchen-gear': [
      {
        id: '3',
        name: 'Vitamix Professional Blender',
        description: 'The exact blender used in all book recipes',
        link: 'https://example.com/vitamix?ref=fuelfit',
        category: 'kitchen-gear' as const,
        imageUrl: '',
        isActive: true,
      },
    ],
    'fitness-equipment': [
      {
        id: '4',
        name: 'Resistance Bands Set',
        description: 'Complete home workout kit from Chapter 3',
        link: 'https://example.com/bands?ref=fuelfit',
        category: 'fitness-equipment' as const,
        imageUrl: '',
        isActive: true,
      },
    ],
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Hero Section */}
      <AffiliateHero />

      {/* Affiliate Categories */}
      <div className="px-4 max-w-2xl mx-auto">
        <AffiliateCategories affiliatesByCategory={affiliatesByCategory} />
      </div>

      {/* Disclaimer */}
      <div className="mt-12 px-4 max-w-2xl mx-auto">
        <div className="glass rounded-lg p-4 text-center text-sm text-gray-400">
          <p>
            💡 <strong>Transparency:</strong> These are affiliate links. We may earn a commission at no extra cost to you. All products are personally tested and recommended.
          </p>
        </div>
      </div>
    </div>
  );
}
