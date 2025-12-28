'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { Check, Zap } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthProvider';
import { SignInModal } from '@/components/auth/SignInModal';

export function PricingCards() {
  const { user, userData } = useAuth();
  const [showSignIn, setShowSignIn] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    if (!user) {
      setShowSignIn(true);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.uid,
          email: user.email,
        }),
      });

      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      console.error('Checkout error:', error);
      alert('Failed to start checkout. Please try again.');
      setLoading(false);
    }
  };

  const isPremium = userData?.premiumStatus === 'premium';

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for trying out MoodMeal AI',
      features: [
        '3 AI-generated meals per day',
        'Basic mood tracking',
        'Community recipes',
        'Nutrition information',
      ],
      cta: 'Current Plan',
      variant: 'secondary' as const,
      isPremium: false,
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: 'per month',
      description: 'For serious wellness enthusiasts',
      features: [
        'Unlimited AI-generated meals',
        'Advanced nutrition tracking',
        'Personal meal journal',
        'Export meal plans (PDF)',
        'Ad-free experience',
        'Priority support',
        'Advanced insights',
      ],
      cta: isPremium ? 'Current Plan' : 'Upgrade to Premium',
      variant: 'primary' as const,
      isPremium: true,
      popular: true,
    },
  ];

  return (
    <>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard
              className={`p-8 relative ${
                plan.popular ? 'border-2 border-life-cyan shadow-neon-cyan' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="px-4 py-1 rounded-full bg-gradient-health text-deep-space text-sm font-bold flex items-center gap-1">
                    <Zap size={14} />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-gray-400 mb-2">/ {plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-300">
                    <Check
                      size={20}
                      className={`flex-shrink-0 mt-0.5 ${
                        plan.isPremium ? 'text-organic-lime' : 'text-gray-500'
                      }`}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={plan.isPremium && !isPremium ? handleUpgrade : undefined}
                disabled={(!plan.isPremium && !isPremium) || (plan.isPremium && isPremium) || loading}
                variant={plan.variant}
                size="lg"
                className="w-full"
                isLoading={loading && plan.isPremium}
              >
                {plan.cta}
              </Button>

              {plan.isPremium && (
                <p className="text-xs text-gray-500 text-center mt-4">
                  Cancel anytime. No questions asked.
                </p>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
    </>
  );
}
