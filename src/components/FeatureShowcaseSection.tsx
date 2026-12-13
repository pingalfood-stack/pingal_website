import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/pingalData';
import { BrandImage } from './BrandImage';

interface FeatureShowcaseSectionProps {
  onEnquireProduct: (product: ProductItem) => void;
}

export function FeatureShowcaseSection({ onEnquireProduct }: FeatureShowcaseSectionProps) {
  const [activeId, setActiveId] = useState<string>(PRODUCTS[3].id); // Start with vibrant Pistachio jar
  const activeProduct = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  return (
    <section
      aria-labelledby="feature-showcase-heading"
      className="bg-[#344735] text-[#FAF8F2] border-b border-[#263527]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Header & Interactive Variety Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#FAF8F2]/15">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium tracking-[0.12em] text-[#E7DCCB] mb-3.5">
              Tasting &amp; Texture Spotlight
            </p>
            <h2
              id="feature-showcase-heading"
              className="font-serif text-[clamp(2.15rem,4vw,3.4rem)] leading-[1.08] font-medium text-[#FAF8F2]"
            >
              Naturally Nutty. Beautifully Simple.
            </h2>
          </div>

          {/* Functional Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="Explore PINGAL nut butter varieties"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#263527] border border-[#FAF8F2]/12 rounded-sm"
          >
            {PRODUCTS.map((product) => {
              const isSelected = product.id === activeProduct.id;
              return (
                <button
                  key={product.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(product.id)}
                  className={`px-4 py-2 text-xs sm:text-[13px] font-medium rounded-[2px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FAF8F2] text-[#344735]'
                      : 'text-[#E7DCCB] hover:text-[#FAF8F2] hover:bg-[#344735]/60'
                  }`}
                >
                  {product.shortName}
                </button>
              );
            })}
          </div>
        </div>

        {/* Large Featured Spotlight Stage */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="p-2.5 sm:p-3.5 bg-[#263527] border border-[#FAF8F2]/15 rounded-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProduct.id}
                  initial={{ opacity: 0.4, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4, scale: 0.99 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                >
                  <BrandImage
                    src={activeProduct.image}
                    alt={activeProduct.imageAlt}
                    fallbackTitle={activeProduct.name}
                    className="aspect-[4/3] w-full rounded-[2px]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 text-xs tracking-wide text-[#E7DCCB]">
              <span className="tabular-nums">{activeProduct.index} / 05</span>
              <span aria-hidden="true" className="text-[#85866A]">
                ·
              </span>
              <span>{activeProduct.categoryLabel}</span>
            </div>

            <h3 className="mt-3 font-serif text-3xl sm:text-4xl font-medium text-[#FAF8F2]">
              {activeProduct.name}
            </h3>

            <p className="mt-4 text-[15px] leading-[1.72] text-[#E7DCCB]">
              {activeProduct.description}
            </p>

            <dl className="mt-8 divide-y divide-[#FAF8F2]/15 border-y border-[#FAF8F2]/15">
              <div className="py-4">
                <dt className="text-xs font-medium tracking-[0.08em] uppercase text-[#C7BFA9]">
                  Flavour Character
                </dt>
                <dd className="mt-1.5 text-sm leading-[1.6] text-[#FAF8F2]">
                  {activeProduct.flavourNote}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium tracking-[0.08em] uppercase text-[#C7BFA9]">
                  Texture &amp; Body
                </dt>
                <dd className="mt-1.5 text-sm leading-[1.6] text-[#FAF8F2]">
                  {activeProduct.textureNote}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium tracking-[0.08em] uppercase text-[#C7BFA9]">
                  Ways to Enjoy
                </dt>
                <dd className="mt-1.5 text-sm leading-[1.6] text-[#FAF8F2]">
                  {activeProduct.servingIdea}
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onEnquireProduct(activeProduct)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase bg-[#FAF8F2] text-[#344735] rounded-sm hover:bg-[#F5F0E6] transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Enquire About {activeProduct.shortName}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* 5-Jar Visual Strip for Complete Lineup Overview */}
        <div className="mt-12 pt-10 border-t border-[#FAF8F2]/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {PRODUCTS.map((product) => {
            const isSelected = product.id === activeProduct.id;
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => setActiveId(product.id)}
                className={`group text-left p-2 rounded-sm border transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#FAF8F2]/10 border-[#E7DCCB]'
                    : 'bg-[#263527]/50 border-[#FAF8F2]/10 hover:border-[#FAF8F2]/30'
                }`}
              >
                <BrandImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.shortName}
                  className="aspect-[4/3] w-full rounded-[2px]"
                  imgClassName="transition-transform duration-300 group-hover:scale-105"
                />
                <div className="mt-2.5 px-0.5 flex items-center justify-between gap-2">
                  <span className="font-serif text-base text-[#FAF8F2] truncate">
                    {product.shortName}
                  </span>
                  <span className="text-[11px] tabular-nums text-[#E7DCCB]/80 shrink-0">
                    {product.index}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
