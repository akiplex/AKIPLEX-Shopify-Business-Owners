import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  AlertCircle,
  Paperclip,
  Clock,
  ShieldCheck,
  RefreshCw,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { ContactFormData, CompressionResult } from '../types';
import { SeoHead } from '../components/SeoHead';
import {
  BUSINESS_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_E164,
  WHATSAPP_URL,
} from '../constants/site';

const ImageCompressorTool = lazy(() =>
  import('../components/ImageCompressorTool').then((m) => ({
    default: m.ImageCompressorTool,
  }))
);

interface ContactPageProps {
  prefilledService?: string;
  prefilledEstimate?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  prefilledService = '',
  prefilledEstimate = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    company: '',
    serviceCategory: prefilledService || 'Free Store Audit',
    budgetRange: 'Free Store Audit First',
    timeline: 'Within 2 Weeks',
    message: prefilledEstimate ? `Attached Estimate Scope: ${prefilledEstimate}` : '',
    attachment: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showImageCompressor, setShowImageCompressor] = useState(false);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, serviceCategory: prefilledService }));
    }
    if (prefilledEstimate) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message ? `${prev.message}\n${prefilledEstimate}` : prefilledEstimate,
      }));
    }
  }, [prefilledService, prefilledEstimate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAttachmentCompressed = (res: CompressionResult) => {
    setFormData((prev) => ({ ...prev, attachment: res }));
    setShowImageCompressor(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill in your name, email, and project message.');
      return;
    }

    if (!formData.email.includes('@')) {
      setError('Please provide a valid email address.');
      return;
    }

    setError(null);
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
      <SeoHead
        metadata={{
          title: 'Contact Samson A. | AKIPLEX Technologies',
          description:
            'Book a free Shopify store audit or request a custom Shopify development, CRO, SEO, or automation quote from Samson A.',
          canonicalUrl: 'https://akiplextechnologies.com/contact',
          schemaType: 'ContactPage',
        }}
      />

      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A3E635]">
          Get In Touch
        </p>
        <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] tracking-tight">
          Let’s Grow Your Shopify Store
        </h1>
        <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
          Have a project vision? Send us a message and We will respond in less than 2 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Form (2 Cols) */}
        <div className="lg:col-span-2 rounded-2xl bg-[#121826] border border-white/[0.08] p-6 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-[#34D399]/15 border border-[#34D399]/30 text-[#34D399] flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="font-heading text-2xl font-bold text-[#F8FAFC]">
                Message Received
              </h2>
              <p className="text-sm text-[#CBD5E1] max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#A3E635]">{formData.fullName}</strong>. I have received your request and will reply to{' '}
                <strong className="text-[#F8FAFC]">{formData.email}</strong> within 2 hours.
              </p>

              {formData.attachment && (
                <div className="p-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-xs text-[#CBD5E1] inline-block text-left">
                  <span className="font-semibold text-[#34D399]">
                    Attached Asset Compressed WebP:
                  </span>{' '}
                  {formData.attachment.originalFile.name} (Saved {formData.attachment.savingsPercentage}%)
                </div>
              )}

              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/15793029215?text=${encodeURIComponent(
                    `Hi Samson, I found you on the AKIPLEX website and submitted a project inquiry (${formData.serviceCategory}) from ${formData.fullName}.`
                  )}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#22c35e] text-[#0B0F17] text-xs font-bold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      company: '',
                      serviceCategory: 'Free Store Audit',
                      budgetRange: 'Free Store Audit First',
                      timeline: 'Within 2 Weeks',
                      message: '',
                      attachment: null,
                    });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/[0.1] text-[#F8FAFC] text-xs font-semibold hover:border-white/25 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-fullName" className="block text-xs font-semibold text-[#F8FAFC]">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Jordan Taylor"
                    required
                    className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#A3E635]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#F8FAFC]">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@yourstore.com"
                    required
                    className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#A3E635]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-company" className="block text-xs font-semibold text-[#F8FAFC]">
                    Store Name or URL
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. yourstore.com"
                    className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#A3E635]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[#F8FAFC]">
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    name="serviceCategory"
                    value={formData.serviceCategory}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A3E635]"
                  >
                    <option value="Free Store Audit">Free Shopify Store Audit</option>
                    <option value="Shopify Store Design & Redesign">Shopify Store Design &amp; Redesign ($150 to $400)</option>
                    <option value="Product Page Optimization & Buy Now">Product Page Optimization &amp; Buy Now ($50 to $150)</option>
                    <option value="Website Speed Optimization">Website Speed Optimization ($75 to $250)</option>
                    <option value="Email Marketing & Automation">Email Marketing &amp; Automation ($100 to $300)</option>
                    <option value="Product Reviews & Trust Signals">Product Reviews &amp; Trust Signals ($50 to $150)</option>
                    <option value="SEO & Product Visibility">SEO &amp; Product Visibility ($100 to $350)</option>
                    <option value="Paid Ads Setup">Paid Ads Setup ($100 to $300, ad budget excluded)</option>
                    <option value="Payment Gateway Setup & Checkout Fix">Payment Gateway Setup &amp; Checkout Fix ($50 to $200)</option>
                    <option value="Trending Product Research & Testing">Trending Product Research &amp; Testing ($75 to $250)</option>
                    <option value="Product Upload & Dropshipping Setup">Product Upload &amp; Dropshipping Setup ($50 to $200)</option>
                    <option value="Starter Fix">Starter Fix Package ($100 to $150)</option>
                    <option value="Growth Optimization">Growth Optimization Package ($250 to $450)</option>
                    <option value="Full Store Growth Setup">Full Store Growth Setup ($500 to $900)</option>
                    <option value="Ongoing Growth Management">Ongoing Growth Management ($200 to $500 / month)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="contact-budget" className="block text-xs font-semibold text-[#F8FAFC]">
                    Estimated Budget Range
                  </label>
                  <select
                    id="contact-budget"
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A3E635]"
                  >
                    <option value="Free Store Audit First">Free Audit First / Custom Quote</option>
                    <option value="$50 to $150">$50 to $150 (Single Fix / Optimization)</option>
                    <option value="$150 to $400">$150 to $400 (Store Design / Redesign)</option>
                    <option value="$250 to $450">$250 to $450 (Growth Optimization)</option>
                    <option value="$500 to $900">$500 to $900 (Full Store Growth Setup)</option>
                    <option value="$200 to $500 / month">$200 to $500 / month (Ongoing Growth)</option>
                    <option value="$15 / hour">$15 / hour (Hourly Support)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-timeline" className="block text-xs font-semibold text-[#F8FAFC]">
                    Target Delivery Timeline
                  </label>
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] focus:outline-none focus:border-[#A3E635]"
                  >
                    <option value="ASAP (1 to 2 Weeks)">ASAP (1 to 2 Weeks)</option>
                    <option value="Within 2 Weeks">Within 2 Weeks</option>
                    <option value="Within 1 Month">Within 1 Month</option>
                    <option value="Flexible">Flexible Schedule</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-xs font-semibold text-[#F8FAFC]">
                  Store Goals &amp; Details <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Share your store URL, what is slowing down sales or speed, and what you want to improve..."
                  required
                  className="w-full py-3 px-4 rounded-xl bg-[#0B0F17] border border-white/[0.08] text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#A3E635]"
                />
              </div>

              {/* File Attachment & Auto Compression */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="text-xs font-semibold text-[#F8FAFC] flex items-center gap-1.5">
                    <Paperclip className="w-4 h-4 text-[#A3E635]" />
                    Attach Store Screenshot or Mockup (Optional)
                  </label>

                  {!formData.attachment && !showImageCompressor && (
                    <button
                      type="button"
                      onClick={() => setShowImageCompressor(true)}
                      className="text-xs font-semibold text-[#A3E635] hover:underline"
                    >
                      + Upload &amp; Compress Image
                    </button>
                  )}
                </div>

                {formData.attachment && (
                  <div className="p-3.5 rounded-xl bg-[#34D399]/10 border border-[#34D399]/30 flex items-center justify-between gap-3">
                    <div className="text-xs">
                      <span className="font-semibold text-[#34D399]">
                        Image Attached &amp; WebP Compressed:
                      </span>{' '}
                      <span className="text-[#F8FAFC]">
                        {formData.attachment.originalFile.name} ({Math.round(formData.attachment.compressedSize / 1024)} KB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attachment: null })}
                      className="text-xs font-semibold text-rose-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {showImageCompressor && (
                  <div className="p-4 rounded-2xl bg-[#0B0F17] border border-white/[0.08] space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-[#F8FAFC]">
                        Client Side WebP Image Compressor
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowImageCompressor(false)}
                        className="text-[#CBD5E1] hover:text-[#F8FAFC]"
                      >
                        Cancel
                      </button>
                    </div>
                    <Suspense
                      fallback={
                        <div className="py-6 text-center text-xs text-[#CBD5E1]">
                          Loading WebP compressor...
                        </div>
                      }
                    >
                      <ImageCompressorTool
                        compact
                        onCompressed={handleAttachmentCompressed}
                      />
                    </Suspense>
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-400 font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-shine w-full py-4 px-6 rounded-2xl bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0F17] font-bold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#0B0F17]" />
                    Sending Your Message...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#0B0F17]" />
                    Send Message to Samson A.
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Direct Contact Info */}
        <div className="space-y-6">
          <div className="p-7 rounded-2xl bg-[#121826] text-[#F8FAFC] border border-white/[0.08] space-y-6">
            <h2 className="font-heading text-xl font-bold text-[#F8FAFC]">
              Direct Channels
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#A3E635]/10 border border-[#A3E635]/20 text-[#A3E635] flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="text-xs font-semibold text-[#CBD5E1]">Business Email</div>
                  <div className="truncate">
                    <a
                      href={`mailto:${BUSINESS_EMAIL}`}
                      className="text-xs sm:text-sm font-semibold text-[#A3E635] hover:underline break-all"
                    >
                      {BUSINESS_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#25D366]/15 border border-[#25D366]/25 text-[#25D366] flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#CBD5E1]">Phone &amp; WhatsApp</div>
                  <a
                    href={`tel:${WHATSAPP_NUMBER_E164}`}
                    className="text-sm font-bold text-[#F8FAFC] hover:text-[#A3E635] transition-colors block"
                  >
                    {WHATSAPP_NUMBER_DISPLAY}
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/35 text-xs font-bold text-[#25D366] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat on WhatsApp
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-white/[0.08] space-y-4 text-xs text-[#CBD5E1]">
              <div className="space-y-2">
                <div className="font-semibold text-[#F8FAFC]">Profiles</div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://www.fiverr.com/akinpelu_segunn"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0F17] border border-white/[0.1] text-[#34D399] font-semibold hover:border-[#34D399]/50 transition-colors"
                  >
                    Fiverr Profile
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                  <a
                    href="https://www.instagram.com/akiplex"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0F17] border border-white/[0.1] text-[#F8FAFC] font-semibold hover:border-[#A3E635]/50 transition-colors"
                  >
                    Instagram @akiplex
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#A3E635]" />
                <span>
                  Response Time: <strong className="text-[#F8FAFC]">&lt; 2 Hours</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span>NDA available upon request.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
