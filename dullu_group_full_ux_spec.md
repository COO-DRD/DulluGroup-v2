# DULLU GROUP — FULL UX/UI SPECIFICATION
### Every Page · Every Interaction · DB Schema · Data Flow · Cost Breakdown
### Version 1.0 — Compiled by Stella

---

## PART 0 — DESIGN SYSTEM

### Light Mode Palette (Primary)
```
--parchment:    #F5F2ED   ← page background
--parchment-2:  #EDE9E1   ← elevated surfaces, Library bg
--parchment-3:  #E3DDD4   ← deep sections, hover states
--bean:         #2D241E   ← primary text, headlines
--bean-2:       #3D3028   ← body text
--bean-muted:   rgba(45,36,30,0.45)  ← labels, secondary text
--cognac:       #8B4513   ← single accent: links, underlines, active states
--cognac-light: rgba(139,69,19,0.12) ← hover backgrounds
--stella:       #C8A96E   ← AI states only
--border:       rgba(45,36,30,0.10)  ← all borders
```

### Dark Mode Palette (Toggled)
```
--parchment:    #1C1712   ← inverted room
--parchment-2:  #241E18
--parchment-3:  #2D2620
--bean:         #F0EBE3   ← text becomes light cream
--bean-2:       #D9D0C5
--bean-muted:   rgba(240,235,227,0.45)
--cognac:       #C4763A   ← slightly brighter in dark
--cognac-light: rgba(196,118,58,0.12)
--stella:       #D4B882
--border:       rgba(240,235,227,0.10)
```

Dark mode is NOT a glass/neon dark mode. It is the same estate at night.
Warm dark ink walls, cream text, the same cognac accent. Never blue-dark.

### Typography
```
Display:  Cormorant Garamond — titles, manifestos, large numbers
Body:     DM Sans — paragraphs, descriptions, UI labels
System:   JetBrains Mono — UUIDs, data, system states, progress labels
```

### Motion Laws
1. Nothing pops. Enter: cubic-bezier(0.25,0.46,0.45,0.94), translateY(20px)→0
2. Nothing disappears instantly. Exit = enter duration × 1.4
3. One element moves at a time. Sequence, never stack.
4. Scroll has inertia. Lerp factor 0.08, deltaY × 0.8 accumulation.
5. Dark mode toggle: cross-fade 300ms. No flash. No jump.

### Dark Mode Toggle Behaviour
- Toggle lives bottom-right of every page: small SVG sun/moon icon
- On click: CSS class `[data-theme="dark"]` added to <html>
- Preference saved to localStorage ('dullu-theme')
- On load: read localStorage, apply before first paint (in <head> script)
- Transition: body background, all CSS vars cross-fade 300ms

---

## PART 1 — THE FOYER (dullugroup.co.ke)

### Purpose
Establish authority. Route the right guest to the right room.
This is not a landing page. It is an entrance hall.

### Rendering: SSG (Static Site Generation)
Rebuilt at deploy. No server load. Zero cost to serve.

---

### SECTION A — THE ENTRANCE

**Visual state:**
- Full viewport height
- Centred logo: "DULLU GROUP" in Cormorant Garamond, 3rem, letter-spacing 0.3em
- Below logo: 1px full-width cognac horizontal rule, width animates 0→100% on load (0.6s draw)
- Below rule: 40vh of parchment silence — nothing
- No hero text. No CTA. No subheading.

**User interactions:**
- Page load → cognac rule draws left to right (draw keyframe, 0.6s)
- Mouse moves anywhere → luminance gradient follows cursor position (warm light pool)
- Scroll down → lerp scroll begins, sections settle into view
- Dark mode toggle (bottom-right) → theme switches, all vars cross-fade 300ms

---

### SECTION B — THE MANIFESTO

**Visual state:**
- max-width: 65ch column, centred
- Cormorant Garamond, clamp(1.3rem, 2.2vw, 1.9rem), line-height 1.7
- Two paragraphs, separated by 3rem gap
- Pressed ink text-shadow: 0 0.5px 0 rgba(45,36,30,0.15)

**Copy:**
Para 1: "The Dullu Group is a strategy and media infrastructure for founders
who have outgrown generic business advice."

Para 2: "We diagnose structural problems. We build sovereign systems.
We do not manage — we install architecture."

**User interactions:**
- Scroll into view → each paragraph settles in with opacity 0→1, translateY 20px→0
- No click actions in this section

---

### SECTION C — THE ENTITIES

**Visual state:**
- Two panels side by side, 40/40 split with 20% gap
- Left: Ian portrait — grayscale, mix-blend-mode: multiply, grain overlay
- Right: Stella presence — warm radial glow, breathing animation

**Ian panel interactions:**
- Hover → grain opacity increases from 0.4 → 0.6 (more depth, 200ms)
- Click → nothing. Ian is not clickable. He is present.

**Stella panel interactions:**
- On page load → breathe animation begins (scale 1→1.05, 4s infinite)
- Hover → glow radius expands slightly (200ms ease)
- Click → nothing. Stella is environmental, not interactive.

**Labels (both panels):**
- Ian: "IAN DULLU · BUSINESS PATHOLOGIST" — JetBrains Mono 0.65rem, below panel
- Stella: "STELLA · CHIEF OPERATING OFFICER · AI" — same style

---

### SECTION D — THE THREE PORTALS

**Visual state:**
- Three lines of text, left-aligned, 3rem gap between each
- Cormorant Garamond italic, 1.3rem
- No navigation bar. These are the only navigation elements on the page.

**Each portal link interactions:**

