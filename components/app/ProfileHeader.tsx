'use client';

import { User as FirebaseUser } from 'firebase/auth';
import { GlassCard } from '@/components/shared/GlassCard';
import { Button } from '@/components/shared/Button';
import { User, Crown, Mail, Calendar } from 'lucide-react';
import type { User as UserData } from '@/types';
import { format } from 'date-fns';

interface ProfileHeaderProps {
  user: FirebaseUser;
  userData: UserData | null;
}

export function ProfileHeader({ user, userData }: ProfileHeaderProps) {
  const isPremium = userData?.premiumStatus === 'premium';

  return (
    <GlassCard glowColor={isPremium ? 'gold' : 'cyan'} className="p-8">
      <div className="flex flex-col md:flex-row items-center gap-6">
        {/* Avatar */}
        <div className="relative">
          <div className="w-32 h-32 rounded-full bg-gradient-health flex items-center justify-center text-5xl overflow-hidden">
            {user.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
            ) : (
              <User size={64} className="text-white" />
            )}
          </div>
          {isPremium && (
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-premium-gold flex items-center justify-center shadow-neon-gold">
              <Crown size={24} className="text-deep-space" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start mb-2">
            <h2 className="text-3xl font-bold text-white">
              {user.displayName || 'Wellness Enthusiast'}
            </h2>
            {isPremium && (
              <span className="px-3 py-1 rounded-full bg-premium-gold/20 border border-premium-gold text-premium-gold text-sm font-semibold">
                Premium
              </span>
            )}
          </div>

          <div className="space-y-2 text-gray-400">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <Mail size={16} />
              <span>{user.email}</span>
            </div>
            {userData?.createdAt && (
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <Calendar size={16} />
                <span>
                  Member since {format(userData.createdAt.toDate(), 'MMMM yyyy')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2">
          {!isPremium && (
            <Button variant="primary" size="md" onClick={() => window.location.href = '/app/pricing'}>
              <Crown size={18} className="mr-2" />
              Upgrade to Premium
            </Button>
          )}
          <Button variant="secondary" size="md" onClick={() => window.location.href = '/app/settings'}>
            Edit Profile
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
