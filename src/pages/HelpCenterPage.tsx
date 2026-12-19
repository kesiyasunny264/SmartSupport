import { HELP_TOPICS, SUPPORT_CHANNELS } from '../data/supportData';
import type { RouteId } from '../types';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusPill } from '../components/ui/StatusPill';

interface HelpCenterPageProps {
  onNavigate: (route: RouteId) => void;
}

export function HelpCenterPage({ onNavigate }: HelpCenterPageProps) {
  return (
    <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <PageHeader
        title="Help Center"
        description="Customer support channels, operating hours, and common e-commerce help topics."
        actions={
          <Button variant="primary" onClick={() => onNavigate('chat')}>
            <Icon name="chat" className="text-body-lg" />
            <span>Start Live Chat</span>
          </Button>
        }
      />

      {/* Customer Support Information Channels */}
      <section aria-label="Customer Support Information" className="flex flex-col gap-3">
        <h2 className="font-headline text-headline-md text-light-on-surface">
          Customer Support Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {SUPPORT_CHANNELS.map((channel) => (
            <article
              key={channel.id}
              className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-light-secondary-container text-light-primary">
                    <Icon name={channel.icon} className="text-headline-md" />
                  </div>
                  <StatusPill
                    label={channel.badge}
                    tone={channel.badgeTone}
                    withDot={channel.badgeHasDot}
                  />
                </div>
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {channel.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {channel.description}
                </p>
              </div>

              {channel.actionRoute && channel.actionLabel ? (
                <button
                  type="button"
                  onClick={() => onNavigate(channel.actionRoute!)}
                  className="inline-flex items-center gap-1 text-light-primary hover:underline w-fit cursor-pointer"
                >
                  <span className="font-label text-label-md">
                    {channel.actionLabel}
                  </span>
                  <Icon name="arrow_forward" className="text-body-lg" />
                </button>
              ) : (
                <span className="font-mono text-mono-sm text-light-primary tabular-nums">
                  {channel.contactValue}
                </span>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Common Help Topics */}
      <section aria-label="Common Help Topics" className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Common Help Topics
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('faqs')}
            className="inline-flex items-center gap-1 text-light-primary hover:underline cursor-pointer whitespace-nowrap"
          >
            <span className="font-label text-label-md">Browse all FAQs</span>
            <Icon name="arrow_forward" className="text-body-lg" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-stretch">
          {HELP_TOPICS.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => onNavigate(topic.targetRoute)}
              className="h-full text-left rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer flex flex-col justify-between gap-3"
            >
              <div className="flex flex-col gap-2">
                <Icon name={topic.icon} className="text-headline-md text-light-primary" />
                <h3 className="font-headline text-headline-sm text-light-on-surface">
                  {topic.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {topic.description}
                </p>
              </div>
              <span className="font-label text-label-md text-light-primary">
                {topic.linkLabel}
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
