import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  INVESTMENT_BUDGET_OPTIONS,
  OFFICIAL_PAGE_URL,
  PARTNER_EMAIL,
} from '../data/luxoxData';
import { MagneticButton } from './MotionPrimitives';

interface ContactSectionProps {
  selectedTopic?: string | null;
  onClearTopic?: () => void;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  budget: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  city: '',
  budget: INVESTMENT_BUDGET_OPTIONS[0],
};

export function ContactSection({ selectedTopic, onClearTopic }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedTopic) setSubmitted(false);
  }, [selectedTopic]);

  const validate = (data: FormValues) => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (data.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.city.trim()) {
      next.city = 'Please enter your target city.';
    }
    return next;
  };

  const buildSummaryText = () =>
    [
      'LUXOX Franchise Enquiry',
      '-----------------------',
      selectedTopic ? `Topic of Interest: ${selectedTopic}` : null,
      `Full Name: ${values.fullName.trim()}`,
      `Phone Number: ${values.phone.trim()}`,
      `Email Address: ${values.email.trim()}`,
      `City: ${values.city.trim()}`,
      `Investment Budget: ${values.budget}`,
    ]
      .filter(Boolean)
      .join('\n');

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `LUXOX Franchise Enquiry — ${values.city.trim() || 'New Application'}`
    );
    return `mailto:${PARTNER_EMAIL}?subject=${subject}&body=${encodeURIComponent(buildSummaryText())}`;
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#F7F5F0] py-20 text-[#24211E] md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Side */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#A47C52]">
                Franchise Inquiry
              </p>
              <h2 className="text-[clamp(2.25rem,4vw,3.4rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#24211E]">
                Let&apos;s start a{' '}
                <span className="font-serif-accent italic font-normal text-[#A47C52]">
                  conversation.
                </span>
              </h2>
              <p className="mt-5 text-base font-medium leading-[1.7] text-[#5C5650]">
                Fill in your details and target city. We will prepare a ready-to-send
                application draft addressed directly to our partnership desk.
              </p>
            </div>

            <div className="mt-10 space-y-5 border-t border-[#DBD3C6] pt-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#5C5650]">
                  Direct Email
                </p>
                <a
                  href={`mailto:${PARTNER_EMAIL}`}
                  className="mt-1 inline-flex items-center gap-2 text-2xl font-bold text-[#24211E] transition-colors hover:text-[#A47C52]"
                >
                  <span>{PARTNER_EMAIL}</span>
                  <ArrowUpRight className="h-5 w-5 text-[#A47C52]" aria-hidden="true" />
                </a>
              </div>

              <div>
                <a
                  href={OFFICIAL_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A47C52] underline underline-offset-4 transition-colors hover:text-[#24211E]"
                >
                  <span>Official LUXOX Partnership Portal</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side Architectural Form Surface */}
          <div className="border-t-2 border-[#211C19] bg-[#EAE5DC] p-7 md:p-10 lg:col-span-7 lg:p-12">
            {selectedTopic && !submitted && (
              <div className="mb-7 flex items-center justify-between border-b border-[#DBD3C6] pb-4 text-sm">
                <span className="font-semibold text-[#24211E]">
                  Topic: <span className="text-[#A47C52]">{selectedTopic}</span>
                </span>
                {onClearTopic && (
                  <button
                    type="button"
                    onClick={onClearTopic}
                    className="font-semibold text-[#5C5650] underline underline-offset-4 hover:text-[#24211E]"
                  >
                    Clear
                  </button>
                )}
              </div>
            )}

            {!submitted ? (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="lux-input-line">
                    <label
                      htmlFor="lux-name"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#24211E]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="lux-name"
                      type="text"
                      required
                      value={values.fullName}
                      onChange={(e) => handleChange('fullName', e.target.value)}
                      placeholder="Aarav Mehta"
                      className="mt-2 w-full border border-[#DBD3C6] bg-[#F7F5F0] px-4 py-3 text-base font-medium text-[#24211E] placeholder:text-[#77716A] focus:border-[#A47C52] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#9B2C1B]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="lux-input-line">
                    <label
                      htmlFor="lux-phone"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#24211E]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="lux-phone"
                      type="tel"
                      required
                      value={values.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-2 w-full border border-[#DBD3C6] bg-[#F7F5F0] px-4 py-3 text-base font-medium text-[#24211E] placeholder:text-[#77716A] focus:border-[#A47C52] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#9B2C1B]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="lux-input-line">
                    <label
                      htmlFor="lux-email"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#24211E]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="lux-email"
                      type="email"
                      required
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full border border-[#DBD3C6] bg-[#F7F5F0] px-4 py-3 text-base font-medium text-[#24211E] placeholder:text-[#77716A] focus:border-[#A47C52] focus:outline-none"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#9B2C1B]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="lux-input-line">
                    <label
                      htmlFor="lux-city"
                      className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#24211E]"
                    >
                      City *
                    </label>
                    <input
                      id="lux-city"
                      type="text"
                      required
                      value={values.city}
                      onChange={(e) => handleChange('city', e.target.value)}
                      placeholder="Mumbai, Bengaluru, Pune..."
                      className="mt-2 w-full border border-[#DBD3C6] bg-[#F7F5F0] px-4 py-3 text-base font-medium text-[#24211E] placeholder:text-[#77716A] focus:border-[#A47C52] focus:outline-none"
                    />
                    {errors.city && (
                      <p role="alert" className="mt-1.5 text-xs font-semibold text-[#9B2C1B]">
                        {errors.city}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lux-budget"
                    className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#24211E]"
                  >
                    Investment Budget
                  </label>
                  <select
                    id="lux-budget"
                    value={values.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    className="mt-2 w-full border border-[#DBD3C6] bg-[#F7F5F0] px-4 py-3 text-base font-medium text-[#24211E] focus:border-[#A47C52] focus:outline-none"
                  >
                    {INVESTMENT_BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <MagneticButton
                    type="submit"
                    strength={0.2}
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#211C19] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#A47C52] sm:w-auto whitespace-nowrap"
                  >
                    <span>Submit Application</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </MagneticButton>
                  <p className="text-xs font-medium text-[#5C5650]">
                    Prepares an email draft to {PARTNER_EMAIL}.
                  </p>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#211C19] text-[#F7F5F0]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#24211E]">
                    Application Draft Ready
                  </h3>
                </div>

                <p className="text-sm font-medium leading-relaxed text-[#5C5650]">
                  No data is stored on external servers. Open your email client below to
                  send directly to <strong className="text-[#24211E]">{PARTNER_EMAIL}</strong>, or copy the summary.
                </p>

                <pre className="overflow-x-auto rounded-lg border border-[#DBD3C6] bg-[#F7F5F0] p-4 font-sans text-sm leading-relaxed text-[#24211E]">
                  {buildSummaryText()}
                </pre>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoUrl()}
                    className="inline-flex items-center gap-2 rounded-full bg-[#211C19] px-6 py-3 text-sm font-bold text-[#F7F5F0] transition-colors hover:bg-[#A47C52]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-[#24211E] px-6 py-3 text-sm font-bold text-[#24211E] transition-colors hover:bg-[#F7F5F0]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#A47C52]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="ml-2 text-sm font-semibold text-[#5C5650] underline underline-offset-4 hover:text-[#24211E]"
                  >
                    Edit
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
