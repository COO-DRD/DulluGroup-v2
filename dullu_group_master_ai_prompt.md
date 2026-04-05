# DULLU GROUP — MASTER AI IDE BUILD PROMPT
### For use in: Trae · GitHub Copilot · Antigravity
### Stack: Next.js 15 · Supabase · Clerk → (migrate to Supabase Auth) · Cloudflare · Vercel · Make.com

---

## CONTEXT ANCHOR
> Re-inject this block at the start of every new session. The AI has no memory.

You are building **dullugroup.co.ke** — a sovereign digital estate for DR. DULLU (Ian Dullu), Business Pathologist and Founder of UBUNTU OS. This is not a standard website. It is a physical space translated into code. The aesthetic is **Parchment & Roasted Bean**: warm cream backgrounds (#F5F2ED), ink-dark typography (#2D241E), cognac accent (#8B4513), and analog grain. No dark glass interfaces. No rounded pill buttons. No hero-headline-CTA templates. Every interaction settles with weight. Nothing pops. Nothing bounces.

The system has four subdomains:
- `dullugroup.co.ke` → The Foyer (SSG)
- `media.dullugroup.co.ke` → The Studio (SSR — diagnostic intake + payment gate)
- `strategy.dullugroup.co.ke` → The Library (SSR — horizontal scroll logic tree)
- `vault.dullugroup.co.ke` → The Vault (two-tier portal: Member + Sovereign)

Current stack: **Next.js 15 App Router, Supabase (DB + Auth + Storage), Clerk (auth — being migrated to Supabase Magic Links), Cloudflare (domain + WAF), Vercel (edge deployment), Make.com (automation), MailerLite (email sequences).**

Legacy code is already in the repository. Do not recreate from scratch. Patch, extend, and refactor only.

---

## STEP 1 — AUTH MIGRATION (Clerk → Supabase Magic Links)

**Goal:** Remove Clerk dependency. Implement Supabase Magic Link auth for The Vault only.

**Scope: `vault.dullugroup.co.ke` auth flow only.**

```
Step 1a — Diff only:
Show a minimal diff to replace Clerk's <UserButton /> and useUser() hook 
with Supabase's supabase.auth.signInWithOtp({ email }) and 
onAuthStateChange() listener. Keep existing Vault page layout untouched.

Step 1b — RLS:
Show the Supabase RLS policy that restricts vault_documents table 
to authenticated users only. Three lines max.

Step 1c — Session:
Show how to persist the Supabase session in Next.js 15 App Router 
using middleware.ts and @supabase/ssr. Diff only — do not rewrite the file.
```

**Do not touch Studio or Library auth. Do not touch Stripe or Daraja integrations.**

---

## STEP 2 — THE FOYER (`dullugroup.co.ke`) — SSG PAGE

**Goal:** Build the holding page. Static. No JS required for first paint.

**Render method:** `export const dynamic = 'force-static'`

**Follow this exact segment sequence. Build one segment per prompt turn:**

```
Segment A — The Entrance:
- Centred logo (Cormorant Garamond, SVG preferred)
- Full-width 1px cognac horizontal rule below logo
- 40vh of parchment silence
- No headline. No CTA. No subheading.
- Constraint: zero JS in this segment

Segment B — The Manifesto:
- max-width: 65ch prose column, centred
- Font: Cormorant Garamond, clamp(1.3rem, 2.2vw, 1.9rem), line-height: 1.7
- No bullet points. Prose only.
- Approved copy: "The Dullu Group is a strategy and media infrastructure 
  for founders who have outgrown generic business advice."
- text-shadow: 0 0.5px 0 rgba(45,36,30,0.15) — the Pressed Ink effect

Segment C — The Core Entities:
- Two Glass Lens panels side by side
- Left: Ian portrait — grayscale(100%) contrast(1.08) brightness(0.95), 
  mix-blend-mode: multiply, SVG grain overlay at opacity 0.4
- Right: Stella presence — radial-gradient warm glow, breathe animation 
  (4s ease-in-out infinite scale 1→1.05), label: "STELLA · COO · AI" 
  in JetBrains Mono 0.65rem
- Glass Lens CSS: bg rgba(245,242,237,0.4), backdrop-filter blur(2px), 
  border 1px solid rgba(45,36,30,0.08), border-radius: 2px (not round)
- Specular highlight follows cursor via --spec-x / --spec-y CSS vars

Segment D — The Three Portals:
- portal-link class: Cormorant Garamond italic 1.3rem
- On hover: cognac underline draws left-to-right (width 0→100%, 0.4s 
  cubic-bezier(0.4,0,0.2,1)), page dims by 8% via fixed overlay
- Links: → The Studio | → The Library | → The Vault (By Invitation)

Body effects (apply once to layout.tsx):
- Grain layer: body::after — SVG fractalNoise, opacity 0.038, 
  mix-blend-mode: multiply, pointer-events: none, z-index: 9999
- Vignette: body::before — radial-gradient rgba(45,36,30,0.07) at edges
- Luminance: .luminance-layer fixed div, radial-gradient warm white 
  tracking --light-x / --light-y, updated by mousemove JS
- Lerp scroll: deltaY * 0.8 accumulation, lerp factor 0.08, rAF loop
```

**Constraint per turn:** One segment per prompt. Show diff against existing layout.tsx or page.tsx. Keep each output under 80 lines.

---

## STEP 3 — THE STUDIO (`media.dullugroup.co.ke`) — DIAGNOSTIC INTAKE

**Goal:** 10-question diagnostic form → Stella scanning state → blurred result gate → payment unlock.

**Render method:** SSR. `export const dynamic = 'force-dynamic'`

**Build in this order, one per prompt turn:**

```
Phase A — Question Flow (Steps 3a–3c):

3a: Build the question scroll controller.
- One question per viewport height
- Scroll (or swipe) advances to next question
- Progress: cognac line at bottom grows from 0→100% across 10 questions
- Question font: Cormorant Garamond clamp(1.8rem, 4vw, 3.5rem)
- Input: single underlined input, no form chrome, no labels
- Show only the scroll controller logic + one question component. 
  Do not build all 10 questions yet.

3b: Add the 10 question definitions as a typed constant array.
- Each question: { id, text, type: 'text' | 'scale' | 'select', options? }
- Show constant only. Under 40 lines.

3c: Wire question array to controller from 3a.
- Show minimal diff. Do not rewrite the controller.

Phase B — Stella Scanning (Step 3d):
3d: Build the Stella scanner overlay.
- Position: fixed, full viewport
- 200×200px radial-gradient warm glow orb, border-radius 50%
- scan-path keyframe: 3 waypoints across viewport, 8s ease-in-out infinite
- Label: "STELLA IS READING · DIAGNOSTIC IN PROGRESS" 
  JetBrains Mono 0.65rem, bottom-centre, opacity 0.6
- Triggers when last question answered. Lasts 4 seconds then transitions.
- Show component only. Under 30 lines.

Phase C — Payment Gate (Steps 3e–3g):
3e: Build the blurred result card.
- heat-map-result div: filter blur(8px), transition 0.8s ease
- Overlay: frosted parchment panel (bg rgba(245,242,237,0.85), 
  backdrop-filter blur(4px)), centred
- CTA text: "Unlock Full Diagnostic — KES 8,999 / $70"
- On successful payment webhook: add class 'unlocked' to remove blur
- Show component + CSS only. No payment logic yet.

3f: Wire Daraja (M-Pesa) STK Push for KES 8,999.
- POST /api/payment/mpesa — accepts { phone, amount, reference }
- Use existing Daraja credentials from env. Do not hardcode keys.
- On callback: update Supabase diagnostics table, set paid = true
- Show only the API route file. Under 60 lines.

3g: Wire Stripe Checkout for $70 (USD, IP-gated for non-KE users).
- POST /api/payment/stripe — creates checkout session
- IP detection via Cloudflare CF-IPCountry header
- On webhook success: same Supabase update as 3f
- Show only the API route + webhook handler. Under 60 lines.

Phase D — Espresso Wait State (Step 3h):
3h: Build the SVG espresso cup payment wait animation.
- SVG cup outline with stroke-dashoffset fill animation (pour keyframe)
- pour: stroke-dashoffset 100→0 over 3s ease-in-out forwards
- Label below: "Awaiting M-Pesa Confirmation..." JetBrains Mono
- Show SVG + CSS only. Under 40 lines.
```

---

## STEP 4 — THE LIBRARY (`strategy.dullugroup.co.ke`) — HORIZONTAL LOGIC TREE

**Goal:** Horizontal scroll environment. SVG logic tree grows rightward on user selection. UBUNTU OS diagnostic outcomes.

**Build in this order:**

```
4a: Horizontal scroll track.
- .library-track: display flex, flex-direction row, width max-content, 
  height 100vh
- Wheel event maps vertical scroll to horizontal scrollLeft (deltaY * 1.2)
- Touch swipe and mouse drag also mapped
- Show scroll controller only. Under 30 lines.

4b: Logic tree SVG component.
- Nodes: circles, Cormorant Garamond labels
- Branches: path elements with stroke-dashoffset animated on selection
- Tree grows rightward. Each selection adds one new panel (100vw) to track.
- Initial state: one root node — "What is your primary structural problem?"
- Show the tree renderer + one branch expansion. Under 80 lines.

4c: Wire UBUNTU OS diagnostic outcomes as leaf nodes.
- Outcomes: SGC (Structural Governance Crisis), Delegation Deficit, 
  Semantic Decay, Formalisation Trap, Bandwagon Virus
- Each leaf: outcome label + 2-line definition in DM Sans 1rem
- Show outcome constant + leaf component only.

4d: Add atmosphere overrides for Library.
- background: #EDE9E1 (parchment-2)
- Grain opacity doubled: 0.06
- No other changes to global styles — scope to library layout only
- Show scoped CSS module or layout.tsx override only.
```

---

## STEP 5 — THE VAULT (`vault.dullugroup.co.ke`) — TWO-TIER MEMBER PORTAL

**Concept:** The Vault is not a community where members know each other.
It is a private, parallel experience — like every member has their own copy
of the same room. Think Alex Hormozi's course portal: individual, sovereign,
no social feed. The connection is to Ian and the content, not to each other.

**Two access tiers — driven by Supabase user metadata:**

```
TIER 1 — MEMBER (vault_tier = 'member')
Granted automatically on any product purchase (Stripe/Daraja webhook).
Unlocks:
  - Access to all products they have purchased
  - Download of purchased items (PDFs, templates, course files)
  - No downloads of items they haven't bought
  - No Architecture Memo, no Gap Score, no direct Ian access

TIER 2 — SOVEREIGN (vault_tier = 'sovereign')
Requires a separate paid Vault subscription (recurring, KES/USD).
Unlocks everything in Tier 1, plus:
  - All Vault-exclusive content (not sold individually)
  - Architecture Memo (their personal strategy document)
  - Live Gap Score (Supabase Realtime, updated by Ian)
  - Direct access channel to Ian (private Telegram thread or 
    dedicated contact form — one message per week limit)
```

**Supabase schema additions needed:**

```sql
-- Run as diff only, do not drop existing tables
ALTER TABLE profiles ADD COLUMN vault_tier text DEFAULT 'none' 
  CHECK (vault_tier IN ('none','member','sovereign'));

CREATE TABLE vault_purchases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  product_id text NOT NULL,
  product_name text,
  file_path text,        -- Supabase Storage path
  purchased_at timestamptz DEFAULT now()
);

CREATE TABLE vault_exclusive_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content_mdx text,
  published_at timestamptz DEFAULT now()
);

-- RLS: members see only their own purchases
-- RLS: sovereign tier sees vault_exclusive_content
-- RLS: vault_documents (Architecture Memo) — sovereign only
-- RLS: gap_scores — sovereign only
```

**Build in this order, one per prompt turn:**

```
5a: The Door (pre-auth).
- Centred: minimal SVG lock icon (2–3 paths, hand-drawn weight)
- Italic prose: "This room is by invitation." Cormorant Garamond
- Single underlined email input — sends magic link on Enter
- No button text. No labels. No form chrome.
- After send: "A key has been sent." — same font, fades in.
- Show component only. Under 35 lines.

5b: Tier detection middleware.
- On auth: read vault_tier from profiles table
- Redirect logic:
  - vault_tier = 'none' → /vault/upgrade (purchase or subscribe page)
  - vault_tier = 'member' → /vault/library (their purchases)
  - vault_tier = 'sovereign' → /vault/sovereign (full interior)
- Show middleware.ts diff only. Under 25 lines.

5c: The Member Library (/vault/library) — Tier 1 interior.
- Fetch vault_purchases where user_id = auth.uid()
- List format: product name, purchase date, download button
- Download button: generates signed Supabase Storage URL 
  (expires in 60 seconds — single-use download link)
- No download available if product not in vault_purchases for that user
- Tier upgrade prompt at bottom: "Unlock the full estate — 
  [Vault Sovereign subscription]" in cognac italic
- Show page + signed URL API route. Under 70 lines total.

5d: The Sovereign Interior (/vault/sovereign) — Tier 2 interior.
- UUID displayed top-right: "VAULT-[UUID]" JetBrains Mono
- Four rooms rendered as vertical scroll sections (not tabs):
  
  Room 1 — The Archive (their purchases + exclusive content)
  - Same download list as 5c PLUS vault_exclusive_content rows
  - Exclusive items labeled: "· SOVEREIGN" in cognac JetBrains Mono
  
  Room 2 — The Memo (Architecture Memo)
  - Fetch from vault_documents where client_id = auth.uid()
  - Render as long-form prose: max-width 680px, centred, line-height 1.9
  - Print stylesheet: clean A4, no UI chrome
  
  Room 3 — The Gap Score
  - Large Cormorant Garamond number: clamp(5rem, 15vw, 12rem)
  - Supabase Realtime subscription to gap_scores table
  - Below: "GAP SCORE · LIVE" JetBrains Mono 0.65rem
  - Breathing cognac dot to the left: shows data is live
  
  Room 4 — The Line (Direct Ian access)
  - Single textarea: "Leave a message for Ian."
  - Submit sends to Telegram via Make.com webhook
  - Rate limit: 1 message per 7 days (enforced in Supabase via 
    last_message_at column on profiles)
  - After send: "Received. Ian will respond within 72 hours."
  - Show component only. Rate limit check in server action.

- Show full page structure + Room 1 only in first pass. 
  Subsequent turns build Room 2–4 as diffs.

5e: Stripe webhook → vault_tier upgrade.
- On checkout.session.completed:
  - If price_id matches Vault Sovereign product: set vault_tier = 'sovereign'
  - If price_id matches any other product: set vault_tier = 'member' 
    (if not already 'sovereign'), INSERT into vault_purchases
- Show webhook handler only. Under 50 lines.

5f: Daraja webhook → same vault_tier logic as 5e.
- On M-Pesa callback (ResultCode = 0):
  - Match BillRefNumber to product_id
  - Same tier + purchase insert logic
- Show handler only. Under 40 lines.
```

**What The Vault is NOT:**
- No member directory. No "who else is in here."
- No comments on content. No reactions.
- No shared feed or activity stream.
- Every member's Vault is their own private room.
  The only shared element is Ian — and even that is 1-to-1.

**The feeling:** You bought a key to a private estate.
You walk in. Your purchases are on the shelf.
If you're Sovereign, your personal strategy document is on the desk,
your score is on the wall, and there's a direct line to Ian.
Nobody else is in this room. It is yours.

---

## STEP 6 — ARTICLE / CONTENT EMBEDDING (Zero Bounce)

**Goal:** Embed newsletter articles, DR. DULLU content, and long-form pieces without external redirects or layout shift.

```
6a: Article rendering strategy.
- Articles stored in Supabase as MDX in content_articles table
- Use next-mdx-remote for server-side rendering
- Custom MDX components: all headings use Cormorant Garamond, 
  all body text DM Sans, blockquotes use the pressed-ink style
- Show MDX renderer component + custom component map. Under 50 lines.

6b: Article list page on media.dullugroup.co.ke/articles.
- ISR with revalidate: 3600 (1hr)
- List: title, pillar code badge (P1/P2/P3/P4/VOC), date, read time
- No cards. Prose list format — each entry is a text row with cognac 
  hover underline
- Show page component + Supabase query. Under 50 lines.

6c: Article detail page — zero layout shift embedding.
- Dynamic route: /articles/[slug]
- generateStaticParams for known slugs (SSG), fallback: 'blocking' for new
- No iframe embeds. All content server-rendered inline.
- Show route + generateStaticParams. Under 40 lines.

6d: MailerLite newsletter archive sync.
- Make.com scenario: trigger on MailerLite campaign_sent webhook
- Action: insert campaign HTML into Supabase content_articles 
  with source: 'newsletter'
- Show Make.com webhook payload schema + Supabase insert structure only.
  No code — this is a Make.com config, not a code task.
```

---

## STEP 7 — SECURITY HARDENING

**Goal:** Highest reasonable security for a Cloudflare + Vercel + Supabase stack.

```
7a: Supabase RLS audit.
- Show RLS policies for: diagnostics, vault_documents, gap_scores, 
  content_articles tables
- Pattern: public can SELECT published content_articles only; 
  all other tables require auth.uid() match
- Show SQL only. One policy per table. Under 40 lines total.

7b: API route protection.
- All /api/payment/* routes: verify request comes from Cloudflare 
  (CF-Connecting-IP header + shared secret in env)
- Show middleware check pattern only. Under 20 lines.

7c: Vercel edge config.
- next.config.ts: 
  - Content-Security-Policy header (allow Supabase, Stripe, Cloudflare only)
  - X-Frame-Options: DENY
  - Strict-Transport-Security
- Show headers config block only. Under 30 lines.

7d: Cloudflare WAF rules (describe only — no code).
- Rate limit /api/payment/* to 10 req/min per IP
- Block non-CF-proxied requests to Vercel origin 
  (origin-pull secret in Vercel env)
- Country-based Stripe/Daraja routing already handled in 3g
```

---

## STEP 8 — AUTOMATION LAYER (Make.com)

**Goal:** Connect content creation → distribution → CRM without manual steps.

```
8a: MailerLite subscriber sync.
- Trigger: Supabase webhook on diagnostics INSERT where paid = true
- Action: Add subscriber to MailerLite group "Paid Diagnostics"
- Show Make.com scenario structure as a numbered action list only.

8b: Telegram notification (Stella channel).
- Trigger: any diagnostics INSERT (paid or free)
- Action: POST to Telegram Bot with client name, score, and payment status
- Show the Make.com HTTP module config + message template only.

8c: Content batch trigger.
- Trigger: Manual (Ian runs batch from Notion or Telegram command)
- Actions: 1) Fetch draft articles from Supabase 2) Format as MailerLite 
  campaign 3) Set status to 'scheduled' in Supabase
- Show scenario action list only. No code.
```

---

## ADDITIONAL STACK RECOMMENDATIONS

Beyond your current setup, add these — all integrate directly:

| Tool | Purpose | Why |
|---|---|---|
| **Resend** | Transactional email (magic links, receipts) | Better deliverability than Supabase default SMTP |
| **Upstash Redis** | Rate limiting + session caching at edge | Prevents Supabase hammering on high traffic |
| **Sentry** | Error monitoring | Catches edge function failures silently |
| **Axiom** | Log drain from Vercel | Replaces Vercel's 1-day log retention |
| **Trigger.dev** | Background jobs (PDF generation, Telegram bot) | Cleaner than Make.com for code-adjacent tasks |
| **Polar.sh** | Digital product sales (alternative to Gumroad) | Better Africa/KES support, no PayPal dependency |

---

## COMPLIANCE CHECKLIST (Run Before Every Commit)

```
UI:
[ ] No dark background with glowing elements
[ ] No rounded pill buttons
[ ] No card grid layouts — prose and columns only
[ ] No Inter, Poppins, Space Grotesk, Montserrat
[ ] No spring/bounce animations — settle curves only (cubic-bezier(0.25,0.46,0.45,0.94))
[ ] No top navigation bar — portal links at bottom of Foyer only
[ ] Grain layer present on all pages (body::after, opacity 0.038)
[ ] Luminance cursor tracking active on desktop

Security:
[ ] No API keys in client-side code
[ ] All /api/* routes behind Cloudflare origin-pull secret check
[ ] Supabase RLS enabled on all tables
[ ] CSP header present in next.config.ts
[ ] Magic link expiry set to 15 minutes max

Performance:
[ ] Foyer: Lighthouse score ≥ 95 (SSG, zero JS on first paint)
[ ] Studio/Library: LCP < 2.5s (SSR with edge caching)
[ ] No layout shift on article embed (content pre-rendered server-side)
[ ] No iframes for content embedding
```

---

## SESSION RESTART ANCHOR

> Paste this at the top of any new AI IDE session:

"We are building dullugroup.co.ke — a sovereign digital estate (Parchment & Bean aesthetic, no dark glass UI). Stack: Next.js 15 App Router, Supabase, Cloudflare, Vercel. Legacy code exists. Patch only — no rewrites. We are currently on Step [X] of the master build prompt. The constraint this session: [state the specific file or component]. Show diffs or minimal patches only."
