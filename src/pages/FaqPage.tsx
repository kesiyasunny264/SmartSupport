import { useMemo, useState } from 'react';
import { FAQ_CATEGORIES } from '../data/supportData';
import type { FaqCategoryId, RouteId } from '../types';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { PageHeader } from '../components/ui/PageHeader';

interface FaqPageProps {
  onNavigate: (route: RouteId) => void;
}

type FilterValue = 'all' | FaqCategoryId;

const FILTER_OPTIONS: Array<{ id: FilterValue; label: string }> = [
  { id: 'all', label: 'All Topics' },
  { id: 'orders', label: 'Orders' },
  { id: 'refunds', label: 'Refunds' },
  { id: 'payments', label: 'Payments' },
  { id: 'delivery', label: 'Delivery' },
];

export function FaqPage({ onNavigate }: FaqPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const visibleGroups = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return FAQ_CATEGORIES.filter(
      (cat) => activeFilter === 'all' || cat.id === activeFilter
    )
      .map((cat) => {
        const filteredArticles = query
          ? cat.articles.filter(
              (item) =>
                item.question.toLowerCase().includes(query) ||
                item.answer.toLowerCase().includes(query)
            )
          : cat.articles;
        return { ...cat, articles: filteredArticles };
      })
      .filter((cat) => cat.articles.length > 0);
  }, [activeFilter, searchQuery]);

  const handleReset = () => {
    setSearchQuery('');
    setActiveFilter('all');
  };

  return (
    <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <PageHeader
        title="Frequently Asked Questions"
        description="Clear answers grouped by Orders, Refunds, Payments, and Delivery."
        actions={
          <Button variant="primary" onClick={() => onNavigate('chat')}>
            <Icon name="chat" className="text-body-lg" />
            <span>Ask in Chat Support</span>
          </Button>
        }
      />

      {/* Search + Category Filter Bar */}
      <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Icon
            name="search"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-body-lg text-light-on-surface-variant"
          />
          <label htmlFor="faq-search" className="sr-only">
            Search FAQs
          </label>
          <input
            id="faq-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g. refund, tracking, Klarna)..."
            className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low pl-10 pr-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTER_OPTIONS.map((option) => {
            const isActive = option.id === activeFilter;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`rounded-full px-3.5 py-1.5 whitespace-nowrap transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                }`}
              >
                <span className="font-label text-label-md">{option.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Grouped FAQ Sections (2x2 Grid on Desktop) */}
      {visibleGroups.length > 0 ? (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
          {visibleGroups.map((group) => (
            <section
              key={group.id}
              className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-4"
            >
              <header className="flex items-center justify-between gap-2 pb-3 border-b border-light-outline-variant">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-primary">
                    <Icon name={group.icon} className="text-headline-md" />
                  </div>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {group.title}
                  </h2>
                </div>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {group.articles.length}{' '}
                  {group.articles.length === 1 ? 'article' : 'articles'}
                </span>
              </header>

              <div className="flex flex-col gap-2.5">
                {group.articles.map((article) => (
                  <details
                    key={article.id}
                    open={article.defaultOpen || searchQuery.trim().length > 0}
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-low/60 p-3.5"
                  >
                    <summary className="flex items-center justify-between gap-2 cursor-pointer list-none">
                      <span className="font-label text-label-lg text-light-on-surface">
                        {article.question}
                      </span>
                      <Icon
                        name="expand_more"
                        className="accordion-chevron text-body-lg text-light-on-surface-variant shrink-0 transition-transform duration-state-change"
                      />
                    </summary>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-2 text-pretty">
                      {article.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-10 shadow-sm flex flex-col items-center justify-center text-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-light-surface-container text-light-on-surface-variant">
            <Icon name="search_off" className="text-headline-md" />
          </div>
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            No matching FAQ articles
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant max-w-md">
            Try searching another term like refund, tracking, Klarna, or return policy.
          </p>
          <Button variant="secondary" size="sm" onClick={handleReset}>
            Clear filters
          </Button>
        </section>
      )}
    </main>
  );
}
