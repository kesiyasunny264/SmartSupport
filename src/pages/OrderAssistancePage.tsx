import { useEffect, useState, type FormEvent } from 'react';
import { SAMPLE_ORDER_IDS, lookupOrderRecord } from '../data/supportData';
import type { OrderRecord, RouteId } from '../types';
import { ActionChip } from '../components/ui/ActionChip';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { PageHeader } from '../components/ui/PageHeader';
import { StatusPill } from '../components/ui/StatusPill';

interface OrderAssistancePageProps {
  initialOrderId: string;
  onNavigate: (route: RouteId) => void;
}

export function OrderAssistancePage({
  initialOrderId,
  onNavigate,
}: OrderAssistancePageProps) {
  const [inputValue, setInputValue] = useState(initialOrderId);
  const [activeOrder, setActiveOrder] = useState<OrderRecord>(() =>
    lookupOrderRecord(initialOrderId)
  );
  const [feedback, setFeedback] = useState(
    'Need to make a change? Select an action below.'
  );

  useEffect(() => {
    setInputValue(initialOrderId);
    const nextOrder = lookupOrderRecord(initialOrderId);
    setActiveOrder(nextOrder);
    setFeedback(`Viewing live status for ${nextOrder.id}.`);
  }, [initialOrderId]);

  const loadOrder = (rawId: string) => {
    const trimmed = rawId.trim();
    if (!trimmed) return;
    const record = lookupOrderRecord(trimmed);
    setInputValue(record.id);
    setActiveOrder(record);
    setFeedback(`Viewing live status for ${record.id}.`);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    loadOrder(inputValue);
  };

  return (
    <main className="flex-1 min-w-0 p-4 md:p-6 lg:p-8 flex flex-col gap-6">
      <PageHeader
        title="Order Assistance"
        description="Enter an order ID to inspect live shipment status, carrier tracking, or initiate a refund or cancellation."
        actions={
          <Button variant="secondary" onClick={() => onNavigate('chat')}>
            <Icon name="chat" className="text-body-lg text-light-primary" />
            <span>Ask AI Assistant</span>
          </Button>
        }
      />

      {/* Order ID Lookup Card */}
      <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-4">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row sm:items-end gap-3"
        >
          <label htmlFor="order-id-input" className="flex-1 min-w-0 flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Order ID
            </span>
            <div className="relative flex items-center">
              <Icon
                name="search"
                className="pointer-events-none absolute left-3.5 text-body-lg text-light-on-surface-variant"
              />
              <input
                id="order-id-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter order ID (e.g. #ORD-84920)"
                className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low pl-10 pr-4 py-2.5 font-mono text-mono-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </div>
          </label>

          <Button type="submit" variant="primary" className="px-5">
            <Icon name="manage_search" className="text-body-lg" />
            <span>Search Order</span>
          </Button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Recent orders:
          </span>
          {SAMPLE_ORDER_IDS.map((orderId) => (
            <ActionChip
              key={orderId}
              label={orderId}
              mono
              active={activeOrder.id === orderId}
              onClick={() => loadOrder(orderId)}
            />
          ))}
        </div>
      </section>

      {/* Order Status Display */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left 8 Cols: Status Progress & Items */}
        <section className="xl:col-span-8 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-6">
          <header className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-outline-variant">
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  {activeOrder.id}
                </h2>
                <StatusPill
                  label={activeOrder.status}
                  tone={activeOrder.statusTone}
                  withDot
                />
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {activeOrder.meta}
              </p>
            </div>

            <div className="flex flex-col sm:items-end">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Estimated Delivery
              </span>
              <span className="font-label text-label-lg text-light-primary">
                {activeOrder.eta}
              </span>
            </div>
          </header>

          {/* 4-Step Shipment Progress */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            {activeOrder.steps.map((step) => {
              const containerClass =
                step.state === 'completed'
                  ? 'border-light-primary bg-light-secondary-container/40'
                  : step.state === 'current'
                    ? 'border-light-primary bg-light-secondary-container'
                    : 'border-light-outline-variant bg-light-surface-container-low';

              const iconClass =
                step.state === 'pending'
                  ? 'text-light-on-surface-variant'
                  : 'text-light-primary';

              const titleClass =
                step.state === 'current'
                  ? 'text-light-primary'
                  : step.state === 'completed'
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant';

              return (
                <div
                  key={step.label}
                  className={`rounded-md border p-3 flex items-center gap-2.5 ${containerClass}`}
                >
                  <Icon
                    name={step.icon}
                    filled={step.state === 'completed'}
                    className={`text-headline-md shrink-0 ${iconClass}`}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className={`font-label text-label-md truncate ${titleClass}`}>
                      {step.label}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                      {step.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Items in Order */}
          <div className="flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Items in this order
            </h3>
            <div className="divide-y divide-light-outline-variant rounded-md border border-light-outline-variant">
              {activeOrder.items.map((item) => (
                <div
                  key={item.sku}
                  className="p-3.5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-light-surface-container text-light-primary">
                      <Icon name={item.icon} className="text-headline-md" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="font-label text-label-lg text-light-on-surface truncate">
                        {item.name}
                      </span>
                      <span className="font-body text-body-sm text-light-on-surface-variant">
                        Qty: {item.qty} · SKU: {item.sku}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-mono-sm text-light-on-surface tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right 4 Cols: Tracking Details & Self-Serve Actions */}
        <aside className="xl:col-span-4 flex flex-col gap-4">
          <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Shipment Details
            </h2>
            <div className="rounded-md bg-light-surface-container-low p-3.5 flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Carrier
                </span>
                <span className="font-label text-label-md text-light-on-surface">
                  {activeOrder.carrier}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Tracking Number
                </span>
                <span className="font-mono text-mono-sm text-light-primary tabular-nums truncate">
                  {activeOrder.tracking}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Destination
                </span>
                <span className="font-body text-body-sm text-light-on-surface">
                  {activeOrder.destination}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-5 shadow-sm flex flex-col gap-3">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Order Actions
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              {feedback}
            </p>
            <div className="flex flex-col gap-2.5">
              <Button
                variant="primary"
                className="w-full"
                onClick={() =>
                  setFeedback(
                    `Prepaid return label and refund request initiated for ${activeOrder.id}.`
                  )
                }
              >
                <Icon name="assignment_return" className="text-body-lg" />
                <span>Request Refund</span>
              </Button>

              <Button
                variant="secondary"
                className="w-full"
                onClick={() =>
                  setFeedback(
                    `Cancellation eligibility checked for ${activeOrder.id}.`
                  )
                }
              >
                <Icon name="cancel" className="text-body-lg text-light-error" />
                <span>Cancel Order</span>
              </Button>
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
