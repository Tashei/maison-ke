import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { FileText, Info, Mail, ShieldCheck } from 'lucide-react';
import { POLICY_DOCUMENTS } from '../data/policies';

export const PoliciesPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const current = POLICY_DOCUMENTS.find((doc) => doc.slug === slug);

  if (!current) {
    return <Navigate to="/policies/shipping-delivery" replace />;
  }

  return (
    <div className="bg-[var(--ivory)] min-h-screen">
      {/* Academic Draft Banner */}
      <div className="bg-[var(--parchment)] hairline-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[var(--burgundy)] shrink-0" aria-hidden="true" />
            <span>
              <strong className="font-medium text-[var(--ink)]">Academic Draft / Student Demo:</strong>{' '}
              These policies are structured prototypes for coursework evaluation and require legal review prior to any commercial launch.
            </span>
          </div>
          <span className="tabular-nums text-[var(--ink-subtle)]">
            Updated {current.lastUpdated}
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4 xl:col-span-3" aria-label="Policy navigation">
            <div className="lg:sticky lg:top-24 border border-[var(--hairline)] bg-[#FBF8F3] p-5">
              <div className="pb-3 mb-3 hairline-b">
                <p className="text-xs font-medium text-[var(--ink-subtle)]">
                  Maison Governance &amp; Care
                </p>
                <h2 className="font-display text-xl text-[var(--ink)] mt-1">
                  Atelier Policies
                </h2>
              </div>

              <nav className="space-y-1">
                {POLICY_DOCUMENTS.map((doc) => {
                  const active = doc.slug === current.slug;
                  return (
                    <Link
                      key={doc.slug}
                      to={`/policies/${doc.slug}`}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between px-3 py-2 text-sm transition-colors ${
                        active
                          ? 'bg-[var(--ink)] text-[var(--ivory)] font-medium'
                          : 'text-[var(--ink-muted)] hover:bg-[var(--parchment)] hover:text-[var(--ink)]'
                      }`}
                    >
                      <span>{doc.shortTitle}</span>
                      <FileText className="w-3.5 h-3.5 opacity-60 shrink-0" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-5 pt-4 hairline-t space-y-1">
                <Link
                  to="/about"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--ink-muted)] hover:bg-[var(--parchment)] hover:text-[var(--ink)] transition-colors"
                >
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>About Maison K&amp;E</span>
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--ink-muted)] hover:bg-[var(--parchment)] hover:text-[var(--ink)] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Contact &amp; FAQs</span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Policy Content Reader */}
          <article className="lg:col-span-8 xl:col-span-9">
            <header className="pb-8 hairline-b">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-block border border-[var(--hairline-strong)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink)]">
                  {current.category}
                </span>
                <span className="inline-block bg-[var(--parchment)] border border-[var(--hairline)] px-2.5 py-0.5 text-xs text-[var(--burgundy)] font-medium">
                  {current.statusBadge}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl text-[var(--ink)]">
                {current.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-[var(--ink-muted)] max-w-[70ch] leading-relaxed">
                {current.summary}
              </p>
            </header>

            <div className="mt-8 space-y-10 max-w-[72ch]">
              {current.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] leading-[1.7] text-[var(--ink-muted)]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-3 space-y-2 border-l-2 border-[var(--gold)] pl-4">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="text-[15px] leading-[1.65] text-[var(--ink)]"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.callout && (
                    <div className="mt-4 border border-[var(--hairline-strong)] bg-[var(--parchment)] p-4">
                      <p className="text-sm font-medium text-[var(--burgundy)]">
                        {section.callout.title}
                      </p>
                      <p className="text-sm text-[var(--ink-muted)] mt-1">
                        {section.callout.body}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            <footer className="mt-14 pt-6 hairline-t flex flex-wrap items-center justify-between gap-4 max-w-[72ch]">
              <p className="text-sm text-[var(--ink-muted)]">
                Need clarification on sizing, custom lead times, or trade orders?
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--ivory)] transition-colors"
              >
                Open Contact &amp; FAQs
              </Link>
            </footer>
          </article>
        </div>
      </div>
    </div>
  );
};
