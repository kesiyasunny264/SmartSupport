# SmartSupport Frontend Conversion Plan

Convert the six supplied Google Stitch HTML screens (`Chat Support`, `Dashboard Overview`, `FAQs`, `Order Assistance`, `Help Center`, and `Settings`) and the SmartSupport design system into a single, cohesive, responsive React and TypeScript application. Every color token, typography scale, spacing rhythm, card layout, and interactive flow from the original exports will be preserved faithfully, using local sample data and client-side state without integrating the Gemini API yet.

---

## User Review & Critical Decisions

> [!IMPORTANT] Please review these defaults before we begin building. Confirm **Proceed** to start implementation, or share any adjustments you prefer.

- **Default Landing Screen**: Opens on **Chat Support** by default, matching the brand logo links across all six Stitch exports and the design system's chat-first workflow.
- **Icon Rendering**: Keep **Material Symbols Outlined** (loaded via Google Fonts alongside `Wix Madefor Display`, `Instrument Sans`, and `Spline Sans Mono`) so every icon matches the Stitch exports identically, including filled active states on sidebar items.
- **Sidebar & Cross-Screen Links**: All six sidebar links (`Dashboard`, `Chat Support`, `FAQs`, `Order Assistance`, `Help Center`, `Settings`) and in-page CTAs (`Open Chat Support`, `Ask in Chat Support`, `Browse all FAQs`, `Track an order`, etc.) will route seamlessly inside the shared shell—replacing the inconsistent `#hash` and relative `.html` links found in the exported files.
- **Dynamic Order Assistance Data**: Keep the exact layout of `Order Assistance`, and wire the sample orders (`#ORD-84920`, `#ORD-84895`, `#ORD-84871`, plus custom lookup fallback) so the status badge tone, 4-step shipment tracker, items list, destination, carrier, and action feedback all update together when switching orders.
- **No Gemini API Yet**: Chat replies will use deterministic local sample responses for quick questions, FAQ cards, and free-text messages, structured cleanly so the live Gemini API can be dropped in later.
- **Persistence Posture**: All sample FAQs, orders, and dashboard stats live in local TypeScript data modules, while interactive changes (chat history, profile edits, notification toggles, chat preferences) stay in client state with lightweight `localStorage` persistence for settings.

---

## 1. Overview & Core Concept

- **What It Does**: A unified, blue-and-white e-commerce customer support workspace featuring live AI chat resolution, operational KPI analytics, searchable categorized FAQs, interactive order tracking and self-serve actions, a support directory/help center, and agent/workspace settings.
- **Target Audience / Persona**: E-commerce shoppers looking for quick order answers, returns, and policy help, alongside support leads monitoring ticket volume, resolution rates, and response preferences.
- **Key Value**: Consolidates all six standalone static HTML screens into one fast, stateful React app with shared layout chrome, reusable UI components, and consistent navigation across desktop, tablet, and mobile viewports.

---

## 2. User Experience & Visual Design

### Key User Flows (All 6 Screens)

1. **Chat Support (Default Route)**
   - Three-zone workspace: left navigation sidebar (`240px` on desktop), central AI chat card (`8/12` cols), and right contextual panel (`4/12` cols) for **Popular FAQs** and **Support Information**.
   - Supports sending free-text messages, clicking any of the 5 quick-question chips, clicking any Popular FAQ card to send that question into chat, clearing the conversation, and triggering human specialist escalation.
   - Mobile/tablet top bar includes the drawer toggle and a **FAQs** jump button scrolling to the contextual info panel.
2. **Dashboard Overview**
   - Displays page header with date range indicator (`Last 30 days`) and **Open Chat Support** button.
   - 4-column responsive KPI grid (`Total Customer Queries`, `Resolved Queries`, `Pending Queries`, `CSAT Score`) with trend/share indicators.
   - **Recent Conversations** table (`8/12` cols) and **Top Query Topics** horizontal breakdown bars (`4/12` cols) with accurate proportional bar widths matching the data percentages (`41%`, `24%`, `16%`, `11%`, `8%`).
3. **FAQs**
   - Search bar paired with category filter buttons (`All Topics`, `Orders`, `Refunds`, `Payments`, `Delivery`).
   - 2x2 desktop grid of grouped FAQ cards with expandable/collapsible accordion items, article counts, and an empty-search recovery message when no articles match.
