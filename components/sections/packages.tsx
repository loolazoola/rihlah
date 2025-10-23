'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const packages = [
  {
    id: 1,
    name: 'Basic Package',
    price: 'Rp 500K',
    description: 'Perfect for individuals',
    features: [
      'Event access for 1 person',
      'Welcome kit',
      'Lunch & refreshments',
      'Event merchandise',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Family Package',
    price: 'Rp 1.5M',
    description: 'Best for families',
    features: [
      'Event access for up to 4 people',
      'Welcome kit for all',
      'Lunch & refreshments',
      'Event merchandise',
      'Family photo session',
      'Priority seating',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Premium Package',
    price: 'Rp 2.5M',
    description: 'Ultimate experience',
    features: [
      'Event access for up to 6 people',
      'VIP welcome kit',
      'Premium lunch & refreshments',
      'Event merchandise',
      'Family photo session',
      'VIP seating & lounge access',
      'Exclusive merchandise',
    ],
    highlighted: false,
  },
];

export function PackagesSection() {
  return (
    <section className="w-full py-20 sm:py-32 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Choose Your Package
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Select the perfect package for your family and enjoy an unforgettable experience.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg) => (
            <Card
              key={pkg.id}
              className={`relative transition-all duration-300 hover:shadow-xl ${
                pkg.highlighted
                  ? 'md:scale-105 border-2 border-blue-500 shadow-lg shadow-blue-500/20'
                  : 'border border-slate-200 dark:border-slate-800'
              }`}
            >
              {pkg.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <CardHeader className={pkg.highlighted ? 'pt-8' : ''}>
                <CardTitle className="text-2xl text-slate-900 dark:text-white">
                  {pkg.name}
                </CardTitle>
                <CardDescription className="text-base">
                  {pkg.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Price */}
                <div>
                  <span className="text-4xl font-bold text-slate-900 dark:text-white">
                    {pkg.price}
                  </span>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                    per package
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 dark:text-slate-300">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button
                  className={`w-full py-6 text-base font-semibold rounded-lg transition-all ${
                    pkg.highlighted
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:shadow-lg hover:shadow-blue-500/50 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  Select Package
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

