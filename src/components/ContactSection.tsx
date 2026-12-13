import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_CONFIG, PRODUCTS, buildWhatsAppUrl } from '../data/pingalData';

interface ContactSectionProps {
  selectedProductName: string;
  onSelectedProductChange: (value: string) => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  product: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  product?: string;
  message?: string;
}

const CONTACT_METHOD_REQUIRED_ERROR =
  'Please provide either a phone number or an email address.';

const PRODUCT_OPTIONS = [
  ...PRODUCTS.map((p) => p.name),
  'Complete PINGAL Collection (All 5 Varieties)',
  'Gifting & Bulk Enquiry',
  'General Brand Enquiry',
];

export function ContactSection({
  selectedProductName,
  onSelectedProductChange,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    product: selectedProductName || PRODUCTS[0].name,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEnquiry, setPreparedEnquiry] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedProductName) {
      setValues((prev) => ({ ...prev, product: selectedProductName }));
      setPreparedEnquiry(null);
    }
  }, [selectedProductName]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = data.name.trim();
    const trimmedPhone = data.phone.trim();
    const trimmedEmail = data.email.trim();
    const trimmedMessage = data.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedPhone && !trimmedEmail) {
      nextErrors.phone = CONTACT_METHOD_REQUIRED_ERROR;
      nextErrors.email = CONTACT_METHOD_REQUIRED_ERROR;
    } else {
      if (trimmedPhone && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
        nextErrors.phone = 'Please enter a valid phone number (7 to 15 digits).';
      }

      if (trimmedEmail && !emailRegex.test(trimmedEmail)) {
        nextErrors.email = 'Please enter a valid email address.';
      }
    }

    if (!data.product) {
      nextErrors.product = 'Please choose a product or enquiry type.';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please add a short message (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field === 'product') {
      onSelectedProductChange(value);
    }
    if (errors[field] || ((field === 'phone' || field === 'email') && (errors.phone || errors.email))) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
        ...(field === 'phone' && prev.email === CONTACT_METHOD_REQUIRED_ERROR
          ? { email: undefined }
          : {}),
        ...(field === 'email' && prev.phone === CONTACT_METHOD_REQUIRED_ERROR
          ? { phone: undefined }
          : {}),
      }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setPreparedEnquiry({ ...values });
  };

  const formatEnquirySummary = (enquiry: FormValues) => {
    const lines = [
      'Hello PINGAL Team,',
      '',
      `Name: ${enquiry.name.trim()}`,
    ];
    if (enquiry.phone.trim()) {
      lines.push(`Phone: ${enquiry.phone.trim()}`);
    }
    if (enquiry.email.trim()) {
      lines.push(`Email: ${enquiry.email.trim()}`);
    }
    lines.push(
      `Product of Interest: ${enquiry.product}`,
      `Message: ${enquiry.message.trim()}`
    );
    return lines.join('\n');
  };

  const handleCopySummary = async () => {
    if (!preparedEnquiry) return;
    try {
      await navigator.clipboard.writeText(formatEnquirySummary(preparedEnquiry));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const quickWhatsAppMessage = `Hello PINGAL! I am interested in ${values.product || 'your nut butter collection'}. Could you share more details on how to purchase?`;
  const quickWhatsAppHref = buildWhatsAppUrl(quickWhatsAppMessage);

  const preparedWhatsAppHref = preparedEnquiry
    ? buildWhatsAppUrl(formatEnquirySummary(preparedEnquiry))
    : quickWhatsAppHref;

  const preparedMailtoHref = preparedEnquiry
    ? `mailto:${BRAND_CONFIG.contact.email}?subject=${encodeURIComponent(
        `PINGAL Enquiry — ${preparedEnquiry.product}`
      )}&body=${encodeURIComponent(formatEnquirySummary(preparedEnquiry))}`
    : `mailto:${BRAND_CONFIG.contact.email}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#FAF8F2] border-b border-[#E7DCCB] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium tracking-[0.12em] text-[#654735] mb-3.5">
            Contact to Buy
          </p>
          <h2
            id="contact-heading"
            className="font-serif text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.08] font-medium text-[#344735]"
          >
            Your Favourite Nut Butter Is Just a Message Away.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.7] text-[#465146]">
            Interested in trying PINGAL? Get in touch with us to know more about our products and
            how to purchase.
          </p>
        </div>

        {/* Two-Column Conversion Layout */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Option 1: Direct WhatsApp & Editable Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 bg-[#344735] text-[#FAF8F2] rounded-sm border border-[#263527]">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#E7DCCB]">
                Direct Purchase Enquiry
              </p>
              <h3 className="mt-2.5 font-serif text-3xl font-medium text-[#FAF8F2]">
                Order on WhatsApp
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-[#E7DCCB]">
                Message us directly to ask about available varieties, jar sizes, gifting, and how to
                place an order with PINGAL.
              </p>

              <div className="mt-6 pt-5 border-t border-[#FAF8F2]/15 text-xs text-[#E7DCCB]/90">
                <span className="text-[#C7BFA9]">Selected interest: </span>
                <span className="font-medium text-[#FAF8F2]">{values.product}</span>
              </div>

              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase bg-[#FAF8F2] text-[#344735] rounded-sm hover:bg-[#F5F0E6] transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>

              {BRAND_CONFIG.contact.whatsappIsPlaceholder && (
                <p className="mt-4 text-xs leading-relaxed text-[#E7DCCB]/80">
                  Configurable placeholder number active ({BRAND_CONFIG.contact.whatsappDisplayPlaceholder}). Replace{' '}
                  <code className="text-[#FAF8F2]">whatsappNumber</code> in{' '}
                  <code className="text-[#FAF8F2]">pingalData.ts</code> with your live WhatsApp
                  Business number.
                </p>
              )}
            </div>

            {/* Business Contact Information */}
            <div className="p-7 sm:p-8 bg-[#F5F0E6] border border-[#E7DCCB] rounded-sm">
              <h3 className="font-serif text-2xl font-medium text-[#344735]">
                Contact Information
              </h3>
              <p className="mt-1.5 text-xs text-[#586058]">
                Reach out directly via phone, WhatsApp, email, or Instagram.
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#654735] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#654735]">Phone / WhatsApp</dt>
                    <dd className="mt-0.5 text-[#222922]">
                      <a
                        href={`tel:${BRAND_CONFIG.contact.phone.replace(/[^\d+]/g, '')}`}
                        className="hover:text-[#344735] underline underline-offset-4 decoration-[#E7DCCB] hover:decoration-[#344735] transition-colors"
                      >
                        {BRAND_CONFIG.contact.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-[#E7DCCB]">
                  <Mail className="w-4 h-4 text-[#654735] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#654735]">Email</dt>
                    <dd className="mt-0.5 text-[#222922] break-all">
                      <a
                        href={`mailto:${BRAND_CONFIG.contact.email}`}
                        className="hover:text-[#344735] underline underline-offset-4 decoration-[#E7DCCB] hover:decoration-[#344735] transition-colors"
                      >
                        {BRAND_CONFIG.contact.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-3 border-t border-[#E7DCCB]">
                  <Instagram className="w-4 h-4 text-[#654735] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-medium text-[#654735]">Instagram</dt>
                    <dd className="mt-0.5 text-[#222922] break-all">
                      <a
                        href={BRAND_CONFIG.contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#344735] underline underline-offset-4 decoration-[#E7DCCB] hover:decoration-[#344735] transition-colors"
                      >
                        {BRAND_CONFIG.contact.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </div>

                {BRAND_CONFIG.contact.location && (
                  <div className="flex items-start gap-3.5 pt-3 border-t border-[#E7DCCB]">
                    <MapPin className="w-4 h-4 text-[#654735] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium text-[#654735]">Location</dt>
                      <dd className="mt-0.5 text-[#222922]">{BRAND_CONFIG.contact.location}</dd>
                    </div>
                  </div>
                )}
              </dl>
            </div>
          </div>

          {/* Option 2: Validated Contact Us / Enquiry Form */}
          <div className="lg:col-span-7 p-7 sm:p-10 bg-[#F5F0E6] border border-[#E7DCCB] rounded-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-6 border-b border-[#E7DCCB]">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#654735]">
                  Enquire Now
                </p>
                <h3 className="mt-1.5 font-serif text-3xl font-medium text-[#344735]">
                  Contact Us
                </h3>
              </div>
              <span className="text-xs text-[#586058]">Phone or email required</span>
            </div>

            {preparedEnquiry ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 space-y-6"
              >
                <div className="p-5 bg-[#FAF8F2] border border-[#344735]/30 rounded-sm">
                  <div className="flex items-start gap-3">
                    <Check
                      className="w-5 h-5 text-[#344735] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-serif text-2xl font-medium text-[#344735]">
                        Your Enquiry Details Are Ready
                      </h4>
                      <p className="mt-1.5 text-sm leading-[1.65] text-[#465146]">
                        Your message has been validated and prepared below—choose WhatsApp, email,
                        or copy to send it directly to PINGAL.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-[#FAF8F2] border border-[#E7DCCB] rounded-sm text-sm text-[#222922] space-y-2">
                  <p>
                    <span className="text-[#654735] font-medium">Name:</span>{' '}
                    {preparedEnquiry.name}
                  </p>
                  {preparedEnquiry.phone.trim() && (
                    <p>
                      <span className="text-[#654735] font-medium">Phone:</span>{' '}
                      {preparedEnquiry.phone.trim()}
                    </p>
                  )}
                  {preparedEnquiry.email.trim() && (
                    <p>
                      <span className="text-[#654735] font-medium">Email:</span>{' '}
                      {preparedEnquiry.email.trim()}
                    </p>
                  )}
                  <p>
                    <span className="text-[#654735] font-medium">Product of Interest:</span>{' '}
                    {preparedEnquiry.product}
                  </p>
                  <p className="pt-2 border-t border-[#E7DCCB] whitespace-pre-line">
                    <span className="text-[#654735] font-medium block mb-1">Message:</span>
                    {preparedEnquiry.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium tracking-[0.06em] uppercase bg-[#344735] text-[#FAF8F2] rounded-sm hover:bg-[#263527] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={preparedMailtoHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-[13px] font-medium tracking-[0.06em] uppercase text-[#344735] border border-[#344735]/35 bg-[#FAF8F2] rounded-sm hover:border-[#344735] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-[13px] font-medium text-[#465146] border border-[#E7DCCB] bg-[#FAF8F2] rounded-sm hover:text-[#344735] hover:border-[#85866A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#344735]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPreparedEnquiry(null)}
                  className="text-xs font-medium text-[#654735] underline underline-offset-4 hover:text-[#344735] cursor-pointer"
                >
                  Edit enquiry details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium tracking-[0.05em] text-[#344735] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-[#FAF8F2] text-[#222922] placeholder:text-[#85866A] border rounded-sm transition-colors ${
                        errors.name
                          ? 'border-[#8B3A2B]'
                          : 'border-[#E7DCCB] focus:border-[#344735]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B3A2B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium tracking-[0.05em] text-[#344735] mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-[#FAF8F2] text-[#222922] placeholder:text-[#85866A] border rounded-sm transition-colors ${
                        errors.phone
                          ? 'border-[#8B3A2B]'
                          : 'border-[#E7DCCB] focus:border-[#344735]'
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B3A2B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium tracking-[0.05em] text-[#344735] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-[#FAF8F2] text-[#222922] placeholder:text-[#85866A] border rounded-sm transition-colors ${
                        errors.email
                          ? 'border-[#8B3A2B]'
                          : 'border-[#E7DCCB] focus:border-[#344735]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B3A2B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Product of Interest */}
                  <div>
                    <label
                      htmlFor="contact-product"
                      className="block text-xs font-medium tracking-[0.05em] text-[#344735] mb-2"
                    >
                      Product of Interest
                    </label>
                    <select
                      id="contact-product"
                      name="product"
                      value={values.product}
                      onChange={(e) => handleChange('product', e.target.value)}
                      aria-invalid={Boolean(errors.product)}
                      aria-describedby={errors.product ? 'contact-product-error' : undefined}
                      className={`w-full px-4 py-3 text-sm bg-[#FAF8F2] text-[#222922] border rounded-sm transition-colors ${
                        errors.product
                          ? 'border-[#8B3A2B]'
                          : 'border-[#E7DCCB] focus:border-[#344735]'
                      }`}
                    >
                      {PRODUCT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.product && (
                      <p
                        id="contact-product-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B3A2B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.product}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium tracking-[0.05em] text-[#344735] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Tell us which PINGAL nut butters you would like to know more about, quantities, or delivery location..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`w-full px-4 py-3 text-sm bg-[#FAF8F2] text-[#222922] placeholder:text-[#85866A] border rounded-sm resize-y transition-colors ${
                      errors.message
                        ? 'border-[#8B3A2B]'
                        : 'border-[#E7DCCB] focus:border-[#344735]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8B3A2B]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[13px] font-medium tracking-[0.08em] uppercase bg-[#344735] text-[#FAF8F2] rounded-sm hover:bg-[#263527] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare Enquiry</span>
                  </button>

                  <p className="text-xs text-[#586058] max-w-[34ch]">
                    Send your prepared enquiry directly via WhatsApp, email, or copy.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
