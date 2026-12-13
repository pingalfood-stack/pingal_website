import { useState } from 'react';
import { PRODUCTS, ProductItem } from './data/pingalData';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandIntroSection } from './components/BrandIntroSection';
import { ProductCollectionSection } from './components/ProductCollectionSection';
import { FeatureShowcaseSection } from './components/FeatureShowcaseSection';
import { WhyPingalSection } from './components/WhyPingalSection';
import { ContactSection } from './components/ContactSection';
import { SocialGallerySection } from './components/SocialGallerySection';
import { Footer } from './components/Footer';
import { PrivacyModal } from './components/PrivacyModal';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<string>(PRODUCTS[0].name);
  const [privacyOpen, setPrivacyOpen] = useState<boolean>(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProductToBuy = (product: ProductItem) => {
    setSelectedProduct(product.name);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#222922]">
      {/* Section 1: Slim Editable Announcement Bar */}
      <AnnouncementBar />

      {/* Section 2: Sticky 3-Zone Navigation */}
      <Navbar onContactClick={() => scrollToSection('contact')} />

      <main className="flex-1">
        {/* Section 3: Hero Section */}
        <HeroSection
          onExploreClick={() => scrollToSection('products')}
          onContactClick={() => scrollToSection('contact')}
        />

        {/* Section 4: Brand Introduction */}
        <BrandIntroSection />

        {/* Section 5: Our Product Collection (5 Showcase Cards) */}
        <ProductCollectionSection onSelectProductToBuy={handleSelectProductToBuy} />

        {/* Section 6: Product Feature Showcase */}
        <FeatureShowcaseSection onEnquireProduct={handleSelectProductToBuy} />

        {/* Section 7: Why PINGAL? */}
        <WhyPingalSection />

        {/* Section 8: Contact to Buy */}
        <ContactSection
          selectedProductName={selectedProduct}
          onSelectedProductChange={setSelectedProduct}
        />

        {/* Section 10: Instagram / Social Media */}
        <SocialGallerySection />
      </main>

      {/* Section 11: Footer */}
      <Footer
        onSelectProduct={handleSelectProductToBuy}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
