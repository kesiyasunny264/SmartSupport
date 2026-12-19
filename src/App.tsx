import { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import {
  DEFAULT_SETTINGS,
  INITIAL_CHAT_MESSAGES,
} from './data/supportData';
import { ChatSupportPage } from './pages/ChatSupportPage';
import { DashboardOverviewPage } from './pages/DashboardOverviewPage';
import { FaqPage } from './pages/FaqPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { OrderAssistancePage } from './pages/OrderAssistancePage';
import { SettingsPage } from './pages/SettingsPage';
import type {
  AppSettings,
  ChatMessage,
  OrderContextCard,
  RouteId,
} from './types';

const SETTINGS_STORAGE_KEY = 'smartsupport_settings_v1';

const ROUTE_TITLES: Record<RouteId, string> = {
  dashboard: 'SmartSupport — Dashboard Overview',
  chat: 'SmartSupport — Chat Support',
  faqs: 'SmartSupport — FAQ',
  orders: 'SmartSupport — Order Assistance',
  'help-center': 'SmartSupport — Help Center',
  settings: 'SmartSupport — Settings',
};

const VALID_ROUTES = new Set<RouteId>([
  'dashboard',
  'chat',
  'faqs',
  'orders',
  'help-center',
  'settings',
]);

interface ChatApiResponse {
  reply?: string;
  orderCard?: OrderContextCard;
  error?: string;
}

function readRouteFromHash(): RouteId {
  const cleaned = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_ROUTES.has(cleaned as RouteId)) {
    return cleaned as RouteId;
  }
  return 'chat';
}

function loadSettings(): AppSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<AppSettings>;
    return { ...DEFAULT_SETTINGS, ...parsed };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function formatCurrentTime(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<RouteId>(readRouteFromHash);
  const [selectedOrderId, setSelectedOrderId] = useState<string>('#ORD-84920');
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const rightPanelRef = useRef<HTMLElement | null>(null);
  const messagesRef = useRef<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const abortControllerRef = useRef<AbortController | null>(null);
  const messageIdCounter = useRef(100);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    document.title = ROUTE_TITLES[activeRoute];
  }, [activeRoute]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveRoute(readRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [settings]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const navigate = useCallback((route: RouteId) => {
    setActiveRoute(route);
    if (window.location.hash !== `#/${route}`) {
      window.location.hash = `#/${route}`;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openOrder = useCallback(
    (orderId: string) => {
      setSelectedOrderId(orderId);
      navigate('orders');
    },
    [navigate]
  );

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const nextId = () => {
    messageIdCounter.current += 1;
    return `msg-${messageIdCounter.current}`;
  };

  const requestAiReply = useCallback(
    async (text: string, historySource: ChatMessage[]) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsChatLoading(true);

      const historyPayload = historySource
        .filter((msg) => !msg.isError)
        .slice(-12)
        .map((msg) => ({
          sender: msg.sender,
          text: msg.text,
        }));

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: text,
            history: historyPayload,
            language: settings.language,
            responseStyle: settings.responseStyle,
          }),
        });

        let data: ChatApiResponse = {};
        try {
          data = (await response.json()) as ChatApiResponse;
        } catch {
          // Non-JSON error response handled below
        }

        if (!response.ok || !data.reply) {
          throw new Error(
            data.error ||
              'Sorry, I could not reach the support assistant right now. Please try again.'
          );
        }

        if (abortControllerRef.current !== controller) return;

        const aiMsg: ChatMessage = {
          id: nextId(),
          sender: 'ai',
          text: data.reply,
          timestamp: formatCurrentTime(),
          orderCard: data.orderCard,
        };
        setMessages((prev) => [...prev, aiMsg]);
      } catch (err) {
        if (controller.signal.aborted) return;

        const errorText =
          err instanceof Error && err.message
            ? err.message
            : 'Sorry, I could not reach the support assistant right now. Please try again.';

        const errorMsg: ChatMessage = {
          id: nextId(),
          sender: 'ai',
          text: errorText,
          timestamp: formatCurrentTime(),
          isError: true,
          retryText: text,
        };
        setMessages((prev) => [...prev, errorMsg]);
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
          setIsChatLoading(false);
        }
      }
    },
    [settings.language, settings.responseStyle]
  );

  const handleSendMessage = useCallback(
    (rawText: string) => {
      const text = rawText.trim();
      if (!text || isChatLoading) return;

      const priorMessages = messagesRef.current;
      const userMsg: ChatMessage = {
        id: nextId(),
        sender: 'user',
        text,
        timestamp: formatCurrentTime(),
      };
      setMessages((prev) => [...prev, userMsg]);
      void requestAiReply(text, priorMessages);
    },
    [isChatLoading, requestAiReply]
  );

  const handleRetryMessage = useCallback(
    (errorMessageId: string, text: string) => {
      if (isChatLoading) return;
      const priorMessages = messagesRef.current.filter(
        (msg) => msg.id !== errorMessageId
      );
      setMessages(priorMessages);
      void requestAiReply(text, priorMessages);
    },
    [isChatLoading, requestAiReply]
  );

  const handleClearChat = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsChatLoading(false);
    setMessages([
      {
        id: nextId(),
        sender: 'ai',
        text: 'Conversation cleared. Welcome back to SmartSupport! Pick a quick question below or ask about an order, refund, or policy.',
        timestamp: formatCurrentTime(),
      },
    ]);
  }, []);

  const handleEscalate = useCallback(() => {
    const escalationMsg: ChatMessage = {
      id: nextId(),
      sender: 'ai',
      text: 'Connecting you with a live support specialist now. Your recent order context has been shared—estimated wait time is under 1 minute.',
      timestamp: formatCurrentTime(),
    };
    setMessages((prev) => [...prev, escalationMsg]);
  }, []);

  const handleJumpToFaqs = useCallback(() => {
    rightPanelRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <AppShell
      activeRoute={activeRoute}
      agentName={settings.name}
      onNavigate={navigate}
      onJumpToFaqs={handleJumpToFaqs}
    >
      {activeRoute === 'chat' && (
        <ChatSupportPage
          messages={messages}
          isLoading={isChatLoading}
          showQuickQuestions={settings.showQuickQuestions}
          rightPanelRef={rightPanelRef}
          onSendMessage={handleSendMessage}
          onRetryMessage={handleRetryMessage}
          onClearChat={handleClearChat}
          onEscalate={handleEscalate}
          onOpenOrder={openOrder}
          onNavigate={navigate}
        />
      )}

      {activeRoute === 'dashboard' && (
        <DashboardOverviewPage onNavigate={navigate} onOpenOrder={openOrder} />
      )}

      {activeRoute === 'faqs' && <FaqPage onNavigate={navigate} />}

      {activeRoute === 'orders' && (
        <OrderAssistancePage
          initialOrderId={selectedOrderId}
          onNavigate={navigate}
        />
      )}

      {activeRoute === 'help-center' && <HelpCenterPage onNavigate={navigate} />}

      {activeRoute === 'settings' && (
        <SettingsPage
          settings={settings}
          onUpdateSettings={updateSettings}
          onNavigate={navigate}
        />
      )}
    </AppShell>
  );
}
