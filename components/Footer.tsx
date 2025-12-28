
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2">
           <div className="flex items-center gap-2 mb-8">
            <img src="https://lithiumrhino.com/cdn/shop/files/3DW3.png?v=1696456503&width=240" alt="" width={200} />
          </div>
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm font-medium">
            Engineered for the extreme. The global leader in high-performance lithium conversions for golf carts, marine, and industrial use.
          </p>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest mb-8 text-white">Support</h4>
          <ul className="space-y-4 text-xs text-gray-500 font-black uppercase tracking-widest">
            <li><a href="#" className="hover:text-cyan-500">Contact Us</a></li>
            <li><a href="#" className="hover:text-cyan-500">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-cyan-500">Warranty Registration</a></li>
            <li><a href="#" className="hover:text-cyan-500">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-[10px] font-black uppercase tracking-widest mb-8 text-white">Newsletter</h4>
          <form className="space-y-4">
             <input type="email" placeholder="Email Address" className="w-full bg-[#111] border border-white/10 px-6 py-4 rounded-xl text-xs focus:outline-none focus:border-cyan-500 text-white" />
             <button className="w-full bg-cyan-500 text-black text-[10px] font-black uppercase tracking-widest py-4 rounded-xl hover:bg-cyan-400">Join The Herd</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
         <p className="text-[10px] text-gray-600 font-black uppercase tracking-widest italic">© 2025 LITHIUM RHINO. ALL RIGHTS RESERVED.</p>
         <div className="flex gap-6 opacity-30 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
           <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="Visa" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" alt="Mastercard" />
           <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-4" alt="Paypal" />
         </div>
      </div>
    </footer>
  );
};
