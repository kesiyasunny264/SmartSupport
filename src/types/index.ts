export type RouteId =
  | 'dashboard'
  | 'chat'
  | 'faqs'
  | 'orders'
  | 'help-center'
  | 'settings';

export type StatusTone = 'success' | 'warning' | 'neutral' | 'error';

export interface NavItemConfig {
  id: RouteId;
  label: string;
  icon: string;
  hasLiveDot?: boolean;
}

export interface OrderContextCard {
  orderId: string;
  statusLabel: string;
  carrierLine: string;
  trackingNumber: string;
  badgeLabel: string;
  badgeTone?: StatusTone;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  orderCard?: OrderContextCard;
  isError?: boolean;
  retryText?: string;
}

export interface PopularFaqItem {
  title: string;
  description: string;
  question: string;
}

export interface FaqArticle {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export type FaqCategoryId = 'orders' | 'refunds' | 'payments' | 'delivery';

export interface FaqCategory {
  id: FaqCategoryId;
  title: string;
  icon: string;
  articles: FaqArticle[];
}

export interface OrderStep {
  label: string;
  timestamp: string;
  icon: string;
  state: 'completed' | 'current' | 'pending';
}

export interface OrderItem {
  name: string;
  qty: number;
  sku: string;
  price: string;
  icon: string;
}

export interface OrderRecord {
  id: string;
  status: string;
  statusTone: StatusTone;
  meta: string;
  eta: string;
  carrier: string;
  tracking: string;
  destination: string;
  steps: OrderStep[];
  items: OrderItem[];
}

export interface KpiStat {
  id: string;
  label: string;
  value: string;
  badge: string;
  badgeTone: StatusTone;
  icon: string;
  iconClass: string;
}

export interface RecentConversation {
  id: string;
  initials: string;
  customer: string;
  orderId: string;
  topic: string;
  status: string;
  statusTone: StatusTone;
  updated: string;
}

export interface QueryTopicShare {
  label: string;
  percent: number;
  barColorClass: string;
  widthClass: string;
}

export interface SupportChannel {
  id: string;
  icon: string;
  badge: string;
  badgeTone: StatusTone;
  badgeHasDot?: boolean;
  title: string;
  description: string;
  actionLabel?: string;
  actionRoute?: RouteId;
  contactValue?: string;
  isMono?: boolean;
}

export interface HelpTopic {
  id: string;
  icon: string;
  title: string;
  description: string;
  linkLabel: string;
  targetRoute: RouteId;
}

export interface AppSettings {
  name: string;
  email: string;
  roleSignature: string;
  emailNotifications: boolean;
  chatNotifications: boolean;
  language: string;
  responseStyle: string;
  showQuickQuestions: boolean;
}
