'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard } from '@/components/shared/GlassCard';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Can I cancel my subscription anytime?',
    answer: 'Yes! You can cancel your Premium subscription at any time from your account settings. You\'ll continue to have access until the end of your billing period.',
  },
  {
    question: 'What happens when I reach the free tier limit?',
    answer: 'After generating 3 meals in a day on the free tier, you\'ll see a prompt to upgrade to Premium. The limit resets at midnight (your local time). You can still browse recipes and use the directory.',
  },
  {
    question: 'Do you offer refunds?',
    answer: 'We offer a 7-day money-back guarantee. If you\'re not satisfied with Premium within the first 7 days, contact support for a full refund.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, Mastercard, American Express, Discover) through our secure payment processor, Stripe.',
  },
  {
    question: 'Can I upgrade or downgrade my plan?',
    answer: 'You can upgrade from Free to Premium at any time. If you cancel Premium, you\'ll automatically return to the Free tier at the end of your billing period.',
  },
  {
    question: 'Is my data safe and private?',
    answer: 'Absolutely. We use bank-level encryption for all data. Your meal history and personal information are stored securely and never shared with third parties.',
  },
];

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <h2 className="text-3xl font-bold text-white text-center mb-10">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto space-y-4">
        {faqs.map((faq, index) => (
          <GlassCard key={index} className="overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full p-6 flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <h3 className="text-lg font-semibold text-white text-left pr-4">
                {faq.question}
              </h3>
              <ChevronDown
                size={24}
                className={`text-life-cyan flex-shrink-0 transition-transform ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/10"
                >
                  <div className="p-6 pt-4">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        ))}
      </div>

      <div className="mt-12 text-center">
        <p className="text-gray-400 mb-4">Still have questions?</p>
        <a
          href="/contact"
          className="text-life-cyan hover:underline font-medium"
        >
          Contact our support team →
        </a>
      </div>
    </div>
  );
}
