import { motion } from 'motion/react';
import { BRAND_CONFIG, PRODUCTS, STORY_CHAPTERS } from '../data/pingalData';
import { BrandImage } from './BrandImage';

export function OurStorySection() {
  const walnutJar = PRODUCTS[4];

  return (
    <section
      id="story"
      aria-labelledby="our-story-heading"
      className="bg-[#F5F0E6] border-b border-[#E7DCCB] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Storytelling Imagery Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-3.5">
              Our Story
            </p>
            <h2
              id="our-story-heading"
              className="font-serif text-[clamp(2.15rem,3.8vw,3.35rem)] leading-[1.08] font-medium text-[#344735]"
            >
              Every Jar Has a Story.
            </h2>

            <p className="mt-4 text-[15px] leading-[1.7] text-[#465146]">
              Rooted in warmth, simplicity, and a genuine appreciation for honest food. Each chapter
              below is structured so PINGAL’s own story can be updated effortlessly as the brand
              grows.
            </p>

            <div className="mt-8 p-2.5 bg-[#FAF8F2] border border-[#E7DCCB] rounded-sm">
              <BrandImage
                src={BRAND_CONFIG.heroImage.src}
                alt="PINGAL glass jars and creamy nut butter on wooden spoon in morning sunlight"
                fallbackTitle="The PINGAL Story"
                className="aspect-[4/3] w-full rounded-[2px]"
                imgClassName="object-[55%_55%]"
              />
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                <BrandImage
                  src={walnutJar.image}
                  alt={walnutJar.imageAlt}
                  fallbackTitle={walnutJar.name}
                  className="aspect-[4/3] w-full rounded-[2px]"
                />
                <div className="bg-[#F5F0E6] border border-[#E7DCCB] rounded-[2px] p-4 flex flex-col justify-between">
                  <span className="font-serif text-lg text-[#344735] leading-snug">
                    “A little jar of flavour, simplicity and everyday indulgence.”
                  </span>
                  <span className="text-[11px] tracking-[0.1em] uppercase text-[#654735] mt-3">
                    PINGAL
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Four Structured Editable Story Chapters */}
          <div className="lg:col-span-7 divide-y divide-[#E7DCCB] border-y border-[#E7DCCB]">
            {STORY_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-8 sm:py-10 first:pt-2 sm:first:pt-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-serif text-xl text-[#85866A] tabular-nums">
                      {chapter.index}.
                    </span>
                    <h3 className="font-serif text-2xl sm:text-[28px] font-medium text-[#344735]">
                      {chapter.title}
                    </h3>
                  </div>
                  <span className="text-xs text-[#85866A]">{chapter.placeholderLabel}</span>
                </div>

                <p className="mt-4 sm:pl-9 text-[15px] sm:text-base leading-[1.78] text-[#465146] max-w-[58ch]">
                  {chapter.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
