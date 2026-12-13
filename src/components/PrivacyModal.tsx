import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/pingalData';

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B231C]/75 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FAF8F2] border border-[#E7DCCB] rounded-sm overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7DCCB]">
          <h2 id="privacy-modal-title" className="font-serif text-2xl font-medium text-[#344735]">
            Privacy Policy
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close privacy policy"
            className="p-2 text-[#465146] hover:text-[#344735] rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-4 text-sm leading-[1.7] text-[#465146] max-h-[70vh] overflow-y-auto">
          <p>
            This website is a brand showcase for <strong className="text-[#344735]">{BRAND_CONFIG.name}</strong>. It does not process online payments, store credit card information, or run an automated e-commerce checkout.
          </p>
          <p>
            When you fill in the enquiry form on this site, your details are validated locally in your browser to help you draft a WhatsApp message or email to our team. No form data is stored on a server.
          </p>
          <p>
            If you choose to reach out via WhatsApp or email, any contact details you share are used solely to respond to your product enquiry and assist with your purchase request.
          </p>
          <p className="text-xs text-[#654735] pt-2 border-t border-[#E7DCCB]">
            For any privacy or enquiry questions, please contact us at {BRAND_CONFIG.contact.email}.
          </p>
        </div>

        <div className="px-6 py-4 bg-[#F5F0E6] border-t border-[#E7DCCB] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-medium tracking-[0.08em] uppercase bg-[#344735] text-[#FAF8F2] rounded-sm hover:bg-[#263527] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
