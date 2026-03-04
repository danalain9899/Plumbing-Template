import React from 'react';
import { Droplets, Zap, Wrench, Shield, Thermometer, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    title: 'Emergency Plumbing',
    description: 'Leak detection, pipe bursts, and urgent drainage solutions available 24/7.',
    icon: Droplets,
    color: 'text-blue-400',
  },
  {
    title: 'Electrical Repairs',
    description: 'Expert troubleshooting, wiring repairs, and fuse box upgrades.',
    icon: Zap,
    color: 'text-amber-400',
  },
  {
    title: 'Fixture Installation',
    description: 'Installation of high-end faucets, showers, and designer lighting.',
    icon: Wrench,
    color: 'text-gray-400',
  },
  {
    title: 'Safety Inspections',
    description: 'Comprehensive electrical and plumbing audits for peace of mind.',
    icon: Shield,
    color: 'text-emerald-400',
  },
  {
    title: 'Water Heater Services',
    description: 'Installation and maintenance of solar, gas, and electric water heaters.',
    icon: Thermometer,
    color: 'text-red-400',
  },
  {
    title: 'Smart Home Setup',
    description: 'Integration of smart switches, automated lighting, and leak sensors.',
    icon: Lightbulb,
    color: 'text-purple-400',
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-brand-gray/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold mb-4 block">
              What We Do
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">
              Comprehensive Solutions for <br />
              <span className="italic">Modern Living.</span>
            </h2>
          </div>
          <p className="text-brand-light/60 max-w-sm">
            From minor leaks to major rewiring, we handle every project with the same level of precision and care.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass p-8 rounded-2xl hover:bg-white/10 transition-all group cursor-default"
            >
              <div className={`mb-6 p-3 rounded-lg bg-white/5 w-fit group-hover:scale-110 transition-transform ${service.color}`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{service.title}</h3>
              <p className="text-brand-light/60 text-sm leading-relaxed">
                {service.description}
              </p>
              <div className="mt-8 flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-brand-amber opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <Zap size={10} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