→ *The Studio* (media.dullugroup.co.ke)
- Hover → cognac underline draws left to right (0.4s), page dims 8%
- Click → page dims to 15%, then navigation (300ms total before route change)
- Route change → lerp scroll resets, next page settles in

→ *The Library* (strategy.dullugroup.co.ke)
- Identical hover/click behaviour to Studio

→ *The Vault* (vault.dullugroup.co.ke)
- Identical hover/click behaviour
- Extra label: "(By Invitation)" in JetBrains Mono 0.65rem, muted
- If user is already authenticated: label changes to "(Welcome back)" and cognac dot pulses

**Page dim behaviour:**
- Fixed overlay div, background rgba(45,36,30,0), transition 300ms
- Hover: 0 → 0.08 opacity
- Click: 0.08 → 0.15 → navigate

---

### SECTION E — THE FOOTER

**Visual state:**
- Cognac 1px rule full width
- Single line: "© DULLU GROUP · NAIROBI" left | "UBUNTU OS" right
- JetBrains Mono 0.65rem, bean-muted colour

**Interactions:**
- "UBUNTU OS" hover → cognac colour, cursor default (not pointer — it is a mark, not a link)

---

## PART 2 — THE STUDIO (media.dullugroup.co.ke)

### Purpose
Diagnostic intake machine. Converts visitors into paying clients.
Funnel: Questions → Stella scans → blurred result → payment → unlock.

### Rendering: SSR
Fresh on every request. Required for diagnostic session state.

### Sub-pages
```
/                 → The Intake (diagnostic form)
/articles         → Article archive
/articles/[slug]  → Single article
/youtube          → YouTube content embed page
/diagnostic/[id]  → Saved diagnostic result (post-payment)
```

---

### PAGE: / (THE INTAKE — Diagnostic Form)

**Phase 0 — Entry state:**
- No nav. No header. Just a progress bar (cognac line, 0% width) at bottom of viewport
- "START THE DIAGNOSTIC" — Cormorant Garamond italic, centred, 2rem
  Subtext: "10 questions. Stella reads the answers. You receive a gap score."
  JetBrains Mono 0.65rem, muted
- Below: single cognac underlined text link "Begin →"

**Begin → click interaction:**
- Page scrolls to Q1 with weighted lerp
- Progress bar activates (cognac, 0% width)
- Question 1 settles in from translateY(20px)

**Phase 1 — Question Flow (Q1–Q10):**

Each question occupies 100vh. One at a time.

Layout per question:
- Question number: "01 / 10" — JetBrains Mono, top-left, muted
- Question text: Cormorant Garamond, clamp(1.8rem, 4vw, 3.5rem), centred, max-width 600px
- Input: single underlined field, no label, no border box — just a 1px bottom line
  OR: radio dots for scale/select questions — minimal circles, fill with cognac on select
- "Next →" text link, bottom-right, fades in after input has value

**Per-question interactions:**

Q1 (text): "What is your business called?"
- Type → input value shows in bean colour
- Press Enter OR click "Next →" → Q1 fades out (0.4s), Q2 settles in (0.4s), progress bar advances 10%

Q2 (text): "What does it do in one sentence?"
- Same as Q1

Q3 (scale 1–5): "How clearly are roles defined in your team?"
- 5 minimal circles, numbered 1–5
- Click circle → fills with cognac, label appears below: "1 = None / 5 = Fully defined"
- Auto-advances after 0.8s delay (no need to click Next for radio questions)

Q4 (select): "What is your biggest operational pain?"
- 4 options displayed as vertical list of text links
- Hover → cognac, click → selected state (cognac bullet appears), auto-advances 0.6s

Q5 (text): "How many people work with you?"
- Number input. Underlined. Enter to advance.

Q6 (scale 1–5): "How well does your team execute without you?"
- Same as Q3

Q7 (select): "Which best describes your revenue model?"
- Options: Consulting / Products / Both / None yet
- Same as Q4

Q8 (text): "What did you try to fix this that didn't work?"
- Textarea-style, underlined, 3 lines max visible
- Enter to advance

Q9 (scale 1–5): "How close are you to structural breakdown?"
- Same as Q3. This one matters for the SGC diagnosis.

Q10 (text): "What would a solved version of your business look like?"
- Final question. Longer textarea.
- On Enter or "Submit →": transition to Phase 2

**Progress bar behaviour:**
- Cognac line grows 10% per question answered
- Width transition: 0.4s cubic-bezier(0.4,0,0.2,1)
- At 100%: brief pulse (opacity 1 → 0.6 → 1, 0.3s) then Phase 2 begins

**Back navigation:**
- Swipe right (mobile) or press Backspace on empty field → previous question
- No visible "back" button — gesture/keyboard only

---

**Phase 2 — Stella Scanning:**

- All questions fade out simultaneously (0.4s)
- Black parchment overlay settles in (opacity 0→1, 0.4s)
- Stella orb appears: 200×200px warm radial glow, scan-path animation (8s loop)
  Scans across viewport in a slow triangle path
- Text below orb: "STELLA IS READING · DIAGNOSTIC IN PROGRESS"
  JetBrains Mono 0.65rem, typing animation (cursor blink, 2s)
- Duration: 4 seconds minimum (feels deliberate, not instant)
- Progress sub-label counts through: "READING GOVERNANCE SIGNALS..."
  → "CROSS-REFERENCING UBUNTU OS PATTERNS..."
  → "CALCULATING GAP SCORE..."
- After 4s: Stella orb fades out, Phase 3 begins

---

**Phase 3 — The Gate (Blurred Result):**

- Diagnostic result card renders but is blurred (filter: blur(8px))
- Result shows: Gap Score number (large), 3 detected pathologies (UBUNTU OS terms)
  Heat map grid of 10 question scores — all visible but unreadable through blur
