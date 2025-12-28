import { Metadata } from 'next';
import { PricingCards } from '@/components/app/PricingCards';
import { PricingFAQ } from '@/components/app/PricingFAQ';

export const metadata: Metadata = {
  title: 'Pricing - MoodMeal AI Premium',
  description: 'Upgrade to Premium for unlimited AI-generated meals, advanced nutrition tracking, and an ad-free experience.',
};

export default function PricingPage() {
  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-white">Choose Your</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-health">
              Wellness Plan
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Start free and upgrade anytime. No contracts, cancel whenever you want.
          </p>
        </div>

        {/* Pricing Cards */}
        <PricingCards />

        {/* Features Comparison */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Feature Comparison
          </h2>
          <div className="glass rounded-2xl p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-4 px-4 text-gray-400 font-medium">Feature</th>
                  <th className="text-center py-4 px-4 text-gray-400 font-medium">Free</th>
                  <th className="text-center py-4 px-4 text-life-cyan font-medium">Premium</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {[
                  { feature: 'AI-Generated Meals', free: '3 per day', premium: 'Unlimited' },
                  { feature: 'Mood Tracking', free: '✓', premium: '✓' },
                  { feature: 'Basic Recipes', free: '✓', premium: '✓' },
                  { feature: 'Macro Tracking', free: '✗', premium: '✓' },
                  { feature: 'Personal Meal Journal', free: '✗', premium: '✓' },
                  { feature: 'Export Meal Plans (PDF)', free: '✗', premium: '✓' },
                  { feature: 'Ad-Free Experience', free: '✗', premium: '✓' },
                  { feature: 'Priority Support', free: '✗', premium: '✓' },
                  { feature: 'Advanced Nutrition Insights', free: '✗', premium: '✓' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 text-white">{row.feature}</td>
                    <td className="py-4 px-4 text-center text-gray-400">{row.free}</td>
                    <td className="py-4 px-4 text-center text-life-cyan font-semibold">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <PricingFAQ />
        </div>

        {/* Trust Badges */}
        <div className="mt-16 text-center">
          <div className="flex items-center justify-center gap-8 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <span className="text-organic-lime">✓</span>
              Cancel Anytime
            </div>
            <div className="flex items-center gap-2">
              <span className="text-organic-lime">✓</span>
              Secure Payments
            </div>
            <div className="flex items-center gap-2">
              <span className="text-organic-lime">✓</span>
              Money-Back Guarantee
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
