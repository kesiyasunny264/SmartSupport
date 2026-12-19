import {
  DASHBOARD_KPIS,
  RECENT_CONVERSATIONS,
  TOP_QUERY_TOPICS,
} from '../data/supportData';
import type { RouteId } from '../types';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusPill } from '../components/ui/StatusPill';

interface DashboardOverviewPageProps {
  onNavigate: (route: RouteId) => void;
  onOpenOrder: (orderId: string) => void;
}

export function DashboardOverviewPage({
  onNavigate,
  onOpenOrder,
}: DashboardOverviewPageProps) {
  return (
    <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <PageHeader
        title="Dashboard Overview"
        description="Live e-commerce support volume, AI resolution performance, and recent customer conversations."
        actions={
          <>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-1.5 text-light-on-surface-variant whitespace-nowrap">
              <Icon name="calendar_today" className="text-body-lg" />
              <span className="font-label text-label-md">Last 30 days</span>
            </span>
            <Button variant="primary" onClick={() => onNavigate('chat')}>
              <Icon name="chat" className="text-body-lg" />
              <span>Open Chat Support</span>
            </Button>
          </>
        }
      />

      {/* KPI Metric Cards */}
      <section
        aria-label="Support KPIs"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
      >
        {DASHBOARD_KPIS.map((stat) => (
          <article
            key={stat.id}
            className="h-full rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col justify-between gap-3"
          >
            <header className="flex items-center justify-between gap-2">
              <h2 className="font-label text-label-md text-light-on-surface-variant">
                {stat.label}
              </h2>
              <Icon name={stat.icon} className={`text-headline-md ${stat.iconClass}`} />
            </header>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-headline text-display-lg text-light-on-surface tabular-nums">
                {stat.value}
              </p>
              <StatusPill label={stat.badge} tone={stat.badgeTone} />
            </div>
          </article>
        ))}
      </section>

      {/* Recent Conversations + Top Query Topics */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Recent Conversations Table Card */}
        <section className="xl:col-span-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm overflow-hidden">
          <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-light-outline-variant">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Recent Conversations
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Latest customer inquiries handled by SmartSupport AI and specialists.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('chat')}
              className="inline-flex items-center gap-1 text-light-primary hover:underline cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-md">View live chat</span>
              <Icon name="arrow_forward" className="text-body-lg" />
            </button>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low">
                  <th className="px-5 py-3 font-label text-label-md text-light-on-surface-variant">
                    Customer
                  </th>
                  <th className="px-4 py-3 font-label text-label-md text-light-on-surface-variant">
                    Order ID
                  </th>
                  <th className="px-4 py-3 font-label text-label-md text-light-on-surface-variant">
                    Query Topic
                  </th>
                  <th className="px-4 py-3 font-label text-label-md text-light-on-surface-variant">
                    Status
                  </th>
                  <th className="px-5 py-3 text-right font-label text-label-md text-light-on-surface-variant">
                    Updated
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {RECENT_CONVERSATIONS.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-light-surface-container-low/60 transition-colors duration-state-change"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container">
                          <span className="font-label text-label-sm">
                            {row.initials}
                          </span>
                        </span>
                        <span className="font-label text-label-lg text-light-on-surface whitespace-nowrap">
                          {row.customer}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenOrder(row.orderId)}
                        className="font-mono text-mono-sm text-light-primary tabular-nums hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {row.orderId}
                      </button>
                    </td>
                    <td className="px-4 py-3.5 font-body text-body-md text-light-on-surface whitespace-nowrap">
                      {row.topic}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill label={row.status} tone={row.statusTone} />
                    </td>
                    <td className="px-5 py-3.5 text-right font-body text-body-sm text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {row.updated}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Top Query Topics Card */}
        <section className="xl:col-span-4 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-4">
          <header className="flex flex-col gap-0.5">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Top Query Topics
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Share of incoming e-commerce requests
            </p>
          </header>

          <div className="flex flex-col gap-3.5">
            {TOP_QUERY_TOPICS.map((topic) => (
              <div key={topic.label} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-light-on-surface">
                    {topic.label}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                    {topic.percent}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-light-surface-container">
                  <div
                    className={`h-2 rounded-full ${topic.widthClass} ${topic.barColorClass}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
