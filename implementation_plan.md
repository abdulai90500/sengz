# SENGZ – Event Ticketing & Management Platform

A full-featured, production-ready event ticketing platform branded as **SENGZ**, modeled on platforms like StarrTix, built with Next.js 15, TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

**Contact:** +232 79 711525  
**Target workspace:** `c:\Users\sani abdulai\Desktop\sengz`

---

## User Review Required

> [!IMPORTANT]
> **Database**: You'll need a PostgreSQL connection string. Options: [Supabase](https://supabase.com) (free tier), [Neon](https://neon.tech) (free tier), or local Postgres. Please have this ready before setup.

> [!IMPORTANT]
> **Payments**: The plan includes Stripe for international cards and a placeholder for Orange Money / Afrimoney (Sierra Leone). Real SL mobile money integration requires API credentials from the provider. For now, a mock/demo payment flow will be included with hooks to plug in real credentials.

> [!IMPORTANT]
> **Email (Resend)**: A Resend API key is needed for email ticket delivery. A mock fallback is included so the app works without it during development.

> [!WARNING]
> This is a **Phase 1** build. Advanced features like seat reservations, affiliate referrals, PDF tickets via WeasyPrint, and WhatsApp delivery are marked as Phase 2 enhancements.

---

## Open Questions

1. **Authentication provider**: Should users sign in with Email/Password (credentials) or also support Google OAuth? *(Plan defaults to both)*
2. **Currency**: Should ticket prices display in SLL (Sierra Leone Leone), USD, or both?
3. **Stripe enabled from day 1?** Or should we defer to just a mobile money mock initially?
4. **Do you have a logo/brand asset** for SENGZ, or should I generate one?

---

## Proposed Changes

### Phase 1 – Project Scaffold & Configuration

#### [NEW] Project root – Next.js 15 app
- Initialize with `npx create-next-app@latest` using TypeScript + Tailwind CSS + App Router
- Configure `next.config.ts`, `.env.example`, `tailwind.config.ts`

#### [NEW] `prisma/schema.prisma`
Full schema including:
- **User** – id, name, email, password hash, role (USER / ORGANIZER / ADMIN)
- **Event** – id, title, description, location, date, price, capacity, image, category, status, creatorId
- **Ticket** – id, qrCode, ticketNumber, eventId, buyerId, buyerName, buyerEmail, scanned, scannedAt, paymentStatus
- **Payment** – id, ticketId, amount, currency, provider (stripe / orange_money / afrimoney), reference, status
- **Category** – id, name, slug

---

### Phase 2 – Authentication

#### [NEW] `app/auth/login/page.tsx` & `app/auth/register/page.tsx`
- NextAuth.js v5 with Credentials + Google providers
- JWT sessions, role-based middleware
- `lib/auth.ts` – auth config
- `middleware.ts` – protect `/dashboard`, `/admin` routes

---

### Phase 3 – Public-facing Pages

#### [NEW] `app/page.tsx` – Landing Page
Hero section with SENGZ brand, CTA buttons (Buy Tickets, Create Event), phone number contact, feature highlights, featured events grid.

#### [NEW] `app/events/page.tsx` – Browse Events
Filterable event listing by category, date, location. Search bar.

#### [NEW] `app/events/[id]/page.tsx` – Event Detail
Full event info, ticket quantity selector, buy button → payment flow.

#### [NEW] `app/tickets/[id]/page.tsx` – My Ticket
Shows QR code, event info, buyer name — downloadable as PDF (Phase 2).

---

### Phase 4 – Organizer Dashboard

#### [NEW] `app/dashboard/page.tsx`
- Stats: events created, tickets sold, revenue
- My Events list with status badges
- Quick actions: Create Event, View Reports

#### [NEW] `app/dashboard/events/create/page.tsx`
- Multi-step form: Event Details → Pricing → Publish
- Image upload (stored as URL or local `/public`)
- QR code preview

