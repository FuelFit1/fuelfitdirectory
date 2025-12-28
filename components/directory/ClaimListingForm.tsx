'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { Building, User, Mail, Phone, FileText } from 'lucide-react';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export function ClaimListingForm() {
  const [formData, setFormData] = useState({
    businessName: '',
    yourName: '',
    email: '',
    phone: '',
    message: '',
    proofType: 'business_license',
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Submit claim request to Firestore
      await addDoc(collection(db, 'claim_requests'), {
        ...formData,
        status: 'pending',
        createdAt: Timestamp.now(),
      });

      setSuccess(true);
      setFormData({
        businessName: '',
        yourName: '',
        email: '',
        phone: '',
        message: '',
        proofType: 'business_license',
      });
    } catch (error) {
      console.error('Failed to submit claim:', error);
      alert('Failed to submit claim. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <GlassCard glowColor="lime" className="p-12 text-center">
        <div className="text-6xl mb-6">✅</div>
        <h2 className="text-3xl font-bold text-white mb-4">
          Claim Request Submitted!
        </h2>
        <p className="text-gray-300 mb-6 max-w-md mx-auto">
          We'll review your request within 24-48 hours and send verification instructions to your email.
        </p>
        <Button onClick={() => setSuccess(false)} variant="primary">
          Submit Another Claim
        </Button>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        Claim Request Form
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Business Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Business Name <span className="text-phoenix-orange">*</span>
          </label>
          <div className="relative">
            <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              name="businessName"
              value={formData.businessName}
              onChange={handleChange}
              required
              placeholder="Your Business Name"
              className="w-full pl-10 pr-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Must match the name on your listing
          </p>
        </div>

        {/* Your Name */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Your Full Name <span className="text-phoenix-orange">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              name="yourName"
              value={formData.yourName}
              onChange={handleChange}
              required
              placeholder="John Doe"
              className="w-full pl-10 pr-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Business Email <span className="text-phoenix-orange">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="owner@business.com"
              className="w-full pl-10 pr-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all"
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Must use your business domain for verification
          </p>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Business Phone <span className="text-phoenix-orange">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="(602) 555-0100"
              className="w-full pl-10 pr-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all"
            />
          </div>
        </div>

        {/* Proof Type */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Type of Proof <span className="text-phoenix-orange">*</span>
          </label>
          <select
            name="proofType"
            value={formData.proofType}
            onChange={handleChange}
            className="w-full px-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white focus:outline-none focus:border-life-cyan transition-all"
          >
            <option value="business_license">Business License</option>
            <option value="website_ownership">Website Ownership</option>
            <option value="social_media">Social Media Account</option>
            <option value="tax_document">Tax Document</option>
          </select>
        </div>

        {/* Additional Message */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Additional Information
          </label>
          <div className="relative">
            <FileText className="absolute left-3 top-3 text-gray-400" size={20} />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="Tell us more about your business or any special circumstances..."
              className="w-full pl-10 pr-4 py-3 bg-deep-space/50 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all resize-none"
            />
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          isLoading={submitting}
        >
          Submit Claim Request
        </Button>

        <p className="text-xs text-gray-500 text-center">
          By submitting, you agree to our Terms of Service and confirm you have authority to claim this listing.
        </p>
      </form>
    </GlassCard>
  );
}
