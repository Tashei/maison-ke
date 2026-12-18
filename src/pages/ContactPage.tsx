import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Clock, Mail, AlertCircle } from 'lucide-react';
import { CONTACT_FAQS, ContactFaqItem } from '../data/policies';

type EnquiryTopic = 'Sizing Help' | 'Order Support' | 'Trade Enquiries' | 'Complaints';

const TOPICS: { id: EnquiryTopic; description: string; placeholder: string }[] = [
  {
    id: 'Sizing Help',
    description: 'Questions on chest/waist ease, Custom Studio measurements, or RTW fit.',
    placeholder: 'e.g. Unsure whether to select M or Custom for the Ivory Heritage Sherwani.',
  },
  {
    id: 'Order Support',
    description: 'Estimated dispatch windows, atelier pickup, or demo order references.',
    placeholder: 'e.g. Checking estimated timeline for demo order MKE-ORD-2026-1042.',
  },
  {
    id: 'Trade Enquiries',
    description: 'Boutique stockist onboarding, mixed size runs, and sample assortments.',
    placeholder: 'e.g. Requesting seasonal lookbook and MOQ details for a boutique.',
  },
  {
    id: 'Complaints',
    description: 'Service feedback, workmanship concerns, or accessibility barriers.',
    placeholder: 'e.g. Reporting a sizing discrepancy or accessibility issue on the demo site.',
  },
];

const FAQ_CATEGORIES: ContactFaqItem['category'][] = [
  'Sizing',
  'Delivery',
  'Custom Orders',
  'Returns',
  'Trade Quantities',
];

