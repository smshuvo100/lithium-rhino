
import React, { useState } from 'react';

interface ProductGalleryProps {
  images: string[];
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className="space-y-4">
      <div className="relative group aspect-square rounded-2xl overflow-hidden bg-[#151515] border border-white/5 shadow-2xl">
        <img 
          src={images[activeImage]} 
          alt="Product Main" 
          className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-[10px] px-2 py-1 rounded text-white font-bold uppercase tracking-tighter">
          High Performance
        </div>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveImage(idx)}
            className={`flex-shrink-0 w-24 h-24 rounded-xl border-2 transition-all ${activeImage === idx ? 'border-cyan-500 scale-95 shadow-lg shadow-cyan-500/20' : 'border-white/5 opacity-50 hover:opacity-100'}`}
          >
            <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover rounded-lg" />
          </button>
        ))}
      </div>
    </div>
  );
};