#### [NEW] `app/dashboard/events/[id]/page.tsx`
- Attendee list, check-in status
- Export attendees CSV
- Revenue breakdown

---

### Phase 5 – Ticket Scanner

#### [NEW] `app/dashboard/scan/page.tsx`
- Camera-based QR scanner (using `html5-qrcode`)
- Validates ticket via API, marks as scanned
- Visual pass/fail feedback

---

### Phase 6 – Admin Panel

#### [NEW] `app/admin/page.tsx` – Admin Dashboard
- Platform totals: users, events, tickets sold, revenue
- User management table (promote/demote roles)
- Event moderation (approve/reject events)
- System-wide reports

---

### Phase 7 – Payment Integration

#### [NEW] `app/api/payments/` routes
- Stripe Checkout session creation & webhook handler
- Mobile Money mock flow (placeholder for Orange Money / Afrimoney API)
- Payment confirmation triggers ticket generation + QR code + email

#### [NEW] `lib/qr.ts`
- `generateQRCode(ticketId)` → base64 data URL using `qrcode` package

#### [NEW] `lib/email.ts`
- Resend integration: send ticket confirmation email with QR embedded

---

### Phase 8 – API Routes

| Route | Method | Description |
|---|---|---|
| `/api/events` | GET/POST | List / create events |
| `/api/events/[id]` | GET/PATCH/DELETE | Single event CRUD |
| `/api/tickets` | POST | Purchase ticket |
| `/api/tickets/[id]` | GET | Get ticket details |
| `/api/tickets/scan` | POST | Mark ticket as scanned |
| `/api/payments/stripe` | POST | Create Stripe session |
| `/api/payments/webhook` | POST | Stripe webhook |
| `/api/admin/users` | GET | List users (admin only) |
| `/api/admin/events` | GET | Moderate events (admin only) |

---

### Phase 9 – Components & Design System

#### [NEW] `components/` directory
- `Navbar.tsx` – top nav with auth state
- `EventCard.tsx` – reusable event card with image, date, price
- `TicketCard.tsx` – QR ticket display
- `StatsCard.tsx` – dashboard stat widget
- `QRScanner.tsx` – camera QR scanner wrapper
- `PaymentModal.tsx` – payment provider selector
- `CategoryBadge.tsx`, `StatusBadge.tsx`

#### Design System
- **Brand colors**: Deep violet `#4F0080` + gold accent `#F5A623`
- **Font**: Inter (Google Fonts)
- **Dark mode**: full support via Tailwind `dark:` classes
- **Glassmorphism** cards, smooth transitions

---

## Key Dependencies

```
next@15, react@19, typescript
@prisma/client, prisma
next-auth@5
stripe
qrcode, @types/qrcode
resend
html5-qrcode
react-hook-form, zod
date-fns
lucide-react
@radix-ui/react-dialog, @radix-ui/react-select
clsx, tailwind-merge
```

---

## Verification Plan

### Automated
- `npx prisma validate` – schema validation
- `npx tsc --noEmit` – TypeScript type check
- `npm run build` – production build check

### Manual
1. Register as user → create event → buy ticket → receive QR
2. Log in as organizer → view dashboard → scan QR ticket
3. Log in as admin → view platform stats → manage users/events
4. Test Stripe payment flow (test mode)

---

## Phased Rollout (What gets built first)

| Phase | Scope | Priority |
|---|---|---|
| 1 | Scaffold, schema, config | ✅ Day 1 |
| 2 | Auth (login/register) | ✅ Day 1 |
| 3 | Landing + event listing + detail | ✅ Day 1 |
| 4 | Ticket purchase + QR generation | ✅ Day 1 |
| 5 | Organizer dashboard | ✅ Day 1 |
| 6 | Admin panel | ✅ Day 1 |
| 7 | Scanner | ✅ Day 1 |
| 8 | Stripe payments | ✅ Day 1 |
| 9 | Email delivery (Resend) | ✅ Day 1 |
| 10 | PDF tickets, WhatsApp, SMS, seat reservations | Phase 2 |