4. **Order Assistance**
   - Order ID lookup bar plus quick sample-order chips (`#ORD-84920`, `#ORD-84895`, `#ORD-84871`).
   - Left card (`8/12` cols) displays order header, semantic status badge, ETA, 4-step shipment progress tracker, and itemized product list.
   - Right panel (`4/12` cols) displays carrier/tracking/destination details and self-serve **Request Refund** / **Cancel Order** buttons with inline status feedback.
5. **Help Center**
   - Three equal-height **Customer Support Information** channel cards (`Live Chat Support`, `Email Support`, `Order Hotline`).
   - 3x2 grid of **Common Help Topics** linking directly to the relevant screen inside the app (`Order Assistance`, `FAQs`, or `Chat Support`).
6. **Settings**
   - Left column (`8/12` cols): **Profile Settings** form, **Notification Settings** toggle switches, **Chat Preferences** selects and quick-chips toggle, and **Account Settings** password update form plus isolated **Log Out** row.
   - Right column (`4/12` cols): **Support Settings** public contact summary card with quick links to **Help Center** and **Manage FAQ Topics**.
   - Inline confirmation banner (`Changes saved`, `Profile saved`, `Preference updated`, etc.) reflects every interaction.

### Visual Identity & Theme (Preserved from Stitch Design System)

- **Aesthetic Direction**: Calm, modern corporate SaaS aesthetic optimized for crisp scannability and low cognitive load—zero redesign from the exported screens.
- **Color Palette**: Configured directly inside Tailwind v4 `@theme` tokens matching the Stitch config verbatim:
  - Primary cobalt `#0037B0` and royal container `#1D4ED8` for actions, active navigation, and user chat bubbles.
  - Pure white `#FFFFFF` elevated cards over cool neutral surfaces (`#FAF8FF`, `#F3F2FE`, `#EDEDF9`) with `#C4C5D7` hairlines and `#1A1B23` / `#434655` typography contrast.
  - Semantic statuses: Emerald `#15803D` / `#DCFCE7` (Online, Resolved, In Transit on schedule), Amber `#B45309` / `#FEF3C7` (Pending, In Review), Crimson `#BA1A1A` / `#FFDAD6` (Cancel, Log Out).
- **Typography & Hierarchy**: `Wix Madefor Display` (600/700) for headings and display KPI figures, `Instrument Sans` (400/500/600) for body prose, navigation, and labels, and `Spline Sans Mono` (500) with `tabular-nums` for order IDs, tracking codes, amounts, and timestamps.
- **Shapes, Depth & Motion**: Consistent border radii (`6px`–`16px`, pills `9999px`), subtle single-level ambient shadows paired with `1px` `outline-variant` borders, `120ms` state-change hover transitions, and `200ms` drawer/bubble entry timing.

---

## 3. Key Product Decisions & Trade-Offs

- **Tailwind v4 `@theme` Mapping Over CDN Config**
  - *Chosen Approach*: Translate the exported Stitch `tailwind.config` color, font, radius, spacing, and transition tokens directly into Tailwind v4 `@theme` CSS tokens inside the app's global stylesheet.
  - *Why*: Eliminates the runtime CDN script from the static exports while keeping exact class parity and fast Vite production builds.
  - *Alternatives Considered*: Keeping `cdn.tailwindcss.com` (rejected because it conflicts with the Vite Tailwind v4 pipeline and fails offline/hermetic builds).
- **Shared App Shell With Client-Side View State**
  - *Chosen Approach*: Render one persistent layout shell (mobile top bar + collapsible drawer / desktop `240px` sidebar) and switch between the six screen views via React state synced with URL hashes (e.g., `#/chat`, `#/dashboard`).
  - *Why*: Preserves zero-reload instant transitions, supports browser back/forward navigation, keeps sidebar state consistent, and avoids adding extra routing dependencies unnecessarily.
  - *Alternatives Considered*: Installing an external router package (unnecessary overhead for six flat primary routes).
- **Cross-Screen Interactivity**
  - *Chosen Approach*: Wire thoughtful links across screens—such as toggling **Show quick-question chips** in **Settings** actually hiding/showing the chips in **Chat Support**, and updating the agent name/signature in **Settings** reflecting in the sidebar footer!
  - *Why*: Makes the converted app feel genuinely cohesive and functional while keeping the exact visual design unchanged.

---

## 4. Technical Architecture & Data Strategy

### System & Component Architecture

