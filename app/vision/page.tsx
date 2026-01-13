import React from 'react';
import { Heart, Globe, TrendingUp } from 'lucide-react';

export default function VisionPage() {
  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 flex flex-col items-center justify-center">
      <div className="max-w-6xl w-full">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          The FuelFit Ecosystem
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Consumer */}
          <div className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-blue-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <Heart className="w-12 h-12 text-blue-400 mb-6" />
            <h2 className="text-2xl font-bold mb-4">The Individual</h2>
            <p className="text-slate-300 leading-relaxed">
              Personalized nutrition that adapts to your mood. From stress-relief meals to high-energy fuel.
            </p>
          </div>

          {/* Card 2: Founder */}
          <div className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-purple-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <TrendingUp className="w-12 h-12 text-purple-400 mb-6" />
            <h2 className="text-2xl font-bold mb-4">The Business</h2>
            <p className="text-slate-300 leading-relaxed">
              A complete ecosystem. "Mood & Flavor Pairings" drive affiliate revenue while FlowPlay keeps users engaged.
            </p>
          </div>

          {/* Card 3: Society */}
          <div className="group relative bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 transition-all duration-500 hover:scale-105 hover:bg-white/10 hover:shadow-2xl hover:shadow-emerald-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <Globe className="w-12 h-12 text-emerald-400 mb-6" />
            <h2 className="text-2xl font-bold mb-4">The Impact</h2>
            <p className="text-slate-300 leading-relaxed">
              Reducing food waste, supporting local health economies, and making mental wellness accessible to all.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <a href="/" className="px-8 py-3 bg-white text-slate-900 rounded-full font-bold hover:bg-blue-50 transition-colors">
            Enter the App
          </a>
        </div>
      </div>
    </div>
  );
}
