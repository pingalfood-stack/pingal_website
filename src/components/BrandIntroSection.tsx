import { motion } from 'motion/react';
import { PRODUCTS } from '../data/pingalData';
import { BrandImage } from './BrandImage';

export function BrandIntroSection() {
  const almondJar = PRODUCTS[1];
  const pistachioJar = PRODUCTS[3];

  return (
    <section
      aria-labelledby="brand-intro-heading"
      className="bg-[#F5F0E6] border-b border-[#E7DCCB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Copy Side */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-4">
              The PINGAL Philosophy
            </p>

            <h2
              id="brand-intro-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.1] font-medium text-[#344735]"
            >
              Not Just Butter. A Little Jar of Goodness.
            </h2>

            <div className="mt-7 space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#465146] max-w-[56ch]">
              <p>
                PINGAL is devoted entirely to the craft of nut-based spreads—focusing on honest
                textures, clean presentation, and flavours that let each nut speak clearly for
                itself.
              </p>
              <p>
                From the comforting familiarity of roasted peanuts to the unmistakable aroma of
                pistachios and the quiet warmth of walnuts, every jar is created with a consistent
                dedication to taste and quality. Packed in clear glass jars finished with matte
                black lids and understated cream labels, PINGAL brings warmth and simplicity to the
                everyday table.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E7DCCB] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="font-serif text-2xl font-medium text-[#344735] tabular-nums">05</p>
                <p className="mt-1 text-xs text-[#586058]">Distinct nut butter varieties</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-medium text-[#344735]">Glass Jars</p>
                <p className="mt-1 text-xs text-[#586058]">Minimal cream labels &amp; black lids</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-medium text-[#344735]">Direct</p>
                <p className="mt-1 text-xs text-[#586058]">Personal assistance on every enquiry</p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Photography Split Side */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch"
          >
            <div className="flex flex-col bg-[#FAF8F2] p-2.5 border border-[#E7DCCB] rounded-sm">
              <BrandImage
                src={almondJar.image}
                alt={almondJar.imageAlt}
                fallbackTitle={almondJar.name}
                className="aspect-[4/3] sm:aspect-auto sm:flex-1 min-h-[240px] rounded-[2px]"
                imgClassName="transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#586058]">
                <span className="font-medium text-[#344735]">{almondJar.name}</span>
                <span>Velvety &amp; warm</span>
              </div>
            </div>

            <div className="flex flex-col bg-[#FAF8F2] p-2.5 border border-[#E7DCCB] rounded-sm sm:mt-8">
              <BrandImage
                src={pistachioJar.image}
                alt={pistachioJar.imageAlt}
                fallbackTitle={pistachioJar.name}
                className="aspect-[4/3] sm:aspect-auto sm:flex-1 min-h-[240px] rounded-[2px]"
                imgClassName="transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#586058]">
                <span className="font-medium text-[#344735]">{pistachioJar.name}</span>
                <span>Fragrant &amp; lush</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