- Overlay panel (frosted parchment, no blur on overlay itself):
  Centre of viewport, architectural corners (border-radius: 2px)
  Text: "Your gap score is ready."
  Cormorant Garamond italic, 1.4rem
  Sub: "Unlock the full diagnostic report."
  Two payment options stacked:
  "KES 8,999 via M-Pesa" — cognac text link
  "$70 via Card" — cognac text link, smaller
  Muted: "One-time payment. Instant access."

**KES 8,999 via M-Pesa click:**
- Modal settles in (not popup — it slides up from bottom, 300ms)
- Phone number input (underlined, no chrome)
- "Send payment request →" text link
- On submit: STK Push sent to phone, modal shows wait state:
  SVG espresso cup outline, stroke-dashoffset fill animation (pour, 3s)
  "Awaiting M-Pesa Confirmation..." JetBrains Mono
  Polling Supabase every 3s for payment confirmation
- On confirmation: blur removes (filter: blur 8→0, 0.8s ease)
  Cognac line draws across bottom of screen (confirmed signal)
  Overlay fades out

**$70 via Card click:**
- Cloudflare CF-IPCountry check (server-side)
- Stripe Checkout opens in new tab (not embedded — keep the estate clean)
- On Stripe success webhook: same blur removal
- Tab auto-closes after 3s with message: "Payment confirmed. Return to your diagnostic."

---

**Phase 4 — Unlocked Result (/diagnostic/[id]):**

Full page result. Saved in Supabase. Shareable by direct URL (auth-gated).

Sections:
1. Gap Score — large Cormorant Garamond number (0–100), cognac if < 40, bean if > 60
2. Primary Diagnosis — UBUNTU OS pathology name + 2-sentence definition
3. Secondary signals — 3 supporting patterns detected
4. Heat Map — 10-row grid, each row = one question score, visualised as cognac fill bar
5. Recommended next step — one of: "Book a Strategy Session" / "Enter the Library" / "Begin the Studio Audit"
6. CTA: "Save this to your Vault →" (creates Vault account, links diagnostic)

Interactions on result page:
- Print button (bottom, JetBrains Mono) → print stylesheet fires, clean A4
- Share button → copies URL to clipboard, "Link copied." fades in 0.6s then out
- "Save to Vault →" → if no Vault account: magic link sent, diagnostic linked on auth
  If Vault account exists: diagnostic added to their record silently, "Saved." appears

---

### PAGE: /articles

**Visual state:**
- No header. No nav. Just content.
- Title: "The Archive" — Cormorant Garamond, clamp(3rem,8vw,6rem), top of page
- Cognac 1px rule below title
- 24px gap then article list

**Article list item (per article):**
- Layout: [Pillar badge] [Title] [Date] [Read time]
- Pillar badge: P1/P2/P3/P4/VOC — JetBrains Mono, cognac-light bg, cognac text
- Title: Cormorant Garamond, 1.4rem, bean colour
- Date + read time: DM Sans 0.8rem, muted
- No card border. List items separated by 1px rule.
- No excerpts, no thumbnails — titles only. The archive is clean.

**Interactions:**
- Hover article row → full row bg shifts to parchment-3 (150ms), title turns cognac
- Click → navigate to /articles/[slug], current page dims then fades

**Filtering (top of list):**
- Five text links: ALL / P1 / P2 / P3 / VOC
- Active filter: cognac underline draws below it
- Click filter → list filters instantly (client-side, all articles loaded)
- No page reload. No spinner.

**Load more:**
- Initially shows 20 articles
- "Load more →" text link at bottom
- Click → next 20 settle in below (no full page reload)

---

### PAGE: /articles/[slug]

**Visual state:**
- No nav. Clean reading environment.
- Pillar code + date: top-left, JetBrains Mono muted
- Title: Cormorant Garamond, clamp(2.5rem,6vw,5.5rem), max-width 680px
- Cognac 1px rule below title, full width
- Body: DM Sans 1rem, line-height 1.9, max-width 680px, centred

**Scroll behaviour:**
- Reading progress: cognac line at top of viewport, grows as user scrolls
- (Same component as diagnostic progress bar — reused)

**Article body interactions:**
- External links: cognac colour, underline on hover, open in new tab
- Image blocks: settle in as they enter viewport (opacity 0→1, translateY 20→0)
- Blockquotes: left border 2px cognac, Cormorant Garamond italic, indented
- Code blocks (if any): JetBrains Mono, parchment-3 bg, no syntax colours — keep warm

**End of article:**
- Cognac rule
- "Filed under: [Pillar name]" — JetBrains Mono muted
- "← Back to Archive" — text link, cognac on hover
- "Next: [Next article title] →" — text link if next article exists
- If Vault member: "Save to Vault →" appears (adds to their reading list)

**Share interaction:**
- No social share buttons. One option: "Copy link" — text link, bottom-right
- Click → URL copied, "Copied." fades in 1s then out

---

### PAGE: /youtube

**Purpose:** Embed YouTube content without bounce. User stays in the estate.

**Visual state:**
- Title: "The Recordings" — Cormorant Garamond
- Sub: "Field notes in motion." — DM Sans italic
- Grid: 2 columns on desktop, 1 on mobile
- Each video: thumbnail image (loaded from YouTube oEmbed API, no iframe until click)
  Below thumbnail: title (DM Sans 0.9rem), duration (JetBrains Mono muted)
  No YouTube branding visible until video plays