```text
┌──────────────────────────────────────────────────────────────────────┐
│                         Application Shell                            │
│  Hash Route Sync  ·  Shared Chat/Settings Context  ·  Sample Data    │
├───────────────────┬──────────────────────────────────────────────────┤
│  Reusable Chrome  │                 Active Screen                    │
│  ┌─────────────┐  │  ┌────────────────────────────────────────────┐  │
│  │ MobileBar   │  │  │  Chat Support (chat thread + FAQ sidebar)  │  │
│  ├─────────────┤  │  │  Dashboard Overview (KPIs + table + bars)  │  │
│  │ Sidebar     │  │  │  FAQs (search + filter pills + accordions) │  │
│  │  - NavItem  │  │  │  Order Assistance (lookup + steps + items) │  │
│  │  - Profile  │  │  │  Help Center (channels + topic cards)      │  │
│  └─────────────┘  │  │  Settings (forms + switches + contact)     │  │
│                   │  └────────────────────────────────────────────┘  │
└───────────────────┴──────────────────────────────────────────────────┘
                                    │
          ┌─────────────────────────┴──────────────────────────┐
          ▼                                                    ▼
┌──────────────────────────────┐            ┌──────────────────────────┐
│  Reusable UI Primitives      │            │  Local Data & Helpers    │
│  Button · Card · StatusPill  │            │  Sample FAQs & Topics    │
│  ActionChip · ToggleSwitch   │            │  Sample Orders & Items   │
│  PageHeader · Avatar         │            │  Dashboard Stats & Chat  │
└──────────────────────────────┘            └──────────────────────────┘
```

### Data Model & State

- **Navigation State**: Current active route (`dashboard`, `chat`, `faqs`, `orders`, `help-center`, `settings`) mirrored to `window.location.hash`, plus mobile sidebar drawer open/close state.
- **Chat State**: Ordered list of messages (welcome, user, AI, optional embedded order tracking card), quick-question canned replies dictionary, clear conversation action, and escalation trigger.
- **Settings State** *(persisted in `localStorage`)*: Agent profile (`name`, `email`, `roleSignature`), notification toggles (`emailAlerts`, `chatAlerts`), chat preferences (`language`, `responseStyle`, `showQuickQuestions`), and transient feedback banner text.
- **Sample Datasets**: Typed local records for FAQ categories/articles (12 articles across 4 categories), orders (`#ORD-84920`, `#ORD-84895`, `#ORD-84871` with status, ETA, steps, items, carrier, tracking, destination), dashboard KPIs, recent conversations, top query topic shares, and support contact info.

### Interactive Component & State Mapping

- **Sidebar & Mobile Header** -> Updates active route and closes mobile drawer on selection; reflects updated agent name/initials from Settings.
- **Chat Support** -> Form submit, quick-question chip click, and FAQ card click append user message and trigger a delayed canned reply; **Clear conversation** resets thread to fresh welcome message; **Connect to agent** posts escalation message; respects `showQuickQuestions` toggle from Settings; mobile **FAQs** button smoothly scrolls to the right info panel.
- **Dashboard Overview** -> Static sample KPIs, conversations table, and proportional topic bars; CTA links navigate directly to **Chat Support**. Clicking a row's order ID opens **Order Assistance** preloaded with that order.
- **FAQs** -> Live search input and category filter buttons dynamically filter visible groups and articles, updating item counts and showing a clean empty state with a **Clear search** button if no results match.
- **Order Assistance** -> Lookup form and sample order buttons load matching order data (or realistic processing fallback for custom IDs), updating status badge, shipment timeline steps, line items, and tracking info; **Request Refund** / **Cancel Order** show contextual inline feedback.
- **Help Center** -> Contact channel cards and 6 help topic cards navigate seamlessly to **Chat Support**, **FAQs**, or **Order Assistance**.
- **Settings** -> Profile form updates agent identity globally and shows saved confirmation; toggle switches animate cleanly and persist preferences; password form validates basic non-empty/length match and shows confirmation; **Log Out** triggers inline signed-out confirmation pill.

### Metadata & HTML Updates

- Sync app name and description in `metadata.json` and `index.html` (`SmartSupport` — e-commerce customer support workspace).
- Load `Wix Madefor Display`, `Instrument Sans`, `Spline Sans Mono`, and `Material Symbols Outlined` via Google Fonts in `index.html`, with zero reliance on the Tailwind CDN script.
- Include the `.material-symbols-outlined` base rules and Tailwind v4 `@theme` design tokens in `src/index.css`.
