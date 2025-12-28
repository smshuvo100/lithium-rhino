
import React from 'react';
import { Feature } from '../types';

interface FeaturesGridProps {
  features: Feature[];
}

const featureImages = [
  'https://lithiumrhino.com/cdn/shop/files/B9_1.png?v=1750296786&width=800',
  'https://lithiumrhino.com/cdn/shop/files/B1_0fe9b9ec-cac6-45af-a378-73d0965e27e7.png?v=1750296786&width=800',
  'https://lithiumrhino.com/cdn/shop/files/B4.png?v=1750296786&width=800',
];

export const FeaturesGrid: React.FC<FeaturesGridProps> = ({ features }) => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-4xl font-bold mb-4 uppercase italic tracking-tighter">
          Attention Speed Enthusiasts
        </h2>
        <p className="text-gray-500 font-bold tracking-[0.3em] uppercase text-[10px]">
          The NEXT LEVEL of lithium performance has arrived...
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="group p-8 rounded-3xl bg-gradient-to-b from-[#151515] to-[#0a0a0a] border border-white/5 hover:border-cyan-500/50 transition-all duration-500">
            <div className="w-full h-56 md:h-60 mb-8 rounded-2xl overflow-hidden bg-black/40 flex items-center justify-center border border-white/5">
               <img  src={featureImages[idx]} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" />
            </div>
            <h3 className="text-lg font-black mb-4 uppercase italic text-white group-hover:text-cyan-400 transition-colors">
              {feature.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed font-medium">
              {feature.description}
            </p>
            <div className="mt-6 flex items-center gap-2">
               <div className="h-0.5 w-8 bg-cyan-500 group-hover:w-16 transition-all duration-500"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
