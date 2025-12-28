import { Metadata } from 'next';
import { MoodSelector } from '@/components/app/MoodSelector';
import { RecentMeals } from '@/components/app/RecentMeals';
import { UsageStats } from '@/components/app/UsageStats';
import { AdContainer } from '@/components/shared/AdContainer';

export const metadata: Metadata = {
  title: 'Dashboard - MoodMeal AI',
  description: 'Your personalized nutrition dashboard powered by emotional intelligence.',
};

/**
 * MoodMeal AI Dashboard
 */
export default function DashboardPage() {
  // TODO: Check auth status and fetch user data

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-2">
          <span className="text-white">Welcome back,</span>{' '}
          <span className="text-transparent bg-clip-text bg-gradient-health">User</span>
        </h1>
        <p className="text-gray-400">How are you feeling today?</p>
      </div>

      {/* Mood Selector - Primary Action */}
      <MoodSelector />

      {/* Usage Stats */}
      <div className="mt-10">
        <UsageStats />
      </div>

      {/* Ad Container for Free Users */}
      <div className="mt-8">
        <AdContainer slot="1234567891" format="horizontal" />
      </div>

      {/* Recent Meals */}
      <div className="mt-10">
        <RecentMeals />
      </div>
    </div>
  );
}
