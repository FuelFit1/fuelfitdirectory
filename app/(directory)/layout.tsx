import Link from 'next/link';
import { Heart, Utensils, Home } from 'lucide-react';

/**
 * Directory Zone Layout
 * Includes navigation for the public-facing directory
 */
export default function DirectoryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="glass-strong border-b border-white/10 sticky top-0 z-50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-phoenix flex items-center justify-center">
              <span className="text-2xl">🔥</span>
            </div>
            <span className="text-xl font-bold">
              <span className="text-life-cyan">Fuel</span>
              <span className="text-premium-gold">Fit</span>
            </span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-300 hover:text-life-cyan transition-colors"
            >
              <Home size={18} />
              Directory
            </Link>
            <Link
              href="/app/dashboard"
              className="flex items-center gap-2 text-gray-300 hover:text-life-cyan transition-colors"
            >
              <Utensils size={18} />
              MoodMeal AI
            </Link>
            <Link
              href="/giveback"
              className="flex items-center gap-2 text-gray-300 hover:text-organic-lime transition-colors"
            >
              <Heart size={18} />
              Giveback
            </Link>
            <Link
              href="/affiliates"
              className="px-4 py-2 rounded-full bg-gradient-phoenix text-white font-medium hover:shadow-neon-orange transition-all"
            >
              Book Resources
            </Link>
          </div>

          {/* Mobile Menu Icon */}
          <button className="md:hidden text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="glass-strong border-t border-white/10 mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-phoenix flex items-center justify-center">
                  <span className="text-2xl">🔥</span>
                </div>
                <span className="text-xl font-bold">
                  <span className="text-life-cyan">Fuel</span>
                  <span className="text-premium-gold">Fit</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm">
                Arizona's Living Wellness Ecosystem
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4">Directory</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/search?category=gym" className="hover:text-life-cyan">
                    Gyms & Fitness
                  </Link>
                </li>
                <li>
                  <Link href="/search?category=yoga" className="hover:text-life-cyan">
                    Yoga Studios
                  </Link>
                </li>
                <li>
                  <Link href="/search?category=nutrition" className="hover:text-life-cyan">
                    Nutrition Coaching
                  </Link>
                </li>
              </ul>
            </div>

            {/* AI Features */}
            <div>
              <h4 className="font-semibold text-white mb-4">MoodMeal AI</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/app/dashboard" className="hover:text-life-cyan">
                    Get Started
                  </Link>
                </li>
                <li>
                  <Link href="/app/pricing" className="hover:text-life-cyan">
                    Premium Plans
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <Link href="/contact" className="hover:text-life-cyan">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/claim" className="hover:text-life-cyan">
                    Claim Your Listing
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} FuelFitDirectory. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
