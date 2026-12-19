import type {
  AppSettings,
  ChatMessage,
  FaqCategory,
  HelpTopic,
  KpiStat,
  NavItemConfig,
  OrderRecord,
  PopularFaqItem,
  QueryTopicShare,
  RecentConversation,
  SupportChannel,
} from '../types/index.ts';

export const NAV_ITEMS: NavItemConfig[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'chat', label: 'Chat Support', icon: 'chat', hasLiveDot: true },
  { id: 'faqs', label: 'FAQs', icon: 'quiz' },
  { id: 'orders', label: 'Order Assistance', icon: 'package_2' },
  { id: 'help-center', label: 'Help Center', icon: 'menu_book' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
];

export const DEFAULT_SETTINGS: AppSettings = {
  name: 'Elena Vance',
  email: 'elena.vance@smartsupport.io',
  roleSignature: 'Support Lead — SmartSupport Care Team',
  emailNotifications: true,
  chatNotifications: true,
  language: 'English (US)',
  responseStyle: 'Concise & Direct',
  showQuickQuestions: true,
};

export const SUPPORT_CONTACT = {
  hours: 'Mon–Sun · 8:00 AM – 10:00 PM EST',
  email: 'support@smartsupport.io',
  phone: '+1 (800) 555-0194',
};

export const QUICK_QUESTIONS: string[] = [
  'Where is my order?',
  'How can I request a refund?',
  'What is your return policy?',
  'What payment methods are supported?',
  'How can I cancel my order?',
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'ai',
    timestamp: '10:18 AM',
    text: 'Welcome to SmartSupport! I can check live order status, start a refund or return, explain payment options, or connect you with a specialist. Pick a quick question below or type your message.',
  },
  {
    id: 'msg-2',
    sender: 'user',
    timestamp: '10:19 AM',
    text: 'Where is my order #ORD-84920? I placed it two days ago.',
  },
  {
    id: 'msg-3',
    sender: 'ai',
    timestamp: '10:19 AM',
    text: 'Your order #ORD-84920 is currently in transit via UPS Express and scheduled for delivery tomorrow by 5:00 PM.',
    orderCard: {
      orderId: '#ORD-84920',
      statusLabel: 'In Transit · Newark Hub',
      carrierLine: 'In Transit · Newark Hub',
      trackingNumber: '1Z999AA10123456784',
      badgeLabel: 'On Schedule',
    },
  },
  {
    id: 'msg-4',
    sender: 'user',
    timestamp: '10:20 AM',
    text: "Thanks! And what is your return policy if the sizing doesn't fit?",
  },
  {
    id: 'msg-5',
    sender: 'ai',
    timestamp: '10:20 AM',
    text: 'We offer free 30-day returns on all unworn items with original tags. You can generate a prepaid return label anytime from Order Assistance or right here in chat.',
  },
];

export const POPULAR_FAQS: PopularFaqItem[] = [
  {
    title: '30-Day Return Policy',
    description: 'Free return shipping on unworn items with original tags.',
    question: 'What is your return policy?',
  },
  {
    title: 'Refund Processing Time',
    description: 'Instant store credit or 3–5 business days to your original card.',
    question: 'How can I request a refund?',
  },
  {
    title: 'Order Cancellation Window',
    description: 'Cancel within 60 minutes of checkout before warehouse packing.',
    question: 'How can I cancel my order?',
  },
  {
    title: 'Supported Payment Methods',
    description: 'Visa, Mastercard, Amex, Apple Pay, PayPal, and Klarna.',
    question: 'What payment methods are supported?',
  },
];

export const DASHBOARD_KPIS: KpiStat[] = [
  {
    id: 'total-queries',
    label: 'Total Customer Queries',
    value: '14,820',
    badge: '+12.4%',
    badgeTone: 'success',
    icon: 'forum',
    iconClass: 'text-light-primary',
  },
  {
    id: 'resolved-queries',
    label: 'Resolved Queries',
    value: '13,694',
    badge: '92.4%',
    badgeTone: 'success',
    icon: 'task_alt',
    iconClass: 'text-success',
  },
  {
    id: 'pending-queries',
    label: 'Pending Queries',
    value: '1,126',
    badge: '7.6%',
    badgeTone: 'warning',
    icon: 'pending_actions',
    iconClass: 'text-warning',
  },
  {
    id: 'csat-score',
    label: 'CSAT Score',
    value: '4.86',
    badge: 'of 5.0',
    badgeTone: 'neutral',
    icon: 'thumb_up',
    iconClass: 'text-light-primary',
  },
];

