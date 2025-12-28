import { Metadata } from 'next';
import { ClaimListingForm } from '@/components/directory/ClaimListingForm';
import { ClaimBenefits } from '@/components/directory/ClaimBenefits';

export const metadata: Metadata = {
  title: 'Claim Your Listing - FuelFitDirectory',
  description: 'Claim your business listing on FuelFitDirectory to manage your profile, respond to reviews, and reach more customers.',
};

export default function ClaimListingPage() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-white">Claim Your</span>{' '}
            <span className="text-transparent bg-clip-text bg-gradient-phoenix">
              Business Listing
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Take control of your presence on Arizona's leading wellness directory.
            Free to claim, instant benefits.
          </p>
        </div>

        {/* Benefits Section */}
        <ClaimBenefits />

        {/* Claim Form */}
        <div className="mt-16">
          <ClaimListingForm />
        </div>

        {/* FAQ */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Common Questions
          </h2>

          <div className="glass rounded-2xl p-8 space-y-6">
            {[
              {
                q: 'How long does verification take?',
                a: 'Most claims are verified within 24-48 hours. We\'ll send you an email with next steps.',
              },
              {
                q: 'What proof do I need?',
                a: 'Business license, website ownership, or official business email address.',
              },
              {
                q: 'Is claiming free?',
                a: 'Yes! Claiming and managing your basic listing is completely free.',
              },
              {
                q: 'Can I upgrade later?',
                a: 'Absolutely! Upgrade to Premium anytime for enhanced visibility and features.',
              },
            ].map((faq, i) => (
              <div key={i} className="border-b border-white/10 last:border-0 pb-6 last:pb-0">
                <h3 className="text-lg font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-300">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
