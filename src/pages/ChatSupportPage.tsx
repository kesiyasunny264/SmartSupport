import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import {
  POPULAR_FAQS,
  QUICK_QUESTIONS,
  SUPPORT_CONTACT,
} from '../data/supportData';
import type { ChatMessage, RouteId } from '../types';
import { ActionChip } from '../components/ui/ActionChip';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';
import { StatusPill } from '../components/ui/StatusPill';

interface ChatSupportPageProps {
  messages: ChatMessage[];
  isLoading: boolean;
  showQuickQuestions: boolean;
  rightPanelRef: RefObject<HTMLElement | null>;
  onSendMessage: (text: string) => void;
  onRetryMessage: (messageId: string, text: string) => void;
  onClearChat: () => void;
  onEscalate: () => void;
  onOpenOrder: (orderId: string) => void;
  onNavigate: (route: RouteId) => void;
}

export function ChatSupportPage({
  messages,
  isLoading,
  showQuickQuestions,
  rightPanelRef,
  onSendMessage,
  onRetryMessage,
  onClearChat,
  onEscalate,
  onOpenOrder,
  onNavigate,
}: ChatSupportPageProps) {
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const previousCountRef = useRef(messages.length);

  useEffect(() => {
    if (messages.length !== previousCountRef.current || isLoading) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
      previousCountRef.current = messages.length;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || isLoading) return;
    onSendMessage(trimmed);
    setDraft('');
  };

  return (
    <div className="flex-1 min-w-0 grid grid-cols-1 xl:grid-cols-12 min-h-screen">
      {/* Main Chat Area (8 cols on xl) */}
      <main className="xl:col-span-8 flex flex-col min-w-0 bg-light-surface p-4 md:p-6 gap-4">
        <section className="flex-1 flex flex-col rounded-lg border border-light-outline-variant bg-light-surface-container-lowest shadow-sm overflow-hidden">
          {/* Chat Header */}
          <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-light-outline-variant bg-light-surface-container-lowest">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-light-primary text-light-on-primary shadow-sm">
                <Icon name="smart_toy" filled className="text-headline-md" />
              </div>
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center gap-2.5">
                  <h1 className="font-headline text-headline-sm text-light-on-surface">
                    SmartSupport AI
                  </h1>
                  <StatusPill label="Online" tone="success" withDot />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Instant order tracking, refunds &amp; policy answers · Avg. reply &lt; 5s
                </p>
              </div>
            </div>

            <Button variant="secondary" size="sm" onClick={onClearChat}>
              <Icon name="delete_sweep" className="text-body-lg text-light-on-surface-variant" />
              <span>Clear conversation</span>
            </Button>
          </header>

          {/* Chat Message Stream */}
          <div className="flex-1 flex flex-col gap-5 p-5 bg-light-surface-container-low/50 overflow-y-auto max-h-[68vh] xl:max-h-[calc(100vh-270px)]">
            {messages.map((message) =>
              message.sender === 'user' ? (
                <div
                  key={message.id}
                  className="flex items-start justify-end gap-3 self-end max-w-xl"
                >
                  <div className="flex flex-col items-end gap-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {message.timestamp}
                      </span>
                      <span className="font-label text-label-md text-light-on-surface">
                        You
                      </span>
                    </div>
                    <div className="rounded-lg rounded-tr-sm bg-light-primary px-4 py-3 text-light-on-primary shadow-sm">
                      <p className="font-body text-body-md text-pretty">{message.text}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div key={message.id} className="flex items-start gap-3 max-w-2xl">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary mt-0.5">
                    <Icon name="support_agent" className="text-body-lg" />
                  </div>
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-label text-label-md text-light-on-surface">
                        SmartSupport
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {message.timestamp}
                      </span>
                    </div>

                    <div
                      className={`rounded-lg rounded-tl-sm border p-4 shadow-sm flex flex-col gap-3 ${
                        message.isError
                          ? 'border-light-error/40 bg-light-error-container/40'
                          : 'border-light-outline-variant bg-light-surface-container-lowest'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {message.isError && (
                          <Icon
                            name="error"
                            className="text-body-lg text-light-error mt-0.5 shrink-0"
                          />
                        )}
                        <p
                          className={`font-body text-body-md text-pretty whitespace-pre-wrap ${
                            message.isError
                              ? 'text-light-on-error-container'
                              : 'text-light-on-surface'
                          }`}
                        >
                          {message.text}
                        </p>
                      </div>

                      {message.isError && message.retryText && (
                        <div className="flex items-center">
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled={isLoading}
                            onClick={() =>
                              onRetryMessage(message.id, message.retryText!)
                            }
                          >
                            <Icon name="refresh" className="text-body-lg" />
                            <span>Retry</span>
                          </Button>
                        </div>
                      )}

                      {message.orderCard && (
                        <button
                          type="button"
                          onClick={() => onOpenOrder(message.orderCard!.orderId)}
                          className="w-full text-left rounded-md border border-light-outline-variant bg-light-surface-container-low p-3 flex flex-wrap items-center justify-between gap-3 transition-colors duration-state-change hover:border-light-primary cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon
                              name="local_shipping"
                              className="text-headline-md text-light-primary"
                            />
                            <div className="flex flex-col">
                              <span className="font-label text-label-md text-light-on-surface">
                                {message.orderCard.carrierLine}
                              </span>
                              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                                {message.orderCard.trackingNumber}
                              </span>
                            </div>
                          </div>
                          <StatusPill
                            label={message.orderCard.badgeLabel}
                            tone={message.orderCard.badgeTone ?? 'success'}
                          />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            )}

            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 max-w-2xl"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-light-primary text-light-on-primary mt-0.5">
                  <Icon name="support_agent" className="text-body-lg" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-light-on-surface">
                    SmartSupport
                  </span>
                  <div className="rounded-lg rounded-tl-sm border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 shadow-sm flex items-center gap-2.5">
                    <span
                      className="inline-flex items-center gap-1"
                      aria-hidden="true"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-light-primary animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-light-primary animate-bounce [animation-delay:120ms]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-light-primary animate-bounce [animation-delay:240ms]" />
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      Thinking...
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions + Composer Footer */}
          <footer className="border-t border-light-outline-variant bg-light-surface-container-lowest p-4 flex flex-col gap-3">
            {showQuickQuestions && (
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Quick questions
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {QUICK_QUESTIONS.map((question) => (
                    <ActionChip
                      key={question}
                      label={question}
                      disabled={isLoading}
                      onClick={() => onSendMessage(question)}
                    />
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <label htmlFor="chat-input" className="sr-only">
                  Type your support message
                </label>
                <input
                  id="chat-input"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Ask about an order, refund, cancellation, or policy..."
                  className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:bg-light-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-light-primary/20"
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                disabled={isLoading || !draft.trim()}
              >
                <span>{isLoading ? 'Sending...' : 'Send'}</span>
                <Icon name="send" className="text-body-lg" />
              </Button>
            </form>
          </footer>
        </section>
      </main>

      {/* Right Panel: Popular FAQs & Support Information (4 cols on xl) */}
      <aside
        ref={rightPanelRef}
        className="xl:col-span-4 border-t xl:border-t-0 xl:border-l border-light-outline-variant bg-light-surface-container-lowest p-4 md:p-6 flex flex-col gap-6"
      >
        {/* Popular FAQs */}
        <section id="faqs-section" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-headline text-headline-sm text-light-on-surface">
              Popular FAQs
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('faqs')}
              className="font-label text-label-sm text-light-primary hover:underline cursor-pointer"
            >
              {POPULAR_FAQS.length} articles
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {POPULAR_FAQS.map((faq) => (
              <button
                key={faq.title}
                type="button"
                disabled={isLoading}
                onClick={() => onSendMessage(faq.question)}
                className="w-full text-left rounded-md border border-light-outline-variant bg-light-surface-container-lowest p-3.5 transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-label text-label-lg text-light-on-surface">
                    {faq.title}
                  </h3>
                  <Icon
                    name="chevron_right"
                    className="text-body-lg text-light-on-surface-variant shrink-0"
                  />
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {faq.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* Support Information */}
        <section id="order-assistance" className="flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm text-light-on-surface">
            Support Information
          </h2>

          <div className="rounded-lg border border-light-outline-variant bg-light-surface-container-low p-4 flex flex-col gap-3.5">
            <div className="flex items-start gap-3">
              <Icon name="schedule" className="text-headline-md text-light-primary mt-0.5" />
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-on-surface">
                  Live Support Hours
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {SUPPORT_CONTACT.hours}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="mail" className="text-headline-md text-light-primary mt-0.5" />
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-on-surface">
                  Email Support
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  {SUPPORT_CONTACT.email}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Icon name="call" className="text-headline-md text-light-primary mt-0.5" />
              <div className="flex flex-col">
                <span className="font-label text-label-md text-light-on-surface">
                  Order Hotline
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {SUPPORT_CONTACT.phone}
                </span>
              </div>
            </div>
          </div>

          {/* Human Escalation Action Card */}
          <article className="rounded-lg border border-light-outline-variant bg-light-surface-container-lowest p-4 shadow-sm flex flex-col gap-3">
            <header className="flex flex-col gap-1">
              <h3 className="font-label text-label-lg text-light-on-surface">
                Need a human specialist?
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Escalate your conversation with full order context attached.
              </p>
            </header>
            <footer className="flex items-center">
              <Button variant="outline-primary" size="sm" onClick={onEscalate}>
                <Icon name="headset_mic" className="text-body-lg" />
                <span>Connect to agent</span>
              </Button>
            </footer>
          </article>
        </section>
      </aside>
    </div>
  );
}