export const RECENT_CONVERSATIONS: RecentConversation[] = [
  {
    id: 'conv-1',
    initials: 'MP',
    customer: 'Maya Patel',
    orderId: '#ORD-84920',
    topic: 'Where is my order?',
    status: 'Resolved',
    statusTone: 'success',
    updated: '2m ago',
  },
  {
    id: 'conv-2',
    initials: 'DL',
    customer: 'Daniel Lin',
    orderId: '#ORD-84895',
    topic: 'Refund request',
    status: 'In Review',
    statusTone: 'warning',
    updated: '11m ago',
  },
  {
    id: 'conv-3',
    initials: 'SK',
    customer: 'Sofia Kowalski',
    orderId: '#ORD-84871',
    topic: 'Return policy',
    status: 'Resolved',
    statusTone: 'success',
    updated: '24m ago',
  },
  {
    id: 'conv-4',
    initials: 'JB',
    customer: 'Jordan Brooks',
    orderId: '#ORD-84840',
    topic: 'Order cancellation',
    status: 'Resolved',
    statusTone: 'success',
    updated: '41m ago',
  },
  {
    id: 'conv-5',
    initials: 'CN',
    customer: 'Claire Nguyen',
    orderId: '#ORD-84812',
    topic: 'Payment methods',
    status: 'Resolved',
    statusTone: 'success',
    updated: '1h ago',
  },
];

