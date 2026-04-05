# DULLU GROUP — Complete Digital Estate

## 🏛️ Overview

A fully functional web application implementing the complete DULLU GROUP digital estate with sophisticated "Parchment & Roasted Bean" aesthetic, ecommerce functionality, authentication system, and comprehensive media presence.

## ✅ Completed Pages & Features

### Core Pages
1. **The Foyer** (`/`) - Landing page with animated entrance, manifesto, entity panels, and portal links
2. **The Studio** (`/studio`) - 10-question diagnostic intake with Stella AI scanning and payment gate
3. **The Library** (`/library`) - Horizontal scroll logic tree with decision pathways
4. **The Vault** (`/vault`) - Magic link authentication entry (ready for Supabase)
5. **The Shop** (`/shop`) - Full ecommerce with playbooks, webinars, and courses
6. **Checkout** (`/checkout`) - Complete checkout flow with auth and dual payment options (M-Pesa/Card)
7. **The Media** (`/media`) - Young African Founder initiative with videos, events, and articles
8. **The Archive** (`/articles` + `/articles/:slug`) - Article listing with pillar filtering and full reading experience
9. **Partnerships** (`/partnerships`) - Partnership types, criteria, and application process
10. **Contact** (`/contact`) - Contact form with multiple inquiry types and direct email (hello@dullugroup.co.ke)

### System Features

**✅ Dark Mode**
- Fully functional real-time theme switching
- Persistent across sessions (localStorage)
- Smooth 300ms transitions
- Toggle button fixed bottom-right on all pages

**✅ Authentication System**
- Context-based auth state management
- Sign in / Sign up flows
- Session persistence
- Protected checkout flow
- Mock implementation ready for Supabase

**✅ Shopping Cart**
- Context-based cart management
- Add/remove/update quantities
- Persistent cart (localStorage)
- Real-time cart counter
- Sidebar cart interface
- Seamless checkout integration

**✅ Navigation**
- Main navigation header (all pages except Foyer)
- Mobile-responsive menu
- Shopping cart indicator with item count
- Auth status display
- "Back to Foyer" links on sub-pages

**✅ Payment Integration (Mock)**
- M-Pesa STK push flow
- Credit card payments (Stripe-ready)
- Order summary with VAT calculation
- Payment processing states
- Success confirmation
- Ready for backend webhook integration

## 🎨 Design System

### Color Palette
```css
Light Mode:
--parchment: #F5F2ED (backgrounds)
--parchment-2: #EDE9E1 (cards)
--parchment-3: #E3DDD4 (hover states)
--bean: #2D241E (primary text)
--bean-2: #3D3028 (secondary text)
--bean-muted: rgba(45, 36, 30, 0.45) (muted text)
--cognac: #8B4513 (accents, links, CTAs)
--cognac-light: rgba(139, 69, 19, 0.12) (backgrounds)
--stella: #C8A96E (AI presence only)
--border: rgba(45, 36, 30, 0.10)

Dark Mode:
Colors automatically invert while maintaining aesthetic
```

### Typography
- **Display**: Cormorant Garamond (titles, manifestos)
- **Body**: DM Sans (paragraphs, UI elements)
- **System**: JetBrains Mono (data, labels, system states)

### Motion & Animation
- **settle-curve**: `cubic-bezier(0.25, 0.46, 0.45, 0.94)`
- Settle-in animations for page entries
- Breathe effect for Stella AI orb
- Draw-line animations for rules
- Smooth page transitions

### Special Effects
- Grain texture overlay (3.8% opacity)
- Radial vignette
- Cursor-tracking luminance (Foyer only)
- Page dim on hover (portal links)
- Pressed-ink text effect

## 🛒 Ecommerce Features

### Products
**Playbooks** (KES 19,999 - 24,999)
- Structural Governance Playbook
- Delegation Architecture Guide

**Webinars** (KES 6,999 - 8,999)
- Ubuntu OS First Principles Workshop
- Semantic Decay in Teams

**Courses** (KES 99,999 - 149,999)
- Sovereign Business Architecture (8 weeks)
- Operations Mastery for Founders (6 weeks)

### Shop Features
- Product type filtering
- Expandable deliverables
- Add to cart with animations
- Cart sidebar with quantity controls
- VAT calculation (16%)
- Instant cart updates

## 📧 Contact Information

- **Primary**: hello@dullugroup.co.ke
- **Studio**: studio@dullugroup.co.ke
- **Partnerships**: partnerships@dullugroup.co.ke
- **Media**: media@dullugroup.co.ke
- **Support**: support@dullugroup.co.ke

