import { motion } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../data/pingalData';
import { BrandImage } from './BrandImage';

interface HeroSectionProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export function HeroSection({ onExploreClick, onContactClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#FAF8F2] border-b border-[#E7DCCB] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-5">
              PINGAL · Pure Nut Butters
            </p>

            <h1 className="font-serif text-[clamp(2.65rem,4.6vw,4.35rem)] leading-[1.04] font-medium text-[#344735] tracking-[-0.015em]">
              Goodness in Every Spoon.
            </h1>

            <p className="mt-6 text-[15px] sm:text-base leading-[1.7] text-[#465146] max-w-[46ch]">
              Discover the rich, natural goodness of thoughtfully crafted nut butters. A little jar
              of flavour, simplicity and everyday indulgence.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase bg-[#344735] text-[#FAF8F2] rounded-sm hover:bg-[#263527] transition-colors duration-150 whitespace-nowrap shrink-0 w-full sm:w-auto cursor-pointer"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase text-[#344735] border border-[#344735]/35 rounded-sm hover:border-[#344735] hover:bg-[#F5F0E6] transition-colors duration-150 whitespace-nowrap shrink-0 w-full sm:w-auto cursor-pointer"
              >
                <span>Contact Us</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Quiet unboxed metadata line */}
            <div className="mt-10 pt-6 border-t border-[#E7DCCB] w-full flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#654735]">
              <span>Five Signature Varieties</span>
              <span aria-hidden="true" className="text-[#85866A]">
                ·
              </span>
              <span>Glass Jar Packaging</span>
              <span aria-hidden="true" className="text-[#85866A]">
                ·
              </span>
              <span>Direct Brand Enquiry</span>
            </div>
          </motion.div>

          {/* Dominant Editorial Hero Composition */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative p-2.5 sm:p-3.5 bg-[#F5F0E6] border border-[#E7DCCB] rounded-sm">
              <BrandImage
                src={BRAND_CONFIG.heroImage.src}
                alt={BRAND_CONFIG.heroImage.alt}
                fallbackTitle="The PINGAL Collection"
                loading="eager"
                className="aspect-[16/10] sm:aspect-[16/9] w-full rounded-[2px]"
                imgClassName="transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="mt-3 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#586058]">
                <span>Peanut · Almond · Cashew · Pistachio · Walnut</span>
                <span className="font-serif italic text-sm text-[#654735]">
                  Presented in signature glass jars
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