export const TOP_QUERY_TOPICS: QueryTopicShare[] = [
  {
    label: 'Order Tracking',
    percent: 41,
    barColorClass: 'bg-light-primary',
    widthClass: 'w-[41%]',
  },
  {
    label: 'Refund Requests',
    percent: 24,
    barColorClass: 'bg-light-primary-container',
    widthClass: 'w-[24%]',
  },
  {
    label: 'Return Policy',
    percent: 16,
    barColorClass: 'bg-light-secondary',
    widthClass: 'w-[16%]',
  },
  {
    label: 'Order Cancellations',
    percent: 11,
    barColorClass: 'bg-light-secondary',
    widthClass: 'w-[11%]',
  },
  {
    label: 'Payment Methods',
    percent: 8,
    barColorClass: 'bg-light-outline',
    widthClass: 'w-[8%]',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: 'orders',
    title: 'Orders',
    icon: 'shopping_bag',
    articles: [
      {
        id: 'ord-track',
        question: 'How do I track my order?',
        answer:
          'Enter your order number (for example #ORD-84920) in Order Assistance or ask SmartSupport AI in Chat Support for real-time carrier updates and delivery ETAs.',
        defaultOpen: true,
      },
      {
        id: 'ord-cancel',
        question: 'How can I cancel or modify an order?',
        answer:
          'Orders can be cancelled or edited within 60 minutes of checkout before warehouse packing starts. Once dispatched, you can initiate a free return upon delivery.',
      },
      {
        id: 'ord-missing',
        question: 'What if an item in my order is missing?',
        answer:
          'Multi-item orders sometimes ship from separate fulfillment centers. Check Order Assistance for split tracking numbers, or message Chat Support for an immediate replacement.',
      },
    ],
  },
  {
    id: 'refunds',
    title: 'Refunds',
    icon: 'currency_exchange',
    articles: [
      {
        id: 'ref-request',
        question: 'How can I request a refund?',
        answer:
          'Look up your order in Order Assistance and select "Request Refund," or start a refund directly in Chat Support to receive a prepaid return label.',
        defaultOpen: true,
      },
      {
        id: 'ref-time',
        question: 'How long do refunds take to process?',
        answer:
          'Store credit issues immediately once the carrier scans your return drop-off. Original payment method refunds settle within 3–5 business days.',
      },
      {
        id: 'ref-policy',
        question: 'What is your 30-day return policy?',
        answer:
          'Unworn items with original tags and packaging qualify for free 30-day returns. Final-sale items are eligible for size exchanges or store credit only.',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    icon: 'credit_card',
    articles: [
      {
        id: 'pay-methods',
        question: 'What payment methods are supported?',
        answer:
          'We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, PayPal, and Klarna 4-installment interest-free plans.',
        defaultOpen: true,
      },
      {
        id: 'pay-declined',
        question: 'Why was my payment declined at checkout?',
        answer:
          'Common causes include billing ZIP mismatches, expired cards, or bank security holds. Try Apple Pay or PayPal, or contact your card issuer to authorize the charge.',
      },
      {
        id: 'pay-promo',
        question: 'How do I apply a promo code or gift card?',
        answer:
          'Enter your code in the "Promo or Gift Card" box during checkout. Forgot to apply a valid code? Share your order ID in Chat Support within 24 hours for a price adjustment.',
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery',
    icon: 'local_shipping',
    articles: [
      {
        id: 'del-speeds',
        question: 'What are your shipping speeds and rates?',
        answer:
          'Standard shipping (3–5 business days) is free on orders over $75. Express 2-day delivery is $12, and Next-Day Air is $24 at checkout.',
        defaultOpen: true,
      },
      {
        id: 'del-intl',
        question: 'Do you ship internationally?',
        answer:
          'Yes, we ship to 40+ countries via DHL Express with duties and taxes calculated upfront at checkout so there are no surprise customs fees.',
      },
      {
        id: 'del-delayed',
        question: 'What happens if my package is delayed or lost?',
        answer:
          'If tracking has not updated for 72 hours past the estimated delivery date, contact Chat Support and we will ship a complimentary replacement or issue a full refund.',
      },
    ],
  },
];

export const SAMPLE_ORDER_IDS = ['#ORD-84920', '#ORD-84895', '#ORD-84871'];

export const ORDERS_BY_ID: Record<string, OrderRecord> = {
  '#ORD-84920': {
    id: '#ORD-84920',
    status: 'In Transit',
    statusTone: 'success',
    meta: 'Placed Dec 16, 2026 · Total $184.00 · UPS Express',
    eta: 'Tomorrow by 5:00 PM',
    carrier: 'UPS Express',
    tracking: '1Z999AA10123456784',
    destination: 'Brooklyn, NY 11201',
    steps: [
      { label: 'Order Placed', timestamp: 'Dec 16, 2:14 PM', icon: 'check_circle', state: 'completed' },
      { label: 'Packed & Shipped', timestamp: 'Dec 17, 9:05 AM', icon: 'inventory_2', state: 'completed' },
      { label: 'In Transit', timestamp: 'Newark Hub', icon: 'local_shipping', state: 'current' },
      { label: 'Delivered', timestamp: 'Pending', icon: 'home', state: 'pending' },
    ],
    items: [
      { name: 'Merino Wool Crewneck — Navy (M)', qty: 1, sku: 'MW-402-NVY', price: '$118.00', icon: 'checkroom' },
      { name: 'Canvas Weekender Tote — Slate', qty: 1, sku: 'CW-118-SLT', price: '$66.00', icon: 'work' },
    ],
  },
  '#ORD-84895': {
    id: '#ORD-84895',
    status: 'Refund In Review',
    statusTone: 'warning',
    meta: 'Placed Dec 12, 2026 · Total $92.00 · FedEx Ground',
    eta: 'Return Label Issued',
    carrier: 'FedEx Ground',
    tracking: '794644790138',
    destination: 'Seattle, WA 98101',
    steps: [
      { label: 'Order Placed', timestamp: 'Dec 12, 11:30 AM', icon: 'check_circle', state: 'completed' },
      { label: 'Delivered', timestamp: 'Dec 15, 3:42 PM', icon: 'home', state: 'completed' },
      { label: 'Refund Requested', timestamp: 'Dec 17, 6:10 PM', icon: 'assignment_return', state: 'current' },
      { label: 'Refund Issued', timestamp: 'Est. 3–5 Days', icon: 'currency_exchange', state: 'pending' },
    ],
    items: [
      { name: 'Lightweight Field Jacket — Olive (L)', qty: 1, sku: 'LF-209-OLV', price: '$92.00', icon: 'checkroom' },
    ],
  },
  '#ORD-84871': {
    id: '#ORD-84871',
    status: 'Delivered',
    statusTone: 'success',
    meta: 'Placed Dec 09, 2026 · Total $145.00 · USPS Priority',
    eta: 'Delivered Dec 13',
    carrier: 'USPS Priority',
    tracking: '940011189922334455',
    destination: 'Austin, TX 78701',
    steps: [
      { label: 'Order Placed', timestamp: 'Dec 09, 4:02 PM', icon: 'check_circle', state: 'completed' },
      { label: 'Packed & Shipped', timestamp: 'Dec 10, 10:15 AM', icon: 'inventory_2', state: 'completed' },
      { label: 'Out for Delivery', timestamp: 'Dec 13, 8:20 AM', icon: 'local_shipping', state: 'completed' },
      { label: 'Delivered', timestamp: 'Dec 13, 1:48 PM', icon: 'home', state: 'current' },
    ],
    items: [
      { name: 'Leather Cardholder — Espresso', qty: 1, sku: 'LC-014-ESP', price: '$49.00', icon: 'wallet' },
      { name: 'Everyday Cotton Hoodie — Heather (S)', qty: 1, sku: 'EC-330-HTH', price: '$96.00', icon: 'checkroom' },
    ],
  },
  '#ORD-84840': {
    id: '#ORD-84840',
    status: 'Cancelled',
    statusTone: 'error',
    meta: 'Placed Dec 08, 2026 · Total $74.00 · Cancelled within 60m',
    eta: 'Refund Completed',
    carrier: 'Not Shipped',
    tracking: '—',
    destination: 'Chicago, IL 60611',
    steps: [
      { label: 'Order Placed', timestamp: 'Dec 08, 5:12 PM', icon: 'check_circle', state: 'completed' },
      { label: 'Cancellation Requested', timestamp: 'Dec 08, 5:39 PM', icon: 'cancel', state: 'current' },
      { label: 'Warehouse Hold', timestamp: 'Confirmed', icon: 'inventory_2', state: 'pending' },
      { label: 'Payment Released', timestamp: 'Dec 09, 9:00 AM', icon: 'currency_exchange', state: 'pending' },
    ],
    items: [
      { name: 'Thermal Travel Mug — Matte Cobalt', qty: 2, sku: 'TM-081-CBL', price: '$74.00', icon: 'local_cafe' },
    ],
  },
  '#ORD-84812': {
    id: '#ORD-84812',
    status: 'Delivered',
    statusTone: 'success',
    meta: 'Placed Dec 05, 2026 · Total $128.00 · UPS Ground',
    eta: 'Delivered Dec 10',
    carrier: 'UPS Ground',
    tracking: '1Z999AA10774129803',
    destination: 'Boston, MA 02116',
    steps: [
      { label: 'Order Placed', timestamp: 'Dec 05, 1:08 PM', icon: 'check_circle', state: 'completed' },
      { label: 'Packed & Shipped', timestamp: 'Dec 06, 8:40 AM', icon: 'inventory_2', state: 'completed' },
      { label: 'In Transit', timestamp: 'Hartford Hub', icon: 'local_shipping', state: 'completed' },
      { label: 'Delivered', timestamp: 'Dec 10, 4:15 PM', icon: 'home', state: 'current' },
    ],
    items: [
      { name: 'Relaxed Linen Overshirt — Stone (M)', qty: 1, sku: 'RL-512-STN', price: '$128.00', icon: 'checkroom' },
    ],
  },
};

export function lookupOrderRecord(rawInput: string): OrderRecord {
  const cleaned = rawInput.trim().toUpperCase();
  const normalized = cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
  if (ORDERS_BY_ID[normalized]) {
    return ORDERS_BY_ID[normalized];
  }
  return {
    id: normalized,
    status: 'Processing',
    statusTone: 'neutral',
    meta: 'Placed Dec 18, 2026 · Total $110.00 · Standard Shipping',
    eta: 'Est. 3–5 Business Days',
    carrier: 'UPS Ground',
    tracking: '1Z999AA10998877665',
    destination: 'Brooklyn, NY 11201',
    steps: [
      { label: 'Order Placed', timestamp: 'Dec 18, 9:45 AM', icon: 'check_circle', state: 'completed' },
      { label: 'Packed & Shipped', timestamp: 'Preparing', icon: 'inventory_2', state: 'current' },
      { label: 'In Transit', timestamp: 'Pending', icon: 'local_shipping', state: 'pending' },
      { label: 'Delivered', timestamp: 'Pending', icon: 'home', state: 'pending' },
    ],
    items: [
      { name: 'Essential Crewneck Sweatshirt — Cobalt (M)', qty: 1, sku: 'EC-104-CBL', price: '$68.00', icon: 'checkroom' },
      { name: 'Ribbed Merino Beanie — Charcoal', qty: 1, sku: 'RM-022-CHR', price: '$42.00', icon: 'checkroom' },
    ],
  };
}

export const SUPPORT_CHANNELS: SupportChannel[] = [
  {
    id: 'live-chat',
    icon: 'chat',
    badge: 'Online 24/7',
    badgeTone: 'success',
    badgeHasDot: true,
    title: 'Live Chat Support',
    description:
      'Instant AI answers around the clock, with live specialists Mon–Sun, 8 AM – 10 PM EST.',
    actionLabel: 'Open Chat Support',
    actionRoute: 'chat',
  },
  {
    id: 'email',
    icon: 'mail',
    badge: 'Avg. 2h reply',
    badgeTone: 'neutral',
    title: 'Email Support',
    description:
      'Send receipts, damaged-item photos, or detailed inquiries directly to our care team.',
    contactValue: 'support@smartsupport.io',
    isMono: true,
  },
  {
    id: 'phone',
    icon: 'call',
    badge: 'Toll-free',
    badgeTone: 'neutral',
    title: 'Order Hotline',
    description:
      'Speak directly with an order specialist for urgent address changes or high-value orders.',
    contactValue: '+1 (800) 555-0194',
    isMono: true,
  },
];

export const HELP_TOPICS: HelpTopic[] = [
  {
    id: 'tracking',
    icon: 'local_shipping',
    title: 'Tracking & Delivery',
    description:
      'Live carrier tracking, shipping speeds, international duties, and delayed package resolution.',
    linkLabel: 'Track an order',
    targetRoute: 'orders',
  },
  {
    id: 'returns',
    icon: 'assignment_return',
    title: 'Returns & Exchanges',
    description:
      '30-day free returns, instant prepaid shipping labels, and fast size exchanges.',
    linkLabel: 'Read return policy',
    targetRoute: 'faqs',
  },
  {
    id: 'refunds',
    icon: 'currency_exchange',
    title: 'Refunds & Store Credit',
    description:
      'Refund processing timelines, instant store credit, and original card reversals.',
    linkLabel: 'View refund timelines',
    targetRoute: 'faqs',
  },
  {
    id: 'payments',
    icon: 'credit_card',
    title: 'Payments & Billing',
    description:
      'Supported cards, Apple Pay, PayPal, Klarna installments, and downloadable invoices.',
    linkLabel: 'View payment options',
    targetRoute: 'faqs',
  },
  {
    id: 'modifications',
    icon: 'edit_note',
    title: 'Order Modifications',
    description:
      '60-minute cancellation window, shipping address updates, and item swaps.',
    linkLabel: 'Manage an order',
    targetRoute: 'orders',
  },
  {
    id: 'security',
    icon: 'verified_user',
    title: 'Account & Security',
    description:
      'Saved shipping addresses, order notifications, and account privacy controls.',
    linkLabel: 'Get account help',
    targetRoute: 'chat',
  },
];

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SS';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
