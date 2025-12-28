
import React from 'react';

interface DetailedSpecsProps {
  specs: string[];
}

export const DetailedSpecs: React.FC<DetailedSpecsProps> = ({ specs }) => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4 sticky top-24">
          <h2 className="text-4xl font-bold uppercase italic tracking-tighter leading-none mb-6">
            Everything <br/><span className="text-cyan-500">Included.</span>
          </h2>
          <p className="text-gray-500 text-sm mb-10 leading-relaxed font-medium">
            The Rhino Godzilla kit is a complete drop-in replacement. We provide all the professional tools and hardware needed.
          </p>
          <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 text-center">
             <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400 mb-2 block">Continuous Power</span>
             <span className="text-6xl font-black text-white italic tracking-tighter">300A</span>
          </div>
        </div>
        
        <div className="lg:col-span-8 bg-[#111] rounded-[3rem] p-10 md:p-10 border border-white/5 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
            {specs.map((spec, idx) => (
              <div key={idx} className="flex items-center gap-4 py-4 border-b border-white/5 last:border-0 group">
                <div className="w-2 h-2 bg-cyan-500 rounded-full group-hover:scale-150 transition-transform"></div>
                <span className="text-gray-300 font-bold text-sm tracking-tight group-hover:text-white transition-colors uppercase">
                  {spec}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
