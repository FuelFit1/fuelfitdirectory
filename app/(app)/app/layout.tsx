import Link from 'next/link';
import { Home, Utensils, BookOpen, CreditCard, LogOut } from 'lucide-react';

/**
 * App Zone Layout
 * Focused interface for MoodMeal AI
 */
export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 glass-strong border-r border-white/10 hidden md:flex flex-col">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-full bg-gradient-health flex items-center justify-center">
              <span className="text-2xl">🍽️</span>
            </div>
            <span className="text-xl font-bold">
              <span className="text-life-cyan">Mood</span>
              <span className="text-organic-lime">Meal</span>
            </span>
          </Link>

          <nav className="space-y-2">
            <Link
              href="/app/dashboard"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-gray-300 hover:text-life-cyan"
            >
              <Utensils size={20} />
              Dashboard
            </Link>
            <Link
              href="/app/meal-gen"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-gray-300 hover:text-life-cyan"
            >
              <span className="text-xl">✨</span>
              Generate Meal
            </Link>
            <Link
              href="/app/journal"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-gray-300 hover:text-life-cyan"
            >
              <BookOpen size={20} />
              Journal
            </Link>
            <Link
              href="/app/pricing"
              className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-gray-300 hover:text-premium-gold"
            >
              <CreditCard size={20} />
              Upgrade to Premium
            </Link>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-white/10">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
          >
            <Home size={20} />
            Back to Directory
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
