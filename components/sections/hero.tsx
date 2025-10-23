'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{
        backgroundImage: 'url("/hero-background.jpg")',
      }} />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-400/30 mb-6">
            <span className="w-2 h-2 rounded-full bg-blue-400" />
            <span className="text-sm font-medium text-blue-300">Welcome to RKS #3</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Rihlah Keluarga Sakinah
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Event #3
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join us for an unforgettable family gathering experience. Register now and choose the perfect package for your family.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-blue-500/50"
            >
              Register Now
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-2 border-blue-400 text-blue-300 hover:bg-blue-500/10 px-8 py-6 text-lg font-semibold rounded-lg"
            >
              View Packages
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-16 pt-16 border-t border-slate-700/50">
            <div>
              <div className="text-3xl font-bold text-blue-400">500+</div>
              <p className="text-sm text-slate-400 mt-2">Registered Families</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-400">5</div>
              <p className="text-sm text-slate-400 mt-2">Package Options</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-400">2025</div>
              <p className="text-sm text-slate-400 mt-2">Year of Event</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

