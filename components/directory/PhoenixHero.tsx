'use client';

import { motion } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/shared/Button';

/**
 * PhoenixHero Component
 * The main hero section with particle animation
 * Features a glowing search bar that's the centerpiece
 */
export function PhoenixHero() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search navigation
    window.location.href = `/search?q=${searchQuery}&location=${location}`;
  };

  // Particle animation data
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 15,
    delay: Math.random() * 5,
  }));

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Phoenix Particle Field */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              background: `radial-gradient(circle, rgba(255,69,0,0.8) 0%, rgba(255,215,0,0.4) 100%)`,
              filter: 'blur(1px)',
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-phoenix glow-orange">
              Fuel Your Fire
            </span>
            <br />
            <span className="text-life-cyan glow-cyan">Find Your Fit</span>
          </h1>
        </motion.div>

        <motion.p
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Arizona's Living Wellness Ecosystem. Discover gyms, yoga studios, healthy eats, and transform your nutrition with AI.
        </motion.p>

        {/* Search Box */}
        <motion.form
          onSubmit={handleSearch}
          className="glass-strong rounded-2xl p-6 max-w-3xl mx-auto shadow-2xl"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-life-cyan" size={20} />
              <input
                type="text"
                placeholder="What are you looking for?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-deep-space/50 border border-life-cyan/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-life-cyan transition-all"
              />
            </div>

            {/* Location Input */}
            <div className="flex-1 relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-organic-lime" size={20} />
              <input
                type="text"
                placeholder="City or ZIP"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-deep-space/50 border border-organic-lime/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-organic-lime transition-all"
              />
            </div>

            {/* Search Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="md:px-10 whitespace-nowrap"
            >
              Search
            </Button>
          </div>

          {/* Quick Categories */}
          <div className="mt-6 flex flex-wrap gap-2 justify-center">
            {['Gyms', 'Yoga', 'Massage', 'Nutrition', 'Healthy Eats'].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSearchQuery(category)}
                className="px-4 py-2 rounded-full glass border border-white/20 text-sm hover:border-life-cyan hover:text-life-cyan transition-all"
              >
                {category}
              </button>
            ))}
          </div>
        </motion.form>

        {/* Stats */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {[
            { number: '500+', label: 'Wellness Partners' },
            { number: '50K+', label: 'Happy Members' },
            { number: '1M+', label: 'AI Meals Generated' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-premium-gold mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
