import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const areas = [
  'Cheras', 'Kajang', 'Seri Kembangan', 'Balakong', 'Ampang', 'Puchong', 'Petaling Jaya', 'Kuala Lumpur Central'
];

export default function Coverage() {
  return (
    <section className="section-padding bg-brand-gray/30 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-brand-amber font-bold mb-4 block">
              Service Area
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">
              We Come to <span className="italic">You.</span>
            </h2>
            <p className="text-brand-light/60 mb-10 leading-relaxed">
              Based in Cheras, we provide rapid response services across the entire Klang Valley. 
              Our fleet is equipped with GPS tracking to ensure the nearest technician reaches you in record time.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {areas.map((area) => (
                <div key={area} className="flex items-center gap-3 text-sm group cursor-default">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-amber group-hover:text-brand-dark transition-colors">
                    <MapPin size={14} />
                  </div>
                  <span className="font-medium opacity-80 group-hover:opacity-100">{area}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 glass rounded-2xl flex items-center gap-4">
              <div className="p-3 bg-brand-amber rounded-xl text-brand-dark">
                <Navigation size={24} />
              </div>
              <div>
                <div className="font-bold">Emergency Response Time</div>
                <div className="text-xs opacity-60">Average 30-45 minutes in Cheras area</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-full border border-brand-amber/20 absolute inset-0 animate-pulse"></div>
            <div className="aspect-square rounded-full border border-brand-amber/10 absolute inset-10 animate-pulse delay-75"></div>
            <div className="relative z-10 bg-brand-dark rounded-3xl p-4 border border-white/10 shadow-2xl overflow-hidden">
              {/* Mock Map View */}
              <div className="aspect-square bg-brand-gray relative overflow-hidden rounded-2xl">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#F59E0B_1px,transparent_1px)] [background-size:20px_20px]"></div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <div className="w-12 h-12 bg-brand-amber/20 rounded-full animate-ping absolute -inset-0"></div>
                    <div className="w-12 h-12 bg-brand-amber rounded-full flex items-center justify-center text-brand-dark shadow-xl relative z-10">
                      <MapPin size={24} />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-xl">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-brand-amber mb-1">Headquarters</div>
                  <div className="text-xs font-medium">BATU 11, Jalan Emas 5, Taman Emas, Cheras</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
