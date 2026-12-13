import { Instagram, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG, NAV_LINKS, PRODUCTS, ProductItem, buildWhatsAppUrl } from '../data/pingalData';

interface FooterProps {
  onSelectProduct: (product: ProductItem) => void;
  onOpenPrivacy: () => void;
}

export function Footer({ onSelectProduct, onOpenPrivacy }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello PINGAL! I would love to know more about your nut butter collection.'
  );

  return (
    <footer className="bg-[#263527] text-[#FAF8F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10 md:pt-20 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-[#FAF8F2]/15">
          {/* Brand Introduction Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-serif text-3xl font-semibold tracking-[0.18em] text-[#FAF8F2]"
            >
              {BRAND_CONFIG.name}
            </a>
            <p className="mt-4 text-sm leading-[1.75] text-[#E7DCCB] max-w-[34ch]">
              Thoughtfully crafted nut butters presented in minimalist glass jars—made for rich
              flavour, honest simplicity, and everyday enjoyment.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.06em] uppercase bg-[#FAF8F2] text-[#263527] rounded-sm hover:bg-[#F5F0E6] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={BRAND_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.06em] uppercase border border-[#FAF8F2]/25 text-[#FAF8F2] rounded-sm hover:border-[#FAF8F2] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#C7BFA9]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7DCCB]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#FAF8F2] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#C7BFA9]">
              Our Collection
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7DCCB]">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left hover:text-[#FAF8F2] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#C7BFA9]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E7DCCB]">
              <li>{BRAND_CONFIG.contact.phone}</li>
              <li className="break-all">{BRAND_CONFIG.contact.email}</li>
              {BRAND_CONFIG.contact.location && <li>{BRAND_CONFIG.contact.location}</li>}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#C7BFA9]">
          <p>© {new Date().getFullYear()} {BRAND_CONFIG.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-[#FAF8F2] underline underline-offset-4 decoration-[#C7BFA9]/50 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <a
              href="#home"
              className="hover:text-[#FAF8F2] transition-colors"
            >
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
