import { useState } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/pingalData';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) {
    return null;
  }

  return (
    <div className="bg-[#344735] text-[#FAF8F2] border-b border-[#263527]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs sm:text-[13px]">
        <div className="w-6 hidden sm:block" aria-hidden="true" />
        <p className="flex items-center justify-center gap-2.5 text-center truncate tracking-wide">
          <span>{BRAND_CONFIG.announcement.text}</span>
          <span aria-hidden="true" className="text-[#85866A] hidden sm:inline">
            ·
          </span>
          <a
            href={BRAND_CONFIG.announcement.secondaryLinkHref}
            className="hidden sm:inline underline underline-offset-4 decoration-[#E7DCCB]/60 hover:decoration-[#FAF8F2] transition-colors whitespace-nowrap shrink-0"
          >
            {BRAND_CONFIG.announcement.secondaryLinkText}
          </a>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="p-1.5 text-[#E7DCCB] hover:text-[#FAF8F2] transition-colors shrink-0 rounded"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
