import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Paperclip, Clock, ShieldCheck, RefreshCw } from 'lucide-react';
import { ContactFormData, CompressionResult } from '../types';
import { ImageCompressorTool } from '../components/ImageCompressorTool';
import { SeoHead } from '../components/SeoHead';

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
    serviceCategory: prefilledService || 'Web Architecture',
    budgetRange: '$10k - $25k',
    timeline: 'Within 1 Month',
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

    // Simulate fast server payload processing
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <div className="pt-10 sm:pt-14 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      <SeoHead
        metadata={{
          title: 'Contact Engineering Team | Akiplex Technologies',
          description:
            'Get in touch with Akiplex Technologies senior software architects to discuss your web, mobile, or AI automation project.',
          canonicalUrl: 'https://akiplextechnologies.lovable.app/contact',
          schemaType: 'ContactPage',
        }}
      />

      {/* Header Banner */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-[#A6CF03]/10 text-[#A6CF03] border border-[#A6CF03]/30">
          Get In Touch
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Let’s Build Something Exceptional
        </h1>
        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
          Have a project vision? Send us a message and We will respond in less than 2 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        {/* Left Form (2 Cols) */}
        <div className="lg:col-span-2 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl p-8 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-6">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                Project Inquiry Received!
              </h2>
              <p className="text-xs sm:text-sm text-slate-200 max-w-md mx-auto leading-relaxed">
                Thank you, <strong className="text-[#A6CF03]">{formData.fullName}</strong>. An Akiplex lead engineer has received your submission and will contact you at <strong className="text-white">{formData.email}</strong> within 2 hours.
              </p>

              {formData.attachment && (
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 inline-block text-left">
                  <span className="font-bold text-emerald-400">
                    Attached Asset Compressed WebP:
                  </span>{' '}
                  {formData.attachment.originalFile.name} (Saved {formData.attachment.savingsPercentage}%)
                </div>
              )}

              <div className="pt-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      email: '',
                      company: '',
                      serviceCategory: 'Web Architecture',
                      budgetRange: '$10k - $25k',
                      timeline: 'Within 1 Month',
                      message: '',
                      attachment: null,
                    });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-[#A6CF03] text-black text-xs font-bold hover:bg-[#B8E000] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-200">
                    Full Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                    required
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#A6CF03]"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-200">
                    Email Address <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#A6CF03]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Company Name */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-200">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Nexus Corp"
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#A6CF03]"
                  />
                </div>

                {/* Service Category */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-200">
                    Required Capability
                  </label>
                  <select
                    name="serviceCategory"
                    value={formData.serviceCategory}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#A6CF03]"
                  >
                    <option value="Web Architecture">Custom Web Architecture</option>
                    <option value="AI & LLM Automation">AI & LLM Automation</option>
                    <option value="Mobile App Development">iOS & Android Mobile App</option>
                    <option value="Enterprise CRM & E-Commerce">Enterprise CRM & E-Commerce</option>
                    <option value="Cloud & DevOps">Cloud Infrastructure & DevOps</option>
                    <option value="UI/UX Design">UI/UX Product Design</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Budget Range */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-200">
                    Estimated Budget Range
                  </label>
                  <select
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#A6CF03]"
                  >
                    <option value="< $10k">Under $10,000</option>
                    <option value="$10k - $25k">$10,000 - $25,000</option>
                    <option value="$25k - $50k">$25,000 - $50,000</option>
                    <option value="$50k+">$50,000+</option>
                  </select>
                </div>

                {/* Target Timeline */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-200">
                    Target Delivery Timeline
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#A6CF03]"
                  >
                    <option value="ASAP (2-4 Wks)">ASAP (2-4 Weeks)</option>
                    <option value="Within 1 Month">Within 1 Month</option>
                    <option value="1-3 Months">1 - 3 Months</option>
                    <option value="Flexible">Flexible Schedule</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200">
                  Project Details / Requirements <span className="text-rose-400">*</span>
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your goals, existing stack, users, or technical specs..."
                  required
                  className="w-full py-3 px-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#A6CF03]"
                />
              </div>

              {/* File Attachment & Auto Compression */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Paperclip className="w-4 h-4 text-[#A6CF03]" />
                    Attach Wireframe or Design Mockup
                  </label>

                  {!formData.attachment && !showImageCompressor && (
                    <button
                      type="button"
                      onClick={() => setShowImageCompressor(true)}
                      className="text-xs font-bold text-[#A6CF03] hover:underline"
                    >
                      + Upload & Compress Image
                    </button>
                  )}
                </div>

                {formData.attachment && (
                  <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between">
                    <div className="text-xs">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        Image Attached & WebP Compressed:
                      </span>{' '}
                      <span className="text-slate-700 dark:text-slate-300">
                        {formData.attachment.originalFile.name} ({Math.round(formData.attachment.compressedSize / 1024)} KB)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, attachment: null })}
                      className="text-xs font-bold text-rose-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {showImageCompressor && (
                  <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-300">
                        Automated Image Compressor Tool
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowImageCompressor(false)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        Cancel
                      </button>
                    </div>
                    <ImageCompressorTool
                      compact
                      onCompressed={handleAttachmentCompressed}
                    />
                  </div>
                )}
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-500 font-medium flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-2xl bg-[#A6CF03] hover:bg-[#B8E000] text-black font-extrabold text-xs flex items-center justify-center gap-2 shadow-xl shadow-[#A6CF03]/20 transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-black" />
                    Transmitting Technical Scope...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-black" />
                    Submit Proposal Request To Akiplex
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Direct Contact Info */}
        <div className="space-y-6">
          <div className="p-8 rounded-3xl bg-slate-950 text-white border border-slate-800 space-y-6">
            <h3 className="text-xl font-bold">Direct Channels</h3>

            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#A6CF03]/20 text-[#A6CF03]">
                  <Mail className="w-5 h-5 text-[#A6CF03]" />
                </div>
                <div className="space-y-1">
                  <div className="font-semibold text-slate-400">Email Addresses</div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mr-1.5">Primary:</span>
                    <a href="mailto:akiplextechnologies@gmail.com" className="font-bold text-[#A6CF03] hover:underline">
                      akiplextechnologies@gmail.com
                    </a>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-slate-400 mr-1.5">Secondary:</span>
                    <a href="mailto:samson@hotdeal.space" className="font-semibold text-slate-300 hover:text-[#A6CF03] hover:underline">
                      samson@hotdeal.space
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#A6CF03]/20 text-[#A6CF03]">
                  <Phone className="w-5 h-5 text-[#A6CF03]" />
                </div>
                <div>
                  <div className="font-semibold text-slate-400">Phone Number</div>
                  <a href="tel:+2349036066672" className="font-bold text-white hover:text-[#A6CF03]">
                    +2349036066672
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-400">
              <div className="space-y-2">
                <div className="font-semibold text-slate-300">Socials & Freelance Channels</div>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://www.fiverr.com/akinpelu_segunn"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold hover:bg-emerald-500/20 transition-colors"
                  >
                    Fiverr Profile
                  </a>
                  <a
                    href="https://www.instagram.com/akiplex"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 font-bold hover:bg-purple-500/20 transition-colors"
                  >
                    Instagram @akiplex
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span>Response Time: <strong className="text-emerald-400">&lt; 2 Hours</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>Strict NDA available upon request.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
