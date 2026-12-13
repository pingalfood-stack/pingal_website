import { useEffect, useState } from 'react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import { BRAND_CONFIG, SOCIAL_POSTS, SocialPostItem } from '../data/pingalData';
import { BrandImage } from './BrandImage';

export function SocialGallerySection() {
  const [activePost, setActivePost] = useState<SocialPostItem | null>(null);

  useEffect(() => {
    if (!activePost) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePost(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost]);

  return (
    <section
      aria-labelledby="social-heading"
      className="bg-[#F5F0E6] border-b border-[#E7DCCB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-3.5">
              Instagram · {BRAND_CONFIG.contact.instagramHandle}
            </p>
            <h2
              id="social-heading"
              className="font-serif text-[clamp(2.1rem,3.8vw,3.3rem)] leading-[1.08] font-medium text-[#344735]"
            >
              Follow the PINGAL Journey.
            </h2>
            <p className="mt-3 text-[15px] text-[#465146] max-w-[48ch]">
              Product moments, creamy nut butter textures, whole ingredients, and glimpses from our
              table.
            </p>
          </div>

          <a
            href={BRAND_CONFIG.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-[13px] font-medium tracking-[0.08em] uppercase text-[#344735] border border-[#344735]/35 bg-[#FAF8F2] rounded-sm hover:border-[#344735] hover:bg-[#344735] hover:text-[#FAF8F2] transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Instagram className="w-4 h-4" aria-hidden="true" />
            <span>Follow on Instagram</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 6-Tile Editorial Instagram Grid */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
          {SOCIAL_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className="group relative text-left bg-[#FAF8F2] p-2 border border-[#E7DCCB] rounded-sm overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#344735]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[2px]">
                <BrandImage
                  src={post.image}
                  alt={post.imageAlt}
                  fallbackTitle={post.category}
                  className="w-full h-full"
                  imgClassName={`${post.imagePosition ?? 'object-center'} ${
                    post.aspectFocus ?? ''
                  } transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1D271E]/85 via-[#1D271E]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4 sm:p-5">
                  <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#E7DCCB]">
                    {post.category}
                  </span>
                  <p className="mt-1.5 text-xs sm:text-sm leading-snug text-[#FAF8F2] line-clamp-3">
                    {post.caption}
                  </p>
                </div>
              </div>
              <div className="pt-2.5 px-1 flex items-center justify-between gap-2 text-xs text-[#586058]">
                <span className="truncate font-medium text-[#344735]">{post.category}</span>
                <span className="text-[11px] text-[#85866A] shrink-0">View</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.category}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B231C]/75 backdrop-blur-xs"
          onClick={() => setActivePost(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#FAF8F2] border border-[#E7DCCB] rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E7DCCB]">
              <div className="flex items-center gap-2 text-xs text-[#654735]">
                <span className="font-medium text-[#344735]">
                  {BRAND_CONFIG.contact.instagramHandle}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePost.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close photo preview"
                className="p-2 text-[#465146] hover:text-[#344735] rounded-sm cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <BrandImage
              src={activePost.image}
              alt={activePost.imageAlt}
              fallbackTitle={activePost.category}
              className="aspect-[4/3] w-full"
              imgClassName={activePost.imagePosition ?? 'object-center'}
            />

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm leading-relaxed text-[#465146]">{activePost.caption}</p>
              <a
                href={BRAND_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-medium tracking-[0.08em] uppercase bg-[#344735] text-[#FAF8F2] rounded-sm hover:bg-[#263527] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Instagram</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
