import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, ProductItem } from '../data/pingalData';
import { BrandImage } from './BrandImage';

interface ProductCollectionSectionProps {
  onSelectProductToBuy: (product: ProductItem) => void;
}

export function ProductCollectionSection({
  onSelectProductToBuy,
}: ProductCollectionSectionProps) {
  return (
    <section
      id="products"
      aria-labelledby="collection-heading"
      className="bg-[#FAF8F2] border-b border-[#E7DCCB] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-3.5">
            The Collection
          </p>
          <h2
            id="collection-heading"
            className="font-serif text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.08] font-medium text-[#344735]"
          >
            Meet the PINGAL Collection.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#465146]">
            Explore our collection of rich and flavourful nut butters.
          </p>
        </div>

        {/* Uniform Centered 5-Card Showcase Grid */}
        <div className="mt-14 md:mt-16 flex flex-wrap justify-center gap-7 lg:gap-8">
          {PRODUCTS.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group w-full md:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.34rem)] flex flex-col bg-[#F5F0E6] border border-[#E7DCCB] rounded-sm transition-transform duration-200 hover:-translate-y-0.5"
            >
              {/* Product Photograph (uniform 4:3 aspect ratio across all 5 cards) */}
              <div className="p-3 pb-0">
                <BrandImage
                  src={product.image}
                  alt={product.imageAlt}
                  fallbackTitle={product.name}
                  className="aspect-[4/3] w-full rounded-[2px]"
                  imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#654735]">
                  <span className="tabular-nums font-medium">{product.index}</span>
                  <span aria-hidden="true" className="text-[#85866A]">
                    ·
                  </span>
                  <span>{product.categoryLabel}</span>
                </div>

                <h3 className="mt-2.5 font-serif text-[26px] leading-[1.15] font-medium text-[#344735]">
                  {product.name}
                </h3>

                <p className="mt-3 text-sm leading-[1.68] text-[#465146]">
                  {product.description}
                </p>

                {/* Key Ingredients & Net Weight */}
                <dl className="mt-6 pt-5 border-t border-[#E7DCCB] space-y-2.5 text-xs">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4">
                    <dt className="font-medium text-[#654735] shrink-0">Key Ingredient</dt>
                    <dd className="text-[#586058] sm:text-right">
                      {product.ingredientsPlaceholder}
                    </dd>
                  </div>
                  {product.weightPlaceholder && (
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-0.5 sm:gap-4 pt-2 border-t border-[#E7DCCB]/60">
                      <dt className="font-medium text-[#654735] shrink-0">Net Weight</dt>
                      <dd className="text-[#586058] sm:text-right">
                        {product.weightPlaceholder}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Non-ecommerce Contact to Buy CTA */}
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectProductToBuy(product)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium tracking-[0.08em] uppercase bg-[#344735] text-[#FAF8F2] rounded-sm hover:bg-[#263527] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <span>Contact to Buy</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
