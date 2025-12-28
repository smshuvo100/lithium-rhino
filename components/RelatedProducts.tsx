
import React from 'react';

const RELATED = [
  { name: '76V 105ah LITHIUM CONVERSION KIT', price: 3199.00, original: 3899.00, img: 'https://lithiumrhino.com/cdn/shop/files/rn-image_picker_lib_temp_3f41d7c7-59e3-4b53-88a9-cfd1766a737e.png?v=1742846905&width=800', save: 700 },
  { name: '48V 120ah LITHIUM CONVERSION KIT', price: 2699.00, original: 3199.00, img: 'https://lithiumrhino.com/cdn/shop/files/76v170ah.png?v=1742846905&width=800', save: 500 },
  { name: '48V 105ah LITHIUM CONVERSION KIT', price: 2299.00, original: 2899.00, img: 'https://lithiumrhino.com/cdn/shop/files/B4.png?v=1750296786&width=800', save: 600 },
  { name: 'Lithium Rhino-GX500 Soundbar', price: 399.00, original: 499.00, img: 'https://lithiumrhino.com/cdn/shop/files/B1_0fe9b9ec-cac6-45af-a378-73d0965e27e7.png?v=1750296786&width=800', save: 100 }
];

export const RelatedProducts: React.FC = () => {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
           <div>
             <h2 className="text-3xl font-bold uppercase italic tracking-tighter">You May Also Like</h2>
             <p className="text-gray-600 text-[10px] font-black uppercase tracking-widest mt-2 italic">Complete your setup</p>
           </div>
           <button className="text-[10px] font-black uppercase tracking-widest text-cyan-500 hover:text-cyan-400 transition-colors">
              View All Products &rarr;
           </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RELATED.map((item, idx) => (
            <div key={idx} className="group bg-[#111] rounded-2xl border border-white/5 overflow-hidden hover:border-cyan-500/30 transition-all duration-300">
              <div className="aspect-square relative overflow-hidden bg-[#151515] p-6">
                 <img src={item.img} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                 <div className="absolute top-4 left-4">
                    <span className="bg-cyan-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full uppercase italic tracking-tighter">Save ${item.save}</span>
                 </div>
              </div>
              <div className="p-6">
                <h3 className="text-[11px] font-black mb-3 h-8 line-clamp-2 uppercase tracking-tight group-hover:text-cyan-400 transition-colors italic">
                  {item.name}
                </h3>
                <div className="flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="text-lg font-black">${item.price.toLocaleString()}</span>
                      <span className="text-[10px] text-gray-600 line-through font-bold">${item.original.toLocaleString()}</span>
                   </div>
                   <button className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-cyan-500 hover:text-black transition-all">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
