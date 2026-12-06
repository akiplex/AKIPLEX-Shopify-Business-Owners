import React, { useState, useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, MessageCircle, Mail, AlertCircle } from 'lucide-react';
import { BUSINESS_EMAIL, WHATSAPP_NUMBER_DISPLAY } from '../constants/site';

interface AuditModalProps {
  isOpen: boolean;
  initialFocus?: string;
  onClose: () => void;
  onOpenFullContact?: (serviceTitle: string) => void;
}

export const AuditModal: React.FC<AuditModalProps> = ({
  isOpen,
  initialFocus = '',
  onClose,
  onOpenFullContact,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [storeUrl, setStoreUrl] = useState('');
  const [challenge, setChallenge] = useState(initialFocus || 'Low conversion rate / sales');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialFocus) {
      setChallenge(initialFocus);
    }
  }, [initialFocus]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError('Please enter your name and a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/15793029215?text=${encodeURIComponent(
    `Hi Samson, I found you on the AKIPLEX website and I'd like help with my Shopify store.\nStore URL: ${storeUrl || 'Not shared yet'}\nMain focus: ${challenge}`
  )}`;

  const mailtoUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
    `Free Shopify Store Audit Request: ${storeUrl || name || 'New Store'}`
  )}&body=${encodeURIComponent(
    `Hi Samson,\n\nName: ${name}\nEmail: ${email}\nStore URL: ${storeUrl}\nMain Focus: ${challenge}\n\nPlease review my store and share your audit feedback.\n`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audit-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors"
          aria-label="Close audit request modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center space-y-5">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#A3E635]/15 text-[#A3E635] flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 id="audit-modal-title" className="text-2xl font-bold text-[#F8FAFC]">
                Audit Request Received
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Thanks, <strong className="text-[#F8FAFC]">{name}</strong>. I will review{' '}
                <strong className="text-[#A3E635]">{storeUrl || 'your store details'}</strong> and reply to{' '}
                <strong className="text-[#F8FAFC]">{email}</strong> within 2 hours with practical first steps.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener"
                className="flex-1 py-3 px-4 rounded-xl bg-[#34D399]/15 border border-[#34D399]/30 text-[#34D399] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#34D399]/25 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="flex-1 py-3 px-4 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-2 pr-8">
              <div className="text-xs font-semibold text-[#A3E635]">
                Free Shopify Store Audit
              </div>
              <h3 id="audit-modal-title" className="text-2xl font-bold text-[#F8FAFC]">
                Get a Free Store Audit
              </h3>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Share your store URL and main bottleneck. I will personally review your speed, product pages, checkout flow, and SEO, with no obligation.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="audit-name" className="block text-xs font-medium text-[#F8FAFC]">
                    Your Name
                  </label>
                  <input
                    id="audit-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#A3E635] focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="audit-email" className="block text-xs font-medium text-[#F8FAFC]">
                    Email Address
                  </label>
                  <input
                    id="audit-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourstore.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#A3E635] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="audit-url" className="block text-xs font-medium text-[#F8FAFC]">
                  Shopify Store URL
                </label>
                <input
                  id="audit-url"
                  type="text"
                  value={storeUrl}
                  onChange={(e) => setStoreUrl(e.target.value)}
                  placeholder="https://yourstore.com (or 'Launching soon')"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:border-[#A3E635] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="audit-challenge" className="block text-xs font-medium text-[#F8FAFC]">
                  What do you want to improve?
                </label>
                <select
                  id="audit-challenge"
                  value={challenge}
                  onChange={(e) => setChallenge(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] focus:border-[#A3E635] focus:outline-none"
                >
                  <option value="Low conversion rate / sales">Low conversion rate / sales</option>
                  <option value="Shopify Store Design & Redesign">Shopify Store Design &amp; Redesign ($150 to $400)</option>
                  <option value="Product Page Optimization & Buy Now">Product Page Optimization &amp; Buy Now ($50 to $150)</option>
                  <option value="Website Speed Optimization">Website Speed Optimization ($75 to $250)</option>
                  <option value="Payment Gateway Setup & Checkout Fix">Payment Gateway Setup &amp; Checkout Fix ($50 to $200)</option>
                  <option value="Email Marketing & Automation">Email Marketing &amp; Automation ($100 to $300)</option>
                  <option value="SEO & Product Visibility">SEO &amp; Product Visibility ($100 to $350)</option>
                  <option value="Paid Ads Setup">Paid Ads Setup ($100 to $300, ad budget not included)</option>
                </select>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-300 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn-shine w-full py-3.5 px-6 rounded-xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                Request Free Store Audit
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs text-[#CBD5E1]">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 text-[#34D399] hover:underline font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  WhatsApp {WHATSAPP_NUMBER_DISPLAY}
                </a>
                <span aria-hidden="true">·</span>
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-1.5 text-[#F8FAFC] hover:text-[#A3E635] font-medium"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {BUSINESS_EMAIL}
                </a>
              </div>
              {onOpenFullContact && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullContact(challenge);
                  }}
                  className="text-[#A3E635] hover:underline font-medium"
                >
                  Full Project Form →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
