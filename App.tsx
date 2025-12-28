
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ProductGallery } from './components/ProductGallery';
import { ProductInfo } from './components/ProductInfo';
import { FeaturesGrid } from './components/FeaturesGrid';
import { DetailedSpecs } from './components/DetailedSpecs';
import { RelatedProducts } from './components/RelatedProducts';
import { Footer } from './components/Footer';
import { Product } from './types';

const GODZILLA_PRODUCT: Product = {
  id: 'godzilla-76v-170ah',
  name: '76V 170ah LITHIUM CONVERSION KIT - "Godzilla Battery"',
  price: 4199.00,
  originalPrice: 4799.00,
  rating: 5.0,
  reviewsCount: 124,
  images: [
    'https://lithiumrhino.com/cdn/shop/files/rn-image_picker_lib_temp_3f41d7c7-59e3-4b53-88a9-cfd1766a737e.png?v=1742846905&width=800',
    'https://lithiumrhino.com/cdn/shop/files/76v170ah.png?v=1742846905&width=800',
    'https://lithiumrhino.com/cdn/shop/files/B9_1.png?v=1750296786&width=800',
    'https://lithiumrhino.com/cdn/shop/files/B4.png?v=1750296786&width=800',
    'https://lithiumrhino.com/cdn/shop/files/B1_0fe9b9ec-cac6-45af-a378-73d0965e27e7.png?v=1750296786&width=800',
  ],
  description: 'The Most Powerful Battery on The Planet. It is with great excitement we present our 76V 170ah LITHIUM RHINO conversion kit! For 72V systems or golf cart enthusiasts looking for the absolute most performance possible, our 76.8V 170ah delivers massive range and has an industry leading 300a continuous BMS! 24 Grade A cells in this monster of a battery.',
  specs: [
    '300A Continuous BMS / 600A 30s / 800A 1s',
    'Ultra-fast 15 amp charger',
    'Standard Self-heat Charging',
    '50 amp 12v Reducer W/ Trigger wire',
    'Circle Gauge Screen/Mount',
    'Charge Port Adapter',
    '48" 2-gauge Pure Copper wires',
    'Mounting hardware/drill bit',
    'Lead-acid removal strap',
    'Safety gloves/glasses',
    '8 yr warranty',
    'Bluetooth to our Mobile app',
    'New! Lithium Rhino license plate'
  ],
  features: [
    { title: 'Over 13,000 Watt Hours', description: '76.8V with 87.6 Max Voltage. 170 Amp Hours with 24 Grade A Eve cells.' },
    { title: 'Next Level BMS', description: '300a Continuous Discharge. 600a for 30 sec. 800a Peak Max.' },
    { title: 'Premium All The Way', description: 'Inner Self-Heating. 2 Gauge 48" Copper Cables. Dual Comm Ports.' }
  ],
  
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-cyan-500 selection:text-black">
      <Navbar scrolled={scrolled} />
      
      {/* Hero Banner Section */}
      <section className="relative h-[65vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/12/1920/1080" 
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Hero Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 uppercase italic">
            The Most Powerful Battery <br/>
            <span className="gradient-text">On The Planet</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg md:text-xl font-medium">
            Unleash the "Godzilla" power in your golf cart or 72V system.
          </p>
        </div>
      </section>

      {/* Product Interaction Area */}
      <main className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <ProductGallery images={GODZILLA_PRODUCT.images} />
        </div>
        <div className="lg:col-span-6">
          <ProductInfo product={GODZILLA_PRODUCT} />
        </div>
      </main>

      {/* Marketing Sections */}
      <FeaturesGrid features={GODZILLA_PRODUCT.features} />
      
    <section className="py-24 bg-[#111]">
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    <div>
      <h2 className="text-3xl font-bold mb-6 uppercase italic tracking-tighter">
        Oh yes we did...
      </h2>
      <p className="text-gray-400 text-lg leading-relaxed mb-8">
        We decided to take our 76v170 Rhino to the next level of performance,
        durability, and all around awesomeness. It's not just a battery; it's the
        heart of your machine.
      </p>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all">
          <h4 className="font-bold text-cyan-400 uppercase text-sm mb-1">
            Extreme Range
          </h4>
          <p className="text-xs text-gray-500">Go further than ever before.</p>
        </div>
        <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all">
          <h4 className="font-bold text-cyan-400 uppercase text-sm mb-1">
            Rapid Charging
          </h4>
          <p className="text-xs text-gray-500">Get back on the trail fast.</p>
        </div>
      </div>
    </div>

    {/* ✅ Image replaced with VIDEO */}
    <div className="rounded-2xl overflow-hidden shadow-2xl shadow-cyan-900/20 border border-white/5">
      <video
        className="w-full h-full object-cover"
        playsInline
        muted
        loop
        autoPlay
        preload="metadata"
        poster="//lithiumrhino.com/cdn/shop/files/preview_images/92170e0ee2a244dcadd08a152646b6a2.thumbnail.0000000000_small.jpg?v=1742289396"
      >
        <source
          src="//lithiumrhino.com/cdn/shop/videos/c/vp/92170e0ee2a244dcadd08a152646b6a2/92170e0ee2a244dcadd08a152646b6a2.HD-1080p-7.2Mbps-44363903.mp4?v=0"
          type="video/mp4"
        />
      </video>
    </div>
  </div>
</section>


      <DetailedSpecs specs={GODZILLA_PRODUCT.specs} />
      
      <RelatedProducts />

      <Footer />
    </div>
  );
};

export default App;
