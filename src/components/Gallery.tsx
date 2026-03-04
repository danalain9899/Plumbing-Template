import React from 'react';
import { motion } from 'motion/react';

const projects = [
  {
    title: 'Luxury Villa Rewiring',
    category: 'Electrical',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Modern Kitchen Plumbing',
    category: 'Plumbing',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Smart Office Lighting',
    category: 'Electrical',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop',
  },
  {
    title: 'Industrial Pump Repair',
    category: 'Plumbing',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?q=80&w=2070&auto=format&fit=crop',
  },
  {
    title: 'Designer Bathroom Setup',
    category: 'Plumbing',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?q=80&w=1974&auto=format&fit=crop',
  },
  {
    title: 'Data Center Cooling',
    category: 'Maintenance',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=2070&auto=format&fit=crop',
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold mb-4 block">
              Our Work
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold">
              Crafting <span className="italic">Excellence</span> <br />
              in Every Detail.
            </h2>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Projects Completed</div>
            </div>
            <div className="w-[1px] h-12 bg-white/20"></div>
            <div className="text-right">
              <div className="text-3xl font-bold">100%</div>
              <div className="text-[10px] uppercase tracking-widest opacity-60">Success Rate</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-xs uppercase tracking-widest text-brand-amber font-bold mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
