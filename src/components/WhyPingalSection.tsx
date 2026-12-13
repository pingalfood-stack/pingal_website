import { motion } from 'motion/react';
import { Award, Leaf, Sparkles, Sun } from 'lucide-react';
import { BRAND_VALUES, BrandValueItem } from '../data/pingalData';

function ValueIcon({ name }: { name: BrandValueItem['iconName'] }) {
  const iconProps = {
    className: 'w-5 h-5 text-[#344735]',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'leaf':
      return <Leaf {...iconProps} />;
    case 'award':
      return <Award {...iconProps} />;
    case 'sparkles':
      return <Sparkles {...iconProps} />;
    case 'sun':
      return <Sun {...iconProps} />;
  }
}

export function WhyPingalSection() {
  return (
    <section
      id="why-pingal"
      aria-labelledby="why-pingal-heading"
      className="bg-[#FAF8F2] border-b border-[#E7DCCB] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky Editorial Heading Column */}
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-3.5">
              Why PINGAL
            </p>
            <h2
              id="why-pingal-heading"
              className="font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#344735]"
            >
              What Makes PINGAL Special?
            </h2>
            <p className="mt-5 text-[15px] leading-[1.72] text-[#465146] max-w-[38ch]">
              Simple food deserves quiet attention to detail—from the character of every nut to the
              way each jar feels in your kitchen.
            </p>
          </div>

          {/* Four Architectural Brand-Value Blocks */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-7">
            {BRAND_VALUES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="p-7 sm:p-8 bg-[#F5F0E6] border border-[#E7DCCB] rounded-sm flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#FAF8F2] border border-[#E7DCCB] rounded-sm">
                    <ValueIcon name={item.iconName} />
                  </div>
                  <span className="text-xs font-medium tabular-nums text-[#85866A]">
                    {item.index}
                  </span>
                </div>

                <div className="mt-7">
                  <h3 className="font-serif text-2xl font-medium text-[#344735]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#465146]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
