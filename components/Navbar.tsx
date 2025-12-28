
import React from 'react';

interface NavbarProps {
  scrolled?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-3 border-b border-white/10' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2">
             <img src="https://lithiumrhino.com/cdn/shop/files/3DW3.png" width="200" alt="" />
          </a>
          
          <div className="hidden lg:flex items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
            <a href="#" className="hover:text-white text-white">Rhino Kits</a>
            <a href="#" className="hover:text-white text-white">Sound Kits</a>
            <a href="#" className="hover:text-white text-white">Why Rhino?</a>
            <a href="#" className="hover:text-white text-white">Warranty</a>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-[10px] font-bold uppercase tracking-widest hover:text-cyan-400 transition-colors">
            Support
          </button>
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-cyan-500/20">
            Contact Us
          </button>
        </div>
      </div>
    </nav>
  );
};
