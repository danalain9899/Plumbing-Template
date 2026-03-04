import React from 'react';
import { motion } from 'motion/react';
import { Check, Info } from 'lucide-react';

const plans = [
  {
    name: 'Basic Repair',
    price: 'RM 80',
    description: 'Perfect for minor fixes and standard inspections.',
    features: [
      'Standard Inspection',
      'Minor Leak Repair',
      'Switch/Socket Replacement',
      '90-Day Warranty',
    ],
    isPopular: false,
  },
  {
    name: 'Premium Service',
    price: 'RM 250',
    description: 'Comprehensive maintenance for your home systems.',
    features: [
      'Full System Audit',
      'Water Heater Service',
      'Main DB Box Inspection',
      '1-Year Warranty',
      'Priority Scheduling',
    ],
    isPopular: true,
  },
  {
    name: 'Emergency Call-Out',
    price: 'RM 150',
    description: 'Immediate response for urgent issues anytime.',
    features: [
      '24/7 Rapid Response',
      'On-site Diagnosis',
      'Temporary Containment',
      'Safety Certification',
    ],
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section-padding bg-brand-gray/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold mb-4 block">
            Transparent Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Investment in <span className="italic">Quality.</span>
          </h2>
          <p className="text-brand-light/60 max-w-2xl mx-auto">
            No hidden fees. Just honest, upfront pricing for world-class service.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl border ${
                plan.isPopular ? 'bg-brand-amber text-brand-dark border-brand-amber scale-105 z-10' : 'glass border-white/10'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-brand-dark text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg">
                  Most Recommended
                </div>
              )}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-6 ${plan.isPopular ? 'text-brand-dark/70' : 'text-brand-light/60'}`}>
                {plan.description}
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-xs font-medium opacity-70">/ starting from</span>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check size={16} className={plan.isPopular ? 'text-brand-dark' : 'text-brand-amber'} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  plan.isPopular
                    ? 'bg-brand-dark text-brand-light hover:bg-black'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                Book This Service
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] opacity-50">
                <Info size={12} />
                <span>Final quote provided after on-site inspection</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
