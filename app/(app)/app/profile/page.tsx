'use client';

import { useAuth } from '@/components/auth/AuthProvider';
import { ProfileHeader } from '@/components/app/ProfileHeader';
import { MealHistory } from '@/components/app/MealHistory';
import { ProfileStats } from '@/components/app/ProfileStats';
import { Button } from '@/components/shared/Button';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { user, userData, loading, signOut } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-life-cyan animate-spin" />
      </div>
    );
  }

  if (!user) {
    router.push('/app/dashboard');
    return null;
  }

  const handleSignOut = async () => {
    await signOut();
    router.push('/');
  };

  return (
    <div className="min-h-screen py-10 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-white">My Profile</h1>
          <Button onClick={handleSignOut} variant="ghost">
            Sign Out
          </Button>
        </div>

        {/* Profile Header */}
        <ProfileHeader user={user} userData={userData} />

        {/* Stats */}
        <div className="mt-10">
          <ProfileStats userId={user.uid} isPremium={userData?.premiumStatus === 'premium'} />
        </div>

        {/* Meal History */}
        <div className="mt-10">
          <MealHistory userId={user.uid} />
        </div>
      </div>
    </div>
  );
}