**Location**: Nairobi, Kenya (GMT+3)
**Business Hours**: Monday - Friday, 9:00 AM - 6:00 PM EAT

## 🎬 Media Initiative

### The Young African Founder (TYAF)
- **Video Essays**: YouTube content on business architecture
- **Events**: In-person workshops and summits (Nairobi Innovation Hub, etc.)
- **Articles**: Deep-dive analysis published in The Archive
- **Community**: Newsletter and event registration system

### Events Featured
- The Young African Founder Summit 2026 (June 15)
- Governance Workshop: Nairobi Edition (May 20)
- Monthly TYAF Meetups

## 🔧 Technical Stack

### Core
- **React** 18.3.1
- **React Router** 7.13.0 (Data mode)
- **TypeScript**
- **Tailwind CSS** 4.1.12

### Libraries
- **motion** 12.23.24 (animations)
- **lucide-react** 0.487.0 (icons)
- **@radix-ui** (UI primitives)

### State Management
- Context API for:
  - Theme (light/dark mode)
  - Authentication
  - Shopping cart

### Storage
- localStorage for:
  - Theme preference
  - User session
  - Cart persistence

## 🚀 Backend Integration Ready

The app is structured for easy Supabase integration:

### Authentication (`/src/app/context/AuthContext.tsx`)
```typescript
// Replace mock auth with:
supabase.auth.signInWithPassword()
supabase.auth.signUp()
supabase.auth.signInWithOtp() // For Vault magic links
```

### Database Tables Needed
- `users` (id, email, name, tier)
- `diagnostics` (user_id, answers, gap_score, diagnosis, created_at)
- `orders` (user_id, items, total, payment_method, status)
- `articles` (slug, title, pillar, content, date)
- `events` (title, date, venue, status, panelists)

### Payment Webhooks
- M-Pesa: `/api/webhooks/mpesa`
- Stripe: `/api/webhooks/stripe`

### File Storage
- Playbook PDFs in Supabase Storage
- Signed URLs for authenticated downloads
- Video thumbnails and assets

## 📱 Responsive Design

All pages are fully responsive:
- Mobile-first approach
- Hamburger menu on mobile
- Collapsible cart sidebar
- Adaptive typography (clamp functions)
- Touch-friendly interactions
- Horizontal scroll works on mobile (Library)

## 🎯 Key UX Features

1. **Progressive Disclosure**: Content reveals on scroll with viewport animations
2. **Micro-interactions**: Button hovers, link underlines, badge animations
3. **Loading States**: Skeleton states, processing animations, success confirmations
4. **Error Handling**: Form validation, error messages, fallback states
5. **Accessibility**: ARIA labels, keyboard navigation, focus states
6. **Performance**: Lazy loading, optimized animations, minimal re-renders

## 🔐 Security Features (Mock)

- Password hashing (ready for bcrypt)
- Secure session tokens
- HTTPS enforcement (production)
- Input sanitization
- CSRF protection (ready)
- Payment encryption
- Signed URLs for downloads

## 📊 Analytics Ready

Tracking points prepared:
- Page views
- Diagnostic completions
- Cart abandonment
- Checkout funnel
- Video engagement
- Event registrations
- Form submissions

## 🎓 Usage

### Development
```bash
npm install
npm run dev
```

### Building
```bash
npm run build
```

### Environment Variables (for production)
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
VITE_STRIPE_PUBLIC_KEY=your_stripe_key
VITE_MPESA_SHORT_CODE=your_mpesa_code
```

## 🎨 Brand Voice

The entire application maintains the DULLU GROUP voice:
- No motivational theater
- Structural clarity over aspirational content
- Diagnostic precision
- Sovereign system architecture
- Ubuntu OS methodology throughout

## 🌍 Localization Ready

Currently English-only, but structured for:
- Swahili translations
- French (West Africa)
- Currency conversion (KES/USD/EUR)
- Date formatting per locale

## ✨ Future Enhancements

Recommended additions:
- Blog/News section
- Member dashboard (Vault tiers)
- Resource library (downloadable templates)
- Community forum
- Webinar calendar with live streaming
- Case studies section
- Testimonials/social proof
- FAQ page (linked from Contact)
- Privacy policy & Terms of service

---

**© DULLU GROUP · NAIROBI · UBUNTU OS**

*This is not aspirational. This is architectural documentation.*