export const ContactPage: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<EnquiryTopic>('Sizing Help');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [reference, setReference] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedSummary, setSubmittedSummary] = useState<{
    topic: EnquiryTopic;
    name: string;
    email: string;
    reference: string;
  } | null>(null);

  const [activeFaqCategory, setActiveFaqCategory] = useState<
    ContactFaqItem['category'] | 'All'
  >('All');
  const [openFaqId, setOpenFaqId] = useState<string | null>(CONTACT_FAQS[0].id);

  const currentTopicMeta = TOPICS.find((t) => t.id === selectedTopic)!;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter a fictional name to test the form.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid sample email address (e.g. alex@example.com).';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters describing your sample enquiry.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmittedSummary({
      topic: selectedTopic,
      name: name.trim(),
      email: email.trim(),
      reference: reference.trim(),
    });
    setName('');
    setEmail('');
    setReference('');
    setMessage('');
  };

  const filteredFaqs =
    activeFaqCategory === 'All'
      ? CONTACT_FAQS
      : CONTACT_FAQS.filter((item) => item.category === activeFaqCategory);

  return (
    <div className="bg-[var(--ivory)] min-h-screen">
      {/* Header */}
      <section className="hairline-b bg-[var(--parchment)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <span className="inline-block border border-[var(--hairline-strong)] bg-[var(--ivory)] px-3 py-1 text-xs font-medium text-[var(--burgundy)] mb-4">
            Academic Demo — No Real Messages Transmitted
          </span>
          <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)]">
            Contact &amp; Client Concierge
          </h1>
          <p className="mt-3 text-[var(--ink-muted)] max-w-[66ch]">
            Select an enquiry route below to test our client support workflow, or review categorised answers on sizing, delivery estimates, and trade quantities.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Demo Concierge Info */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[var(--hairline)] bg-[#FBF8F3] p-6 space-y-5">
              <h2 className="font-display text-2xl text-[var(--ink)]">
                Proposed Studio Desk
              </h2>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[var(--gold)] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[var(--ink-subtle)]">
                    Sample Business Email
                  </p>
                  <p className="text-sm font-medium text-[var(--ink)] mt-0.5">
                    studio-demo@maison-ke.example
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[var(--gold)] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[var(--ink-subtle)]">
                    Proposed Service Hours
                  </p>
                  <p className="text-sm text-[var(--ink)] mt-0.5 tabular-nums">
                    Mon–Sat, 10:00–19:00 PKT
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] mt-1">
                    Estimated response target: within 1 working day (2 working days for formal complaints).
                  </p>
                </div>
              </div>

              <div className="pt-4 hairline-t text-xs text-[var(--ink-muted)] leading-relaxed">
                <strong className="font-medium text-[var(--ink)]">Privacy Reminder:</strong>{' '}
                This is a student demonstration. Please use fictional names and sample email addresses—no real phone numbers, street addresses, or personal data are collected.
              </div>
            </div>

            <div className="border border-[var(--hairline)] bg-[var(--parchment)] p-6">
              <h3 className="font-display text-xl text-[var(--ink)]">
                Helpful Shortcuts
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <Link
                    to="/policies/shipping-delivery"
                    className="text-[var(--burgundy)] hover:underline underline-offset-4"
                  >
                    Shipping &amp; Delivery Estimates
                  </Link>
                </li>
                <li>
                  <Link
                    to="/policies/custom-order"
                    className="text-[var(--burgundy)] hover:underline underline-offset-4"
                  >
                    Custom Order &amp; Measurement Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/trade"
                    className="text-[var(--burgundy)] hover:underline underline-offset-4"
                  >
                    B2B Trade Quote Builder
                  </Link>
                </li>
              </ul>
            </div>
          </aside>

          {/* Right Column: Topic Tabs & Demo Form */}
          <div className="lg:col-span-8">
            <div className="border border-[var(--hairline)] bg-[#FBF8F3] p-6 sm:p-8">
              <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                Send a Demo Enquiry
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                Choose the topic that best matches your question. Enter fictional details only.
              </p>

              {/* Topic Route Tabs */}
              <div
                className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2"
                role="tablist"
                aria-label="Enquiry topic"
              >
                {TOPICS.map((topic) => {
                  const active = topic.id === selectedTopic;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSelectedTopic(topic.id);
                        setSubmittedSummary(null);
                      }}
                      className={`px-3 py-2.5 text-xs sm:text-sm font-medium border text-left transition-colors ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)]'
                          : 'bg-[var(--ivory)] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--ink)]'
                      }`}
                    >
                      {topic.id}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-xs text-[var(--ink-muted)]">
                {currentTopicMeta.description}
              </p>

              {submittedSummary && (
                <div
                  role="status"
                  className="mt-6 border border-[var(--kraftor-olive)] bg-[var(--ivory)] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[var(--kraftor-olive)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-[var(--ink)]">
                        Demo Enquiry Logged Locally — No Real Message Was Sent
                      </p>
                      <p className="text-sm text-[var(--ink-muted)] mt-1">
                        Topic: <strong>{submittedSummary.topic}</strong> · Sender:{' '}
                        <strong>{submittedSummary.name}</strong> ({submittedSummary.email})
                        {submittedSummary.reference ? ` · Ref: ${submittedSummary.reference}` : ''}.
                      </p>
                      <p className="text-xs text-[var(--ink-subtle)] mt-2">
                        Because this is an academic demonstration, no email or ticket was transmitted to an external server.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[var(--ink)] mb-1.5"
                    >
                      Fictional Name <span className="text-[var(--burgundy)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ayesha Khan (Demo)"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full border border-[var(--hairline-strong)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--ink)]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[var(--burgundy)]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[var(--ink)] mb-1.5"
                    >
                      Sample Email <span className="text-[var(--burgundy)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. sample-client@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full border border-[var(--hairline-strong)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--ink)]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-[var(--burgundy)]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-ref"
                    className="block text-sm font-medium text-[var(--ink)] mb-1.5"
                  >
                    Order or Trade Reference (Optional)
                  </label>
                  <input
                    id="contact-ref"
                    type="text"
                    value={reference}
                    onChange={(e) => setReference(e.target.value)}
                    placeholder="e.g. MKE-ORD-2026-1042 or SKU K-M01"
                    className="w-full border border-[var(--hairline-strong)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--ink)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[var(--ink)] mb-1.5"
                  >
                    Enquiry Details <span className="text-[var(--burgundy)]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={currentTopicMeta.placeholder}
                    aria-invalid={Boolean(errors.message)}
                    className="w-full border border-[var(--hairline-strong)] bg-[var(--ivory)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--ink)]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[var(--burgundy)]">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[var(--ink-subtle)]">
                    Demo validation only — nothing leaves your browser.
                  </p>
                  <button
                    type="submit"
                    className="bg-[var(--ink)] text-[var(--ivory)] px-6 py-3 text-sm font-medium hover:bg-[var(--burgundy)] transition-colors"
                  >
                    Submit Demo Enquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Categorized Accordion FAQs */}
        <section className="mt-16 pt-12 hairline-t">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl text-[var(--ink)]">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                Filter by topic to review sizing, delivery estimates, custom studio rules, returns, and B2B trade quantities.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter FAQs by category">
              {(['All', ...FAQ_CATEGORIES] as const).map((cat) => {
                const active = activeFaqCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveFaqCategory(cat)}
                    className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[var(--ink)] text-[var(--ivory)] border-[var(--ink)]'
                        : 'bg-[#FBF8F3] text-[var(--ink)] border-[var(--hairline)] hover:border-[var(--ink)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)] bg-[#FBF8F3]">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--parchment)] transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-block border border-[var(--hairline-strong)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-muted)]">
                        {faq.category}
                      </span>
                      <span className="text-sm sm:text-base font-medium text-[var(--ink)]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--ink-muted)] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-[var(--ink-muted)] max-w-[72ch]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
