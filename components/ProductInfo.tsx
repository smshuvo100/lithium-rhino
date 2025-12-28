
import React, { useState } from 'react';
import { Product, UpsellItem } from '../types';

interface ProductInfoProps {
  product: Product;
}

export const ProductInfo: React.FC<ProductInfoProps> = ({ product }) => {
  const [upsells, setUpsells] = useState<UpsellItem[]>([
    { id: '1', name: 'Lithium Rhino-GX500 Soundbar', price: 399.00, image: 'https://picsum.photos/id/100/100/100', checked: false },
    { id: '2', name: 'Steering Wheel Remote Control', price: 49.00, image: 'https://picsum.photos/id/101/100/100', checked: false }
  ]);

  const toggleUpsell = (id: string) => {
    setUpsells(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const calculateTotal = () => {
    const upsellTotal = upsells.filter(u => u.checked).reduce((acc, curr) => acc + curr.price, 0);
    return product.price + upsellTotal;
  };

  return (
    <div className="flex flex-col h-full bg-[#151515]/50 p-8 rounded-3xl border border-white/5">
      <div className="mb-2 flex items-center gap-2">
        <span className="px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase rounded border border-cyan-500/20 tracking-wider">In Stock</span>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-3 h-3 text-yellow-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
          ))}
          <span className="text-[10px] text-gray-500 font-bold ml-1 uppercase">{product.reviewsCount} REVIEWS</span>
        </div>
      </div>

      <h1 className="text-3xl md:text-3xl font-bold mb-4 leading-none tracking-tighter">
        {product.name}
      </h1>

      <div className="flex items-baseline gap-4 mb-6">
        <span className="text-3xl font-bold text-white">${product.price.toLocaleString()}</span>
        {product.originalPrice && (
          <span className="text-xl text-gray-600 line-through">${product.originalPrice.toLocaleString()}</span>
        )}
      </div>

      <p className="text-gray-400 text-sm leading-relaxed mb-8 border-l-2 border-cyan-500 pl-4 italic">
        {product.description}
      </p>

      {/* Upsell Section */}
      <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-6 mb-8">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-gray-500">Frequently Bought Together</h4>
        <div className="space-y-4">
          {upsells.map(item => (
            <label key={item.id} className={`flex items-center gap-4 p-3 rounded-lg bg-black/30 border transition-all cursor-pointer ${item.checked ? 'border-cyan-500/50 bg-cyan-500/5' : 'border-white/5 hover:border-white/20'}`}>
              <input 
                type="checkbox" 
                checked={item.checked} 
                onChange={() => toggleUpsell(item.id)}
                className="w-4 h-4 rounded border-gray-600 text-cyan-500 focus:ring-cyan-500 bg-black"
              />
              <div className="w-12 h-12 bg-white/5 rounded-md flex-shrink-0 p-1">
                <img src={item.image} className="w-full h-full object-contain rounded" />
              </div>
              <div className="flex-grow">
                <h5 className="text-[10px] font-black uppercase tracking-tight">{item.name}</h5>
                <p className="text-xs font-bold text-cyan-400">+${item.price.toFixed(2)}</p>
              </div>
            </label>
          ))}
        </div>
        <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-end">
          <span className="text-[10px] font-bold text-gray-500 uppercase">Bundle Total:</span>
          <span className="text-2xl font-black">${calculateTotal().toLocaleString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <button className="flex-grow bg-white text-black hover:bg-gray-200 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all">
          Add to Cart
        </button>
        <button className="flex-grow bg-[#5a31f4] hover:bg-[#4a21e4] text-white py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-purple-500/20">
          Buy with ShopPay
        </button>
      </div>
      <p className="mt-4 text-[9px] text-center text-gray-600 font-black tracking-widest uppercase">
        Free Shipping on all Rhino Kits
      </p>
    </div>
  );
};