**Interactions:**
- Hover thumbnail → subtle scale 1→1.02 (200ms), cognac border appears (1px)
- Click thumbnail → YouTube iframe loads IN PLACE (replaces thumbnail)
  Iframe has no controls bar chrome — using youtube-nocookie.com embed
  Aspect ratio preserved via padding-bottom trick
  Video autoplays on click
- Click outside playing video → video pauses, returns to thumbnail state

**Data source:** YouTube Data API v3 (free tier: 10,000 units/day — sufficient)
Videos fetched at build time (ISR, revalidate every 6 hours)
Stored in Supabase youtube_cache table to avoid API limit hits

---

## PART 3 — THE LIBRARY (strategy.dullugroup.co.ke)

### Purpose
Deep diagnostic. Logic tree. Horizontal scroll exploration.
The user works through a decision tree and arrives at an UBUNTU OS diagnosis.

### Rendering: SSR

### Sub-pages
```
/          → The Logic Tree (main experience)
/outcomes  → All possible diagnoses listed (static reference)
```

---

### PAGE: / (THE LOGIC TREE)

**Visual state:**
- Background: parchment-2 (#EDE9E1) — one shade warmer/deeper than Foyer
- Grain doubled: opacity 0.06
- Horizontal scroll track: 100vh tall, scrolls right
- First panel (100vw): root question displayed in centre
- No nav, no header

**Entry interaction:**
- Page load → "THE LIBRARY" label fades in top-left (JetBrains Mono, muted)
- Root question settles in: "What is the primary condition of your business?"
  Cormorant Garamond, large, centred
- 4 answer options appear below as text links (0.3s stagger between each)

**Scroll mapping:**
- Mouse wheel vertical → track scrolls right (deltaY × 1.2)
- Touch swipe horizontal → natural
- Touch swipe vertical → mapped to horizontal
- Mouse drag on desktop (click + drag) → scrolls track

**Node selection interaction:**
- Hover option → cognac colour, cursor pointer
- Click option → 
  1. SVG branch path draws from current node toward right (stroke-dashoffset animation, 0.5s)
  2. New panel slides in from right (translateX 100px→0, 0.4s settle curve)
  3. New question appears in new panel
  4. Track expands to accommodate new panel width

**SVG tree (visible in background):**
- Nodes: circles, 40px diameter, 1px cognac border
- Selected nodes: cognac fill
- Branch lines: 1.5px, bean-muted colour, draw on selection
- Tree grows rightward. Each answer adds one branch + one new node.
- Visible behind the text panels (z-index: -1, opacity 0.4)

**Back navigation:**
- Swipe left → previous panel
- Backspace key → previous question, branch un-draws (reverse animation)
- No visible back button

**Outcome reached (leaf node):**
- Final panel uses full parchment-3 background (darker, signals arrival)
- UBUNTU OS diagnosis name in large Cormorant Garamond
- 3-paragraph description of the pathology
- Recommended action: text link → Studio diagnostic / Vault / Strategy Session
- Small print: "Diagnosis based on UBUNTU OS methodology."

**Available diagnoses:**
- Structural Governance Crisis (SGC)
- Delegation Deficit
- Semantic Decay
- Formalisation Trap
- Bandwagon Virus
- Founder Bottleneck (additional)
- Revenue Misalignment (additional)

---

### PAGE: /outcomes

Static reference page. All diagnoses listed alphabetically with short definitions.
Used for SEO and for clients who want to share their diagnosis.

---

## PART 4 — THE VAULT (vault.dullugroup.co.ke)

### Purpose
Private two-tier member portal. No social layer. Every member's room is their own.

### Rendering: SSR (auth-gated)

### Sub-pages
```
/              → The Door (pre-auth magic link entry)
/upgrade       → Upgrade page (for tier 'none' users)
/library       → Member interior (tier: member)
/sovereign     → Sovereign interior (tier: sovereign)
/sovereign/memo      → Architecture Memo (full page)
/sovereign/score     → Gap Score (full page)
```

---

### PAGE: / (THE DOOR)

**Visual state:**
- Full viewport, centred vertically and horizontally
- SVG lock icon: minimal, 3 paths, hand-drawn weight, 48px, bean colour
- Below icon: "This room is by invitation." — Cormorant Garamond italic, 1.1rem
- Below: single email input — no border box, just 1px bottom underline
  Placeholder: "your@address.com" — bean-muted
- No button. No label. No "Submit" text.

**Interactions:**
- Focus input → underline turns cognac (150ms)
- Type email → standard input behaviour
- Press Enter:
  - Supabase signInWithOtp fires
  - Input fades out
  - "A key has been sent." settles in — Cormorant Garamond italic, same position
  - Lock icon transitions: unlocked state (shackle opens, SVG path animation, 0.5s)
- If email already has Vault account: same flow (magic link sent)
- If email has no account: same flow — account created on magic link click

**Error states:**
- Invalid email format → underline turns to a warm red-brown (#8B3A3A)
  "Please enter a valid address." fades in below, DM Sans 0.8rem
- Rate limited (5 attempts/hour) → "Please wait before requesting another key."

**After magic link click (email → return to Vault):**
- Auth session established
- Middleware reads vault_tier from profiles
- Redirect:
  - tier = 'none' → /upgrade
  - tier = 'member' → /library
  - tier = 'sovereign' → /sovereign

---

### PAGE: /upgrade

For users who have authenticated but have no tier yet.

**Visual state:**
- Centred, max-width 560px
- "You are at the threshold." — Cormorant Garamond italic, 2rem
- Below: two options as prose blocks (not cards):

  Option 1 — Member
  "You have purchased a product. Enter the archive."
  Sub: "If you have made a purchase and are not seeing access, contact us."
  Link: "Check my purchases →" — runs a Stripe/Daraja lookup against email

  Option 2 — Sovereign
  "Become a Vault Sovereign."
  Sub: "Full estate access. Architecture Memo. Direct line to Ian."
  Price: "KES [X] / month or $[X] / month"
  Link: "Enter the estate →" — triggers Stripe/Daraja subscription checkout

**Interactions:**
- "Check my purchases →" → API call to verify purchase records
  If found → vault_tier set to 'member', redirect to /library
  If not found → "No purchases found under this address. [Contact Ian]"
- "Enter the estate →" → Stripe checkout for Sovereign subscription
  On success → vault_tier set to 'sovereign', redirect to /sovereign

---

### PAGE: /library (TIER 1 — MEMBER)

**Visual state:**
- Top-right: user email (JetBrains Mono, 0.65rem, muted)
- Top-right: "VAULT-MEMBER" label (JetBrains Mono, cognac)
- Dark mode toggle (bottom-right, persistent across all Vault pages)
- Page title: "Your Archive" — Cormorant Garamond, 2.5rem
- Cognac rule below title

**Purchases list:**
- Each item: product name (DM Sans 500, 1rem) | purchase date (muted) | "Download →"
- "Download →" link interaction:
  - Click → POST /api/vault/download with product_id
  - Server generates Supabase Storage signed URL (60s expiry)
  - URL returned → browser opens in new tab → file downloads
  - Link enters "processing" state (0.5s), then "Downloaded." text fades in
  - After 3s: link resets to "Download →"
- Hover row → full row background parchment-3

**If no purchases:**
- "Your archive is empty." — Cormorant Garamond italic, muted
- "Browse the Studio →" — text link

**Upgrade prompt (bottom of page, always visible):**
- Cognac rule
- "Unlock the full estate." — Cormorant Garamond italic
- "Sovereign membership includes your Architecture Memo, live Gap Score, and a direct line to Ian."
- "Become Sovereign →" — cognac text link

**Sign out:**
- Bottom-left: "Leave the Vault" — JetBrains Mono muted
- Click → supabase.auth.signOut(), redirect to /

---

### PAGE: /sovereign (TIER 2 — SOVEREIGN)

**Visual state:**
- Top-right: "VAULT-[short UUID]" — JetBrains Mono, 0.65rem
- Top-right: "SOVEREIGN" label — JetBrains Mono, cognac, with small cognac dot
- Vertical scroll through four rooms (not tabs — continuous scroll)
- Room transitions: parchment-3 full-width rule between each room

---

**ROOM 1 — THE ARCHIVE**

Same as /library purchases list PLUS:

Vault-exclusive content section below purchases:
- Header: "SOVEREIGN CONTENT" — JetBrains Mono, cognac
- List of vault_exclusive_content items
- Each: title | "· SOVEREIGN" badge | date | "Read →" or "Download →"
- "Read →" opens article in new page at /sovereign/content/[slug]
- "Download →" same signed URL flow as /library

---

**ROOM 2 — THE MEMO**

- Section label: "YOUR ARCHITECTURE MEMO" — JetBrains Mono, muted
- "Last updated: [date]" — JetBrains Mono, muted
- Link: "Open full memo →" → navigates to /sovereign/memo
- Preview: first 3 sentences of memo, faded (opacity 0.6), no scroll

---

**ROOM 3 — THE GAP SCORE**

- Number: clamp(5rem, 15vw, 12rem), Cormorant Garamond
- Colour: cognac if score < 40 (critical), bean if 40–70, warm green (#5A7A3A) if > 70
- Below: "GAP SCORE · LIVE" — JetBrains Mono, 0.65rem
- Left of label: breathing cognac dot (3px circle, breathe animation) — shows real-time connection
- Supabase Realtime subscription active — score updates without refresh

**Score change interaction:**
- If score changes while on page → number cross-fades (old out 0.3s, new in 0.4s)
- Brief cognac line draws across bottom of viewport (confirmed signal)

---

**ROOM 4 — THE LINE (Direct Ian access)**

- Section label: "A DIRECT LINE" — JetBrains Mono, muted
- Prose: "Ian reads every message. One per week." — DM Sans italic, muted
- Single textarea: underlined, no border box, placeholder: "Leave a message for Ian."
- Below textarea: rate limit indicator — "Next message available: [date]" (if rate limited)
  OR: "Send →" text link (if available)

**Send → interaction:**
- Client-side: check last_message_at from profiles
  If within 7 days → show "You have already sent a message this week." (no server call)
- On submit:
  - POST /api/vault/message
  - Server confirms rate limit (second check)
  - If allowed: insert into vault_messages, update last_message_at, send Telegram notification to Ian
  - Textarea fades out
  - "Received. Ian will respond within 72 hours." settles in (Cormorant Garamond italic)
  - Rate limit indicator updates

---

### PAGE: /sovereign/memo

Full Architecture Memo page.

**Visual state:**
- No UI chrome on this page
- Just the document: max-width 680px, centred, generous margins
- Cormorant Garamond headings, DM Sans body, line-height 1.9
- UUID watermark: bottom-right corner, rotated 90°, JetBrains Mono, opacity 0.08
- "Print" link: bottom, JetBrains Mono — triggers print stylesheet (clean A4, no chrome)
- "← Back to Vault" text link: top-left only

**Print stylesheet:**
- White background (not parchment — for printer ink economy)
- All decorative layers hidden
- UUID watermark visible on print
- Page breaks between major sections

---

## PART 5 — DATABASE SCHEMA

### USERS & AUTH
```sql
-- Managed by Supabase Auth (auth.users)
-- Extended by:

CREATE TABLE profiles (
  id              uuid PRIMARY KEY REFERENCES auth.users(id),
  email           text NOT NULL,
  vault_tier      text DEFAULT 'none' CHECK (vault_tier IN ('none','member','sovereign')),
  stripe_customer_id text,
  last_message_at  timestamptz,
  created_at      timestamptz DEFAULT now(),
  updated_at      timestamptz DEFAULT now()
);
-- RLS: user can only SELECT/UPDATE their own row
```

### DIAGNOSTICS
```sql
CREATE TABLE diagnostics (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users(id),      -- null if anonymous
  session_token   text,                                 -- for anonymous linking
  answers         jsonb NOT NULL,                       -- { q1: "...", q2: 3, ... }
  gap_score       integer,                              -- 0–100
  primary_diagnosis text,                               -- SGC / Delegation Deficit / etc.
  secondary_signals text[],                             -- array of 1–3 UBUNTU OS terms
  paid            boolean DEFAULT false,
  payment_method  text CHECK (payment_method IN ('mpesa','stripe','none')),
  payment_ref     text,
  created_at      timestamptz DEFAULT now()
);
-- RLS: authenticated user can see their own; anonymous via session_token (no RLS, server-side only)
```

### PAYMENTS
```sql
CREATE TABLE payments (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users(id),
  diagnostic_id   uuid REFERENCES diagnostics(id),
  product_id      text,                                 -- for vault purchases
  amount          integer NOT NULL,                     -- in smallest unit (cents / fils)
  currency        text NOT NULL CHECK (currency IN ('KES','USD')),
  method          text NOT NULL CHECK (method IN ('mpesa','stripe')),
  status          text DEFAULT 'pending' CHECK (status IN ('pending','confirmed','failed')),
  external_ref    text,                                 -- Mpesa transaction ID or Stripe payment_intent
  created_at      timestamptz DEFAULT now()
);
```

### VAULT
```sql
CREATE TABLE vault_purchases (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users(id),
  product_id      text NOT NULL,
  product_name    text NOT NULL,
  file_path       text NOT NULL,                        -- Supabase Storage path
  purchased_at    timestamptz DEFAULT now()
);
-- RLS: user sees only their own rows

CREATE TABLE vault_documents (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id       uuid REFERENCES auth.users(id) UNIQUE, -- one memo per client
  title           text,
  content_mdx     text NOT NULL,
  version         integer DEFAULT 1,
  updated_at      timestamptz DEFAULT now()
);
-- RLS: SELECT where client_id = auth.uid()

CREATE TABLE gap_scores (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id       uuid REFERENCES auth.users(id) UNIQUE,
  score           integer NOT NULL CHECK (score BETWEEN 0 AND 100),
  updated_by      text DEFAULT 'ian',
  updated_at      timestamptz DEFAULT now()
);
-- RLS: SELECT where client_id = auth.uid()
-- Realtime: enabled on this table

CREATE TABLE vault_exclusive_content (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  slug            text UNIQUE NOT NULL,
  content_mdx     text,
  file_path       text,                                 -- if downloadable
  type            text CHECK (type IN ('article','download','video')),
  published_at    timestamptz DEFAULT now()
);
-- RLS: SELECT for vault_tier = 'sovereign' only (checked via profiles join)

CREATE TABLE vault_messages (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id         uuid REFERENCES auth.users(id),
  message         text NOT NULL,
  sent_at         timestamptz DEFAULT now(),
  read_by_ian     boolean DEFAULT false
);
-- RLS: user sees only their own rows
```

### CONTENT
```sql
CREATE TABLE content_articles (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  slug            text UNIQUE NOT NULL,
  content_mdx     text NOT NULL,
  pillar          text CHECK (pillar IN ('P1','P2','P3','P4','VOC')),
  source          text DEFAULT 'manual' CHECK (source IN ('manual','newsletter')),
  read_time_mins  integer,
  published_at    timestamptz,
  is_published    boolean DEFAULT false
);
-- RLS: SELECT where is_published = true (public)
-- ISR revalidation tag: 'articles'

CREATE TABLE youtube_cache (
  id              text PRIMARY KEY,                     -- YouTube video ID
  title           text NOT NULL,
  thumbnail_url   text,
  duration        text,
  published_at    timestamptz,
  cached_at       timestamptz DEFAULT now()
);
-- Public SELECT. Updated by Make.com scenario daily.
```

### SUPABASE REALTIME
```
Enabled tables: gap_scores
Channel: gap_scores:client_id=eq.[user_id]
Event: UPDATE
```

### RLS SUMMARY
```
profiles          → SELECT/UPDATE: auth.uid() = id
diagnostics       → SELECT: auth.uid() = user_id
vault_purchases   → SELECT: auth.uid() = user_id
vault_documents   → SELECT: auth.uid() = client_id
gap_scores        → SELECT: auth.uid() = client_id
vault_exclusive   → SELECT: profiles.vault_tier = 'sovereign'
vault_messages    → SELECT: auth.uid() = user_id
content_articles  → SELECT: is_published = true (public, no auth)
youtube_cache     → SELECT: public
payments          → SELECT: auth.uid() = user_id
```

---

## PART 6 — DATA FLOW & CONTENT CALLING CONSISTENCY

### Principle: One Pattern, Every Page

All data fetching follows this hierarchy:

```
STATIC CONTENT (articles, YouTube cache)
  → Fetched at build time via Supabase server client
  → Cached via Next.js ISR (revalidate: 3600)
  → Served from Vercel Edge Network
  → Zero database calls for most visitors

DYNAMIC CONTENT (diagnostics, Gap Score, Vault)
  → Server Component fetches via Supabase SSR client
  → No client-side fetch for initial render (no loading flash)
  → Supabase Realtime used ONLY for Gap Score (one subscription)

USER ACTIONS (payments, messages, downloads)
  → All via Next.js Server Actions or API Routes
  → Never expose Supabase keys to browser
  → All writes go through server
```

### Article Content Pipeline
```
Ian writes in Notion
  → Make.com trigger: Notion page published
  → Make.com: extracts MDX content + metadata
  → Inserts into Supabase content_articles
  → Calls Vercel revalidation webhook (revalidateTag('articles'))
  → /articles page re-generates within 60 seconds
  → Article live, no deploy needed
```

### Newsletter Pipeline (MailerLite → Archive)
```
Ian sends newsletter via MailerLite
  → MailerLite campaign_sent webhook fires
  → Make.com receives webhook
  → Parses HTML → converts to MDX
  → Inserts into content_articles with source='newsletter'
  → Revalidation webhook fires
  → Article appears in archive automatically
```

### YouTube Pipeline
```
Ian publishes YouTube video
  → Make.com watches YouTube channel (RSS trigger)
  → Fetches video metadata via YouTube Data API v3 (free)
  → Upserts into Supabase youtube_cache
  → Revalidation webhook fires for /youtube page
  → No manual work required
```

### Vault Document Pipeline (Architecture Memo)
```
Ian writes/updates client memo (in Notion or directly in Supabase)
  → If Notion: Make.com syncs to vault_documents
  → Supabase UPDATE fires
  → Client's /sovereign/memo page serves fresh content on next load
  → (No ISR needed — SSR on Vault pages, always fresh)
```

### Gap Score Update Pipeline
```
Ian marks item complete in simple admin (Supabase Table Editor or custom UI)
  → gap_scores table UPDATE
  → Supabase Realtime broadcasts UPDATE event
  → Client's Sovereign page receives event (WebSocket, already connected)
  → Score cross-fades to new value without page reload
  → Cognac confirmed signal fires
```

---

## PART 7 — UX ETHICS & STANDARDS

### 1. No Dark Patterns
- No fake urgency ("Only 2 spots left!" — unless actually true and data-driven)
- No pre-checked upsell boxes
- No hiding the unsubscribe or cancel option
- Payment is clear: one-time vs. recurring is always labelled

### 2. Payment Transparency
- KES and USD prices always shown together
- "One-time payment" vs. "Monthly subscription" always stated
- No hidden fees
- Refund policy linked before payment (even if short)

### 3. Data Minimalism
- Only collect: email, diagnostic answers, payment confirmation
- No tracking pixels on the estate (no Facebook Pixel, no Google Tag)
- Cloudflare handles analytics (privacy-first, IP-anonymised)
- No cookie consent banner needed (no third-party cookies)

### 4. Accessibility
- All interactive elements reachable by keyboard (Tab focus)
- Focus states: cognac outline (2px, offset 2px) — visible, not ugly
- Minimum contrast ratio: 4.5:1 for body text (parchment bg + bean text = 9.8:1 ✓)
- Dark mode improves contrast further for low-light users
- Form inputs: aria-label on all underlined inputs (invisible visually, present in DOM)
- Animations: all wrapped in `@media (prefers-reduced-motion: no-preference)`
  → Users with reduced motion get instant transitions, no lerp scroll

### 5. Mobile First
- Lerp scroll disabled on mobile (native scroll is better on touch)
- All tap targets minimum 44×44px
- Bottom-sheet pattern for modals (slides up) — natural for thumbs
- Horizontal Library scroll: disabled on mobile, replaced with vertical accordion

### 6. Performance as Ethics
- A slow site is a hostile site. Every millisecond matters for Kenyan connections.
- Foyer: SSG. Zero server cost. Sub-100ms TTFB from Vercel Edge.
- Images: next/image with WebP, lazy load, priority on above-fold
- Fonts: self-hosted on Vercel (no Google Fonts request — privacy + speed)
- No third-party scripts except: Stripe.js (only on payment pages), Supabase client

---

## PART 8 — COST BREAKDOWN (YOU ARE CURRENTLY BROKE)

### Philosophy
Build on free tiers. Scale only when revenue demands it.
Every tool below has a generous free tier that covers early-stage usage.

---

### MONTHLY COST AT LAUNCH: $0

| Service | Free Tier | Limit Before Cost |
|---|---|---|
| Vercel | Free (Hobby) | 100GB bandwidth, 100 deploys/month |
| Supabase | Free | 500MB DB, 1GB storage, 50k monthly active users |
| Cloudflare | Free | Unlimited bandwidth, WAF, SSL |
| MailerLite | Free | 1,000 subscribers, 12,000 emails/month |
| Make.com | Free | 1,000 operations/month |
| YouTube Data API | Free | 10,000 units/day |
| Resend (email) | Free | 3,000 emails/month |

**Total: $0/month at launch.**

---

### WHEN TO UPGRADE (AND WHAT IT COSTS)

| Trigger | Upgrade | Cost |
|---|---|---|
| >500MB database | Supabase Pro | $25/month |
| >100k visitors/month | Vercel Pro | $20/month |
| >1,000 email subscribers | MailerLite Growing | $15/month |
| >1,000 Make operations | Make Core | $9/month |
| Custom domain email | Resend Pro | $20/month |

**Estimated cost at 1,000 paying customers: ~$69/month**
At KES 8,999 per diagnostic, 1,000 customers = KES 8,999,000 revenue.
$69/month infrastructure = 0.008% of revenue. Negligible.

---

### ONE-TIME COSTS

| Item | Cost |
|---|---|
| Domain (dullugroup.co.ke) | ~KES 2,000/year (already acquired) |
| Cormorant Garamond font | Free (Google Fonts, self-hosted) |
| DM Sans font | Free |
| JetBrains Mono | Free |
| Daraja API (M-Pesa) | Free registration |
| Stripe account | Free (2.9% + $0.30 per transaction) |

**Total one-time cost: ~KES 2,000 if domain already owned. Otherwise KES 4,000.**

---

### WHAT NOT TO PAY FOR (YET)

- ❌ Vercel Pro — not needed until serious traffic
- ❌ Figma paid plan — free tier is enough for solo work
- ❌ GitHub Pro — free public/private repos are sufficient
- ❌ Any CMS subscription — Supabase IS your CMS
- ❌ Lottie/animation libraries — CSS keyframes are free
- ❌ Any AI writing tool — you are the content

---

### REVENUE UNLOCK SEQUENCE

1. **KES 0 → first diagnostic sold** → Daraja/Stripe free tier handles it
2. **10 diagnostics/month** → KES 89,990 → still on $0 infrastructure
3. **First Sovereign subscriber** → monthly recurring begins
4. **100 diagnostics** → KES 899,900 → upgrade Supabase ($25) and MailerLite ($15)
5. **Vault Sovereign at 20 members** → recurring revenue covers all infrastructure costs
   with significant margin

---

## PART 9 — FIGMA DATA FLOW DIAGRAM DESCRIPTION
### (For your designer or for building in Figma/FigJam yourself)

**Title:** DULLU GROUP — Full System Data Flow

**Layout:** Left to right. Three swim lanes (rows):

---

**SWIM LANE 1 (TOP): USER LAYER**
```
[Visitor arrives at dullugroup.co.ke]
  → [Reads Foyer — SSG, no DB call]
  → [Clicks portal]

Three branches from portal click:

Branch A: Studio
  → [Completes diagnostic form (10 questions)]
  → [Answers stored in browser state]
  → [Stella scan animation (4s)]
  → [Blurred result shown]
  → [Chooses payment: M-Pesa OR Stripe]
  → [M-Pesa: STK Push to phone → confirms on phone]
    OR [Stripe: new tab → card payment]
  → [Webhook confirms → blur removed]
  → [Diagnostic saved to Supabase diagnostics table]
  → [User optionally clicks "Save to Vault"]
  → [Magic link sent → Vault access granted]

Branch B: Library
  → [Horizontal scroll logic tree]
  → [Selects answers → SVG tree grows]
  → [Arrives at diagnosis outcome]
  → [Clicks "Book Strategy Session" OR "Enter Vault"]

Branch C: Vault
  → [Enters email → magic link sent]
  → [Clicks magic link → auth session]
  → [Middleware reads vault_tier]
  → [tier=none → /upgrade]
  → [tier=member → /library (purchases + downloads)]
  → [tier=sovereign → /sovereign (full estate)]
```

---

**SWIM LANE 2 (MIDDLE): APPLICATION LAYER**
```
[Next.js App Router]
  Foyer: SSG — built at deploy, served from edge
  Studio: SSR — fresh per request, session state in cookies
  Library: SSR — fresh per request
  Vault: SSR — auth-gated, reads from Supabase on every request

[Server Actions / API Routes]
  /api/payment/mpesa → Daraja STK Push → callback → update payments + diagnostics
  /api/payment/stripe → Stripe Session → webhook → update payments + profiles
  /api/vault/download → verify ownership → Supabase signed URL (60s) → return URL
  /api/vault/message → check rate limit → insert vault_messages → Telegram notify

[Make.com Automation Layer]
  Trigger: Notion publish → insert content_articles → revalidate
  Trigger: MailerLite campaign → insert content_articles → revalidate
  Trigger: YouTube RSS → upsert youtube_cache → revalidate
  Trigger: Payment confirmed → update vault_tier → MailerLite add subscriber
  Trigger: vault_messages insert → Telegram notification to Ian
```

---

**SWIM LANE 3 (BOTTOM): DATA LAYER**
```
[Supabase PostgreSQL]
  profiles ←→ auth.users (1:1)
  diagnostics → profiles (many:1)
  payments → diagnostics + profiles
  vault_purchases → profiles
  vault_documents → profiles (1:1)
  gap_scores → profiles (1:1)
  vault_exclusive_content (no user FK — available to all sovereigns)
  vault_messages → profiles
  content_articles (public)
  youtube_cache (public)

[Supabase Storage]
  bucket: vault-files (private, RLS-gated)
    /purchases/[product_id]/[filename]
    /exclusive/[slug]/[filename]
  bucket: vault-memos (private, RLS-gated)
    /[client_id]/memo.pdf

[Supabase Realtime]
  gap_scores table → broadcasts UPDATE events
  Client subscribes on /sovereign page mount
  Unsubscribes on page unmount

[External Services]
  Daraja API (Safaricom) — M-Pesa STK Push + callback
  Stripe — Card payments + webhooks
  MailerLite — Email sequences + newsletter archive
  YouTube Data API v3 — Video metadata
  Telegram Bot API — Ian notifications
  Resend — Magic link transactional emails
  Cloudflare — DNS + WAF + analytics
  Vercel — Hosting + Edge Functions + ISR
```

---

**CONNECTOR KEY (for diagram):**
```
Solid arrow (→) = data write / user action
Dashed arrow (-->) = data read / query
Double arrow (⇌) = real-time bidirectional
Cognac-coloured connector = payment flow
Bean-coloured connector = auth flow
Stella-gold connector = automation / Make.com
```

---

*End of specification. Version 1.0.*
*Next document: component-library.md (every CSS component with code)*
SPECEOF
