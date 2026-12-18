import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { JOURNAL_ARTICLES, getArticleBySlug } from '../data/journal';
import { getProductBySku } from '../data/products';
import { ProductCard } from '../components/ProductCard';

export const JournalPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="font-display text-4xl text-[var(--ink)]">
          Article not found
        </h1>
        <p className="mt-3 text-sm text-[var(--ink-muted)]">
          Explore our latest editorial notes below or return to the storefront.
        </p>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          {JOURNAL_ARTICLES.map((item) => (
            <Link
              key={item.slug}
              to={`/journal/${item.slug}`}
              className="p-4 hairline-all editorial-frame bg-[var(--ivory)] hover:bg-[var(--parchment)]"
            >
              <p className="text-xs text-[var(--ink-muted)]">{item.category}</p>
              <p className="mt-1 font-display text-lg text-[var(--ink)]">{item.title}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const relatedProducts = article.relatedSkus
    .map((sku) => getProductBySku(sku))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const otherArticles = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug);

  return (
    <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[var(--ink-muted)] mb-6">
        <Link to="/" className="hover:text-[var(--ink)]">Home</Link>
        <span className="mx-2">/</span>
        <span>Journal</span>
        <span className="mx-2">/</span>
        <span className="text-[var(--ink)]">{article.category}</span>
      </nav>

      {/* Article Header */}
      <header className="max-w-[68ch]">
        <div className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
          <span>{article.category}</span>
          <span>·</span>
          <span>{article.readTime}</span>
          <span>·</span>
          <span>{article.publishedDate}</span>
        </div>

        <h1 className="mt-3 font-display text-4xl sm:text-5xl text-[var(--ink)] leading-[1.08]">
          {article.title}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
          {article.excerpt}
        </p>
      </header>

      {/* Hero Image */}
      <div className="mt-8 aspect-[16/9] bg-[var(--parchment)] hairline-all editorial-frame overflow-hidden">
        <img
          src={article.heroImage}
          alt={article.heroAlt}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Article Body */}
      <div className="mt-10 max-w-[68ch] space-y-6 text-base text-[var(--ink)] leading-[1.75]">
        {article.body.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* Related Garments */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 pt-12 hairline-t">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)]">
                Featured in this note
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Silhouettes referenced in our atelier guidance.
              </p>
            </div>
            <Link
              to="/custom-studio"
              className="text-xs text-[var(--burgundy)] underline underline-offset-2"
            >
              Open Custom Studio
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* More Journal Articles */}
      <section className="mt-14 pt-12 hairline-t">
        <h2 className="font-display text-2xl sm:text-3xl text-[var(--ink)] mb-6">
          More from the Journal
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {otherArticles.map((other) => (
            <Link
              key={other.slug}
              to={`/journal/${other.slug}`}
              className="group p-6 bg-[var(--parchment)]/45 hairline-all editorial-frame hover:bg-[var(--parchment)] transition-colors"
            >
              <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
                <span>{other.category}</span>
                <span>{other.readTime}</span>
              </div>
              <h3 className="mt-2 font-display text-2xl text-[var(--ink)] group-hover:text-[var(--burgundy)] transition-colors">
                {other.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">
                {other.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
};
