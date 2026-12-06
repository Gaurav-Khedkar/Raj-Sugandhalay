import React, { useState } from 'react';
import type { Product, ProductCategory } from './data/catalog';
import { LuxuryPreloader } from './components/LuxuryPreloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCollection } from './components/ProductCollection';
import { AboutStorySection } from './components/AboutStorySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { CustomerExperienceSection } from './components/CustomerExperienceSection';
import { ContactLocationSection } from './components/ContactLocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProductDetailModal } from './components/ProductDetailModal';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleNavbarSearch = (query: string) => {
    setSelectedCategory('All');
    setSearchQuery(query);
  };

  const handleFooterCategorySelect = (category: ProductCategory) => {
    setSearchQuery('');
    setSelectedCategory(category);
    const section = document.getElementById('collections');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1E1916]">
      <LuxuryPreloader />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#C8A252] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#1A110B]"
      >
        Skip to main content
      </a>

      <Navbar onSearchSubmit={handleNavbarSearch} />

      <main id="main-content">
        <HeroSection />

        <ProductCollection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProduct={setActiveProduct}
        />

        <AboutStorySection />

        <WhyChooseUsSection />

        <CustomerExperienceSection onSelectProduct={setActiveProduct} />

        <ContactLocationSection />
      </main>

      <Footer onSelectCategoryFromFooter={handleFooterCategorySelect} />

      <FloatingWhatsApp />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onSelectProduct={setActiveProduct}
      />
    </div>
  );
}
