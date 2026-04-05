import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';

// ─── Product Data Type ────────────────────────────────────────────────
export interface Product {
  id: string;
  name: string;
  code: string;
  price: number;
  usd: number;
  type: 'playbook' | 'course' | 'bundle' | 'session' | 'webinar';
  sanePhase: 'scan' | 'architect' | 'install' | 'evolve' | 'all';
  tagline: string;
  description: string;
  ideal: string;
  outcome: string;
  details: string[];
  contents: string[];
  sub: string;
  bundleItems?: { code: string; name: string; price: string }[];
  downloadUrl: string; // stub; replace with real CDN URL when PDFs are ready
  badge?: string;
}

export const products: Product[] = [
  // ─── PLAYBOOKS ──────────────────────────────────────────────────────
  {
    id: 'pb-01',
    code: 'PB-01 · SCAN · PHASE 1 · BESTSELLER',
    name: 'The 48-Hour Business Scan',
    price: 1499,
    usd: 12,
    type: 'playbook',
    sanePhase: 'scan',
    badge: 'BESTSELLER',
    sub: 'PDF PLAYBOOK · INSTANT DELIVERY · FILLABLE TEMPLATE INCLUDED',
    tagline: 'A founder does this alone, in two days, with no consultant. The result is their first real Gap Score.',
    description:
      'Most founders have never actually mapped their own operations. They hold a story about how the business runs — one assembled from memory, shaped by daily fire-fighting, and never stress-tested against reality. This playbook dismantles that story. In 48 hours, working alone, you will produce your first Gap Score: a clinical, 100-point index of your business\'s operational sovereignty. The number will be uncomfortable. That is the point.',
    ideal: 'For: Founders with 3–20 clients experiencing recurring chaos they cannot locate the source of. For anyone who suspects their business runs on their presence rather than on infrastructure.',
    outcome: 'After this: you have a Gap Score you can act on — not a vague sense that something is wrong.',
    details: ['PDF Playbook · 8 sections', 'Fillable Gap Score template (PDF)', 'Delegation Deficit calculator', 'Sync Call Tax worksheet'],
    contents: [
      'What a Gap Score is and how to read it without self-deception',
      'The 5 UBUNTU OS Pathologies — a full self-diagnosis checklist',
      'Mapping your actual process vs your assumed process (they will differ)',
      'Identifying your Delegation Deficit score on a 1–10 scale',
      'The Semantic Decay test — run it with your team in 20 minutes',
      'The Sync Call Tax calculator — your calendar\'s real cost in KES per month',
      'Your personal Gap Score template (fillable PDF, print-ready)',
      'What to do with your score — a specific recommended action per pathology',
    ],
    downloadUrl: '/downloads/pb-01-48hr-business-scan.pdf',
  },
  {
    id: 'pb-02',
    code: 'PB-02 · SCAN · PHASE 1',
    name: 'Why Your Business Breaks at 10 Clients',
    price: 999,
    usd: 8,
    type: 'playbook',
    sanePhase: 'scan',
    sub: 'PDF PLAYBOOK · INSTANT DELIVERY',
    tagline: 'The exact operational fracture points that appear when a founder scales past manual capacity.',
    description:
      'There is a number. For most African service businesses and early-stage startups, it is somewhere between 8 and 15 clients. Below that number, the founder\'s presence holds everything together through force of will. Above that number, the systems that worked — or seemed to work — stop working. This playbook is a clinical explanation of why that happens structurally, and exactly what three systems you need to install before you hit that wall.',
    ideal: 'For: Founders between 3–8 clients who can feel the chaos approaching. For founders who have already passed the fracture point and cannot understand why everything broke at once.',
    outcome: 'After this: you understand why the chaos happened and what to install before it happens again.',
    details: ['PDF Playbook · 6 sections', 'Pre-scale checklist (12 questions)', 'Anonymised case study included'],
    contents: [
      'The Founder-as-CPU problem — why your cognition is the rate-limiting resource',
      'The 10-client fracture point — a clinical anatomy of what breaks and in what order',
      'Manual operations vs infrastructure — the structural difference',
      'The 3 systems every business must install before client 8 (not after)',
      'A pre-scale checklist — 12 questions before you take on new work',
      'Case study: an anonymised Kenyan service business, before and after the fracture',
    ],
    downloadUrl: '/downloads/pb-02-breaks-at-10.pdf',
  },
  {
    id: 'pb-03',
    code: 'PB-03 · ARCHITECT · PHASE 2 · FLAGSHIP',
    name: 'The Sovereign Vocabulary Kit',
    price: 1999,
    usd: 16,
    type: 'playbook',
    sanePhase: 'architect',
    badge: 'FLAGSHIP',
    sub: 'PDF PLAYBOOK + NOTION TEMPLATE · INSTANT DELIVERY',
    tagline: 'Build the UBUNTU OS for your business — a living vocabulary that ends Semantic Decay permanently.',
    description:
      'Semantic Decay is the pathology that nobody notices until it is advanced. It begins when your team uses generic words — "follow up", "check in", "handle it" — where specific words belong. Information degrades at every handoff. Decisions are made on different assumptions. Clients hear something different from what you mean. The UBUNTU OS is the antidote: a proprietary vocabulary system that gives every role, process, and decision in your business a single, unambiguous word that belongs only to you.',
    ideal: 'For: Founders managing a team of 2 or more people. For any business where miscommunication is a recurring problem. For founders who have hired well but still feel like information is consistently lost between people.',
    outcome: 'After this: your team operates on shared, precise vocabulary. Information stops degrading at every handoff.',
    details: ['PDF Playbook · 7 sections', 'Notion Vocabulary OS template (fillable)', '90-minute team workshop guide', '20 most dangerous generic words + sovereign replacements'],
    contents: [
      'What Semantic Decay is and why it costs African businesses more than any other pathology',
      'The UBUNTU OS — Ian\'s proprietary vocabulary framework, fully explained',
      'How to run a Vocabulary Audit with your team (90-minute workshop guide included)',
      'The 20 most dangerous generic words in African business — and their sovereign replacements',
      'Building your own Vocabulary OS — fillable Notion template included',
      'How vocabulary connects to access control, onboarding, and client communication',
      'Maintenance — how to keep the vocabulary precise and alive as the team grows',
    ],
    downloadUrl: '/downloads/pb-03-sovereign-vocabulary-kit.pdf',
  },
  {
    id: 'pb-04',
    code: 'PB-04 · ARCHITECT · PHASE 2',
    name: 'Build Your First Logic Tree',
    price: 1499,
    usd: 12,
    type: 'playbook',
    sanePhase: 'architect',
    sub: 'PDF PLAYBOOK + TEMPLATE · INSTANT DELIVERY',
    tagline: 'Turn your most repeated decision into a tree that runs without you. Your first act of delegation.',
    description:
      'A Logic Tree is not an SOP. An SOP is a document that suggests a behaviour. A Logic Tree is an algorithm that enforces a decision — by a team member, or eventually by a system. The difference is the difference between "we should handle complaints this way" and "complaints are handled this way because the system does not allow any other path." This playbook teaches you to take your most time-consuming repeating decision and turn it into a tree that your team can execute without your involvement.',
    ideal: 'For: Founders who find themselves answering the same questions repeatedly. For anyone whose business cannot make a decision without their direct input. For founders ready to move from advice-giving to architecture-installing.',
    outcome: 'After this: at least one decision in your business runs on a tree, not on your presence.',
    details: ['PDF Playbook · 5 sections', 'Logic Tree mapping template', '2 worked examples (service business + e-commerce)'],
    contents: [
      'What a Logic Tree is — and why it produces a different outcome than an SOP',
      'The 3 decision types that exist in every African business: pricing, delegation, escalation',
      'How to map a decision tree from memory in 45 minutes (guided worksheet)',
      'Turning the tree into enforceable infrastructure using Notion, Airtable, or Make.com — no code required',
      'Worked example 1: a service business pricing decision tree (before/after)',
      'Worked example 2: a complaint escalation tree for an e-commerce operation',
    ],
    downloadUrl: '/downloads/pb-04-logic-tree.pdf',
  },
  {
    id: 'pb-05',
    code: 'PB-05 · INSTALL · PHASE 3',
    name: 'The Async Business',
    price: 1499,
    usd: 12,
    type: 'playbook',
    sanePhase: 'install',
    sub: 'PDF PLAYBOOK · INSTANT DELIVERY',
    tagline: 'Eliminate the Sync Call Tax. A step-by-step guide to async operations built for East African founders.',
    description:
      'The Sync Call Tax is real and measurable. Every hour spent in a meeting that could have been a memo is a billable hour lost, a decision delayed, and knowledge that evaporates when the call ends. For East African founders, this tax is compounded by WhatsApp culture — where the instinct to call, voice-note, or schedule a meeting for any question above minor importance is deeply embedded. This playbook gives you a complete, step-by-step system to move your operations async.',
    ideal: 'For: Founders whose calendars are full and whose output is not matching their hours invested. For anyone managing a remote or hybrid team. For businesses where WhatsApp is the primary operational communication channel.',
    outcome: 'After this: you have a running async system. Your calendar is no longer the bottleneck.',
    details: ['PDF Playbook · 6 sections', 'Sync Call Tax calculator (KES)', '3-week WhatsApp transition plan', 'Client call script included'],
    contents: [
      'Calculating your Sync Call Tax — a real KES number you can compute in 20 minutes',
      'The 4 meeting types that can be eliminated immediately without any loss',
      'The Living Document stack — what tools actually work reliably in Kenya and East Africa',
      'Moving your team off WhatsApp for decisions — a 3-week transition plan with daily steps',
      'The weekly async rhythm — what a Monday to Friday looks like without any calls',
      'How to handle clients who demand calls — a script and a protocol that preserves relationships',
    ],
    downloadUrl: '/downloads/pb-05-async-business.pdf',
  },
  {
    id: 'pb-06',
    code: 'PB-06 · INSTALL · PHASE 3 · UNIQUE TO EAST AFRICA',
    name: 'Daraja for Non-Developers',
    price: 1999,
    usd: 16,
    type: 'playbook',
    sanePhase: 'install',
    badge: 'UNIQUE',
    sub: 'PDF PLAYBOOK · INSTANT DELIVERY',
    tagline: 'The only playbook explaining M-Pesa payment automation to non-technical African founders.',
    description:
      'The Daraja API is Safaricom\'s developer gateway for M-Pesa automation. It is the most powerful financial infrastructure tool available to any business operating in Kenya — and the overwhelming majority of founders who should be using it are not, because every existing guide to Daraja is written by developers for developers. This playbook was written for the founder who collects 50, 100, or 500 M-Pesa payments per month and is still doing it manually, one by one.',
    ideal: 'For: Any Kenyan or East African founder collecting M-Pesa payments. For anyone whose payment reconciliation process involves manually reading M-Pesa notifications. For founders ready to turn payment confirmation into an automated trigger.',
    outcome: 'After this: you understand what Daraja can automate in your business and have a plan to build it.',
    details: ['PDF Playbook · 7 sections', 'Developer brief template', 'Make.com walkthrough (no code)', 'Real cost comparison worksheet'],
    contents: [
      'What Daraja actually is — a plain-language explanation with no technical prerequisites',
      'The 6 M-Pesa flows every Kenyan business should automate (and what each one costs you to do manually)',
      'STK Push vs C2B vs B2C — when to use each and what it takes to set up',
      'Building a payment-triggered automation with Make.com — a full walkthrough, no code',
      'How to brief a developer on a Daraja integration — a ready-to-use brief template',
      'Real cost comparison: manual M-Pesa processing vs automated Daraja pipeline (KES savings calculated)',
      'Case study: a service business collecting 200+ payments per month without touching a phone',
    ],
    downloadUrl: '/downloads/pb-06-daraja-for-non-developers.pdf',
  },
  {
    id: 'pb-07',
    code: 'PB-07 · EVOLVE · PHASE 4',
    name: 'The 90-Day Re-Audit',
    price: 999,
    usd: 8,
    type: 'playbook',
    sanePhase: 'evolve',
    sub: 'PDF PLAYBOOK · INSTANT DELIVERY',
    tagline: 'Run your own quarterly infrastructure check before your business regresses under growth pressure.',
    description:
      'Sovereign infrastructure regresses. This is not a failure of discipline — it is a structural consequence of growth. A business that was healthy at 5 clients develops new Delegation Deficits at 20. New hires arrive without vocabulary onboarding and begin Semantic Decay from day one. A contractor leaves and their access is not revoked immediately, creating a Structural Governance Crisis that takes months to detect. The 90-Day Re-Audit is the maintenance protocol that catches these regressions before they compound into operational crises.',
    ideal: 'For: Any founder who has completed the Scan phase and installed at least one system. For businesses that have grown since their last Gap Score. For founders who sense that something has drifted but cannot locate what.',
    outcome: 'After this: you have an updated Gap Score and a remediation plan for the quarter ahead.',
    details: ['PDF Playbook · 5 sections', '3-hour solo audit protocol', '10 early regression signals checklist'],
    contents: [
      'Why sovereign infrastructure regresses — the 4 growth triggers that create new pathologies',
      'The 90-Day Re-Audit protocol — a full 3-hour self-audit workshop you run alone',
      'Re-scoring your Gap Score — how to compare against your original baseline and read the delta',
      'The 10 early warning signals of a regression event (most are visible 3–6 weeks before the crisis)',
      'When to run the Re-Audit yourself versus when to commission an external audit from Ian',
    ],
    downloadUrl: '/downloads/pb-07-90-day-reaudit.pdf',
  },
  // ─── BUNDLE ─────────────────────────────────────────────────────────
  {
    id: 'pb-bundle',
    code: 'PB-BUNDLE · ALL PHASES · MAXIMUM VALUE',
    name: 'The Sovereign Founder Stack',
    price: 3500,
    usd: 27,
    type: 'bundle',
    sanePhase: 'all',
    badge: 'BEST VALUE',
    sub: '3-PLAYBOOK BUNDLE · SAVE KES 1,497 · INDIVIDUAL VALUE KES 4,997',
    tagline: 'PB-01 + PB-03 + PB-05 — the three highest-leverage playbooks. The fastest path from reactive building to sovereign operations.',
    description:
      'The three playbooks that produce the fastest operational transformation, combined into one purchase. The Scan, the Vocabulary, and the Async protocols — the three changes that affect every founder\'s daily experience of their business within the first 30 days of implementation. The bundle is the recommended entry point for any founder who wants to move through the first two phases of S.A.N.E. without deciding where to begin.',
    ideal: 'For: Founders ready to commit to operational transformation rather than incremental improvement. For anyone who wants to begin the S.A.N.E. framework from the most leveraged entry point.',
    outcome: 'After this: you have scanned your business, installed your vocabulary, and moved async. The three most valuable 30-day actions in one package.',
    details: ['3 full PDF playbooks', 'UBUNTU OS Notion template', 'Fillable Gap Score template', 'Combined 30-day implementation calendar'],
    bundleItems: [
      { code: 'PB-01', name: 'The 48-Hour Business Scan', price: 'KES 1,499' },
      { code: 'PB-03', name: 'The Sovereign Vocabulary Kit', price: 'KES 1,999' },
      { code: 'PB-05', name: 'The Async Business', price: 'KES 1,499' },
    ],
    contents: [
      'All contents of PB-01: The 48-Hour Business Scan (8 sections)',
      'All contents of PB-03: The Sovereign Vocabulary Kit + Notion Template (7 sections)',
      'All contents of PB-05: The Async Business (6 sections)',
      'Combined Gap Score workbook — one document, three tools in sequence',
      'Recommended 30-day implementation calendar',
    ],
    downloadUrl: '/downloads/pb-bundle-sovereign-founder-stack.zip',
  },
  // ─── COURSES ────────────────────────────────────────────────────────
  {
    id: 'course-01',
    code: 'COURSE-01 · ALL PHASES · FLAGSHIP COURSE',
    name: 'The Sovereign Operator',
    price: 12000,
    usd: 92,
    type: 'course',
    sanePhase: 'all',
    badge: 'FLAGSHIP',
    sub: '6-WEEK SELF-PACED · 18 VIDEO LESSONS · COMMUNITY ACCESS',
    tagline: 'The complete S.A.N.E. Framework — from Gap Score to running infrastructure — in six weeks.',
    description:
      'This is the capstone product of the entire DR.DULLU catalog. It takes a founder through all four phases of S.A.N.E. — Scan, Architect, Install, Evolve — with video lessons, worksheets, and a private community. Completing it is the equivalent of a guided, self-directed audit, run by the founder themselves under Ian\'s methodology. The founder who completes this course does not need to understand generic business frameworks. They understand their own.',
    ideal: 'For: Founders who want the complete framework, not just one phase. For anyone who has started with the playbooks and is ready for the full curriculum.',
    outcome: 'After this: you have completed a self-directed audit across all four S.A.N.E. phases and produced the infrastructure to sustain it.',
    details: ['18 video lessons (15–20 min each)', '6 weekly worksheets', 'Gap Score template', 'UBUNTU OS Notion template', 'Logic Tree builder', 'Async transition calendar', 'Community access (cohort)', 'Graduation Gap Score report'],
    contents: [
      'WEEK 1 — Running your first Gap Score: Live diagnosis — 3 lessons + gap score worksheet',
      'WEEK 2 — Pathology mapping: The 5 UBUNTU OS diseases — how to locate and name each one',
      'WEEK 3 — Vocabulary OS + Logic Trees: Build your UBUNTU OS and your first decision tree',
      'WEEK 4 — Async operations: The full transition playbook — moving off WhatsApp and meetings',
      'WEEK 5 — Payment infrastructure: Daraja, automations, client portals — no code required',
      'WEEK 6 — The 90-day protocol: Maintenance, re-audit, and graduation Gap Score comparison',
    ],
    downloadUrl: '/vault', // courses unlock via Vault
  },
  {
    id: 'course-02',
    code: 'COURSE-02 · SCAN · PHASE 1 · CERTIFICATION',
    name: 'Gap Score Certification',
    price: 8000,
    usd: 61,
    type: 'course',
    sanePhase: 'scan',
    badge: 'CERTIFICATION',
    sub: '4-WEEK SELF-PACED · FINAL ASSESSMENT · CERTIFICATE ISSUED',
    tagline: 'Become certified to run Gap Score diagnostics inside your own business, or for clients.',
    description:
      'This course has a dual market. First: founders who want to deeply understand their own operational health, not just receive a number. Second: consultants, operators, and advisors who want to offer Gap Score diagnostics to their own clients, carrying the DR.DULLU methodology into markets Ian will never personally reach. Completing the course and passing the final assessment earns a DR.DULLU Certified Gap Score Analyst credential.',
    ideal: 'For: Founders who want to deeply understand operational diagnostics. For consultants and operators who want to offer Gap Score diagnostics to clients.',
    outcome: 'After this: you are a certified Gap Score Analyst. You can run diagnostics on your own business or commission them for clients.',
    details: ['12 video lessons', '3 annotated case studies', 'Gap Score master template', 'Assessment submission portal', 'Ian\'s written feedback', 'DR.DULLU Certified analyst credential'],
    contents: [
      'WEEK 1 — The Gap Score methodology: Full technical breakdown — how each of the 100 points is derived',
      'WEEK 2 — Running a live scan: Three practice businesses — anonymised case studies with guided scoring',
      'WEEK 3 — Scoring and presenting findings: The Architecture Memo format — how to communicate findings',
      'WEEK 4 — Final assessment: Submit a real Gap Score on a real business — Ian reviews and issues certificate',
    ],
    downloadUrl: '/vault',
  },
  {
    id: 'course-03',
    code: 'COURSE-03 · INSTALL · PHASE 3 · EAST AFRICA ONLY',
    name: 'Build With Daraja',
    price: 9500,
    usd: 73,
    type: 'course',
    sanePhase: 'install',
    badge: 'EAST AFRICA',
    sub: '3-WEEK TECHNICAL · VIDEO + BUILD GUIDES · MAKE.COM WORKFLOWS',
    tagline: 'The only East Africa–specific course on building payment automation with M-Pesa and Make.com.',
    description:
      'The Daraja API is the most powerful financial infrastructure tool available to any business operating in Kenya, Uganda, Tanzania, or Rwanda — and almost no founder is using it correctly. Every existing guide is written by developers for developers. This course was written for the founder who collects M-Pesa payments and is still doing it manually, or the junior developer who knows Daraja exists but has never deployed a real pipeline.',
    ideal: 'For: Founders collecting M-Pesa payments manually. For junior developers ready to build their first Daraja pipeline. For operators who need to brief a developer accurately.',
    outcome: 'After this: you have a running Daraja pipeline — or the exact brief to have one built for you.',
    details: ['9 video lessons', '3 Make.com scenario templates', 'Daraja API setup guide', 'Developer brief template', 'Payment reconciliation calculator', 'Real cost comparison worksheet', 'Sandbox test credentials guide'],
    contents: [
      'WEEK 1 — Daraja architecture: What it is, what it can do, what it cannot — plain-language, no prerequisites',
      'WEEK 2 — Building the 3 core flows: STK Push, payment confirmation webhook, B2C payout — built from scratch',
      'WEEK 3 — The full automated pipeline: Payment → Supabase → email → client portal, assembled in Make.com',
    ],
    downloadUrl: '/vault',
  },
  {
    id: 'course-04',
    code: 'COURSE-04 · EVOLVE · PHASE 4 · HIGHEST SHAREABILITY',
    name: 'The African Brand as Infrastructure',
    price: 6500,
    usd: 50,
    type: 'course',
    sanePhase: 'evolve',
    badge: 'SHAREABLE',
    sub: '2-WEEK CONCEPTUAL · VIDEO + WORKSHOP · LIVE CASE STUDY',
    tagline: 'Why brand is not marketing — it is the sovereign identity layer of a multi-generational business.',
    description:
      'This is Ian\'s most philosophical course — and the one that will generate the deepest loyalty within the Young African Founder community. It addresses the identity crisis at the heart of African brand building: the temptation to mimic Western frameworks wholesale, the systematic undervaluation of African cultural capital as a competitive moat, and the practical steps to building a brand that compounds in meaning over decades rather than merely converting in the short term.',
    ideal: 'For: Founders who want to build a brand that outlasts short-term marketing cycles. For anyone in the Young African Founder community questioning whether to mimic Western brand frameworks.',
    outcome: 'After this: you have a brand infrastructure layer — language, visual system, behavioural protocols — built on African design philosophy.',
    details: ['8 video lessons', 'Brand infrastructure audit template', 'Kitenge Treasures case study PDF', 'Visual identity sovereignty worksheet', 'Brand vocabulary builder', 'Community discussion thread'],
    contents: [
      'WEEK 1 — What brand actually is: Identity vs aesthetics vs marketing — the structural distinction',
      'WEEK 1 — African design as competitive moat: Akan, Kuba, Adinkra as strategic frameworks — not decoration',
      'WEEK 2 — Building the brand infrastructure layer: Language, visual system, behavioural protocols',
      'WEEK 2 — Case study — live workshop: Kitenge Treasures + DR.DULLU as parallel examples',
    ],
    downloadUrl: '/vault',
  },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const p = products.find(prod => prod.id === id);
    if (p) setProduct(p);
    else navigate('/shop');
  }, [id, navigate]);

  if (!product) return null;

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      type: product.type,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const typeLabel: Record<string, string> = {
    playbook: 'PLAYBOOK',
    bundle: 'BUNDLE',
    course: 'COURSE',
  };

  const phaseColor: Record<string, string> = {
    scan: '#EF9F27',
    architect: '#D85A30',
    install: '#534AB7',
    evolve: '#1D9E75',
    all: 'var(--cognac)',
  };

  return (
    <div className="min-h-screen py-24 px-6 relative">
      <div
        className="absolute top-6 left-6 text-[0.6rem] text-bean-muted uppercase tracking-widest cursor-pointer hover:text-cognac transition-colors"
        onClick={() => navigate(-1)}
      >
        ← Back
      </div>

      <div className="max-w-2xl mx-auto mt-16">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          {/* Code + Badge */}
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <p className="font-system text-[0.62rem] tracking-widest uppercase" style={{ color: phaseColor[product.sanePhase] }}>
              {typeLabel[product.type]}
            </p>
            {product.badge && (
              <span className="font-system text-[0.55rem] tracking-widest uppercase bg-cognac-light text-cognac px-2 py-0.5">
                {product.badge}
              </span>
            )}
          </div>

          <h1 className="font-display text-[2.5rem] leading-[1.1] text-bean pressed-ink mb-4">
            {product.name}
          </h1>
          <p className="font-body italic text-[1.05rem] text-bean-muted mb-2">{product.tagline}</p>
          <p className="font-system text-[0.6rem] text-bean-muted tracking-widest mb-8">{product.sub}</p>

          <div className="h-[1px] bg-[var(--border)] w-full mb-10" />

          {/* Description */}
          <div className="font-body text-bean-2 leading-[1.85] mb-8">
            <p>{product.description}</p>
          </div>

          {/* Ideal for */}
          <div className="bg-parchment-2 border-l-2 border-cognac px-5 py-4 mb-8">
            <p className="font-system text-[0.6rem] text-cognac tracking-widest uppercase mb-2">IDEAL FOR</p>
            <p className="font-body text-[0.9rem] text-bean-2 leading-[1.6]">{product.ideal}</p>
          </div>

          {/* Bundle items */}
          {product.bundleItems && (
            <div className="mb-8">
              <p className="font-system text-[0.6rem] text-bean-muted uppercase tracking-widest mb-4">INCLUDED IN THIS BUNDLE</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--border)]">
                {product.bundleItems.map(bi => (
                  <div key={bi.code} className="bg-parchment-3 p-4">
                    <p className="font-system text-[0.55rem] md:text-[0.58rem] text-bean-muted mb-1">{bi.code}</p>
                    <p className="font-display text-[0.9rem] md:text-[1rem] text-bean leading-[1.3] mb-1">{bi.name}</p>
                    <p className="font-system text-[0.55rem] md:text-[0.58rem] text-bean-muted">{bi.price}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Table of Contents */}
          <div className="mb-12">
            <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest mb-6">
              {product.type === 'course' ? 'CURRICULUM' : 'CONTENTS'}
            </p>
            <ul className="space-y-0 border-l border-[var(--border)] pl-5">
              {product.contents.map((c, idx) => (
                <li key={idx} className="flex items-start gap-3 py-3 border-b border-[var(--border)] last:border-b-0">
                  <span className="text-cognac text-[0.7rem] mt-0.5 shrink-0">·</span>
                  <span className="font-body text-[0.9rem] text-bean-2 leading-[1.6]">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What's included */}
          <div className="mb-12">
            <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest mb-6">WHAT'S INCLUDED</p>
            <ul className="space-y-3">
              {product.details.map((detail, idx) => (
                <li key={idx} className="flex gap-3 text-[0.9rem] text-bean-2">
                  <span className="text-cognac shrink-0">→</span>
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Outcome */}
          <p className="font-display italic text-cognac text-[1.05rem] mb-10" style={{ textShadow: '0 0.5px 0 rgba(139,69,19,0.15)' }}>
            {product.outcome}
          </p>

          {/* CTA Box */}
          <div className="bg-parchment-2 p-8 border border-[var(--border)] relative overflow-hidden mb-16">
            <div className="absolute top-0 left-0 w-1 h-full bg-cognac" />
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div>
                <p className="font-display text-[1.8rem] text-bean">KES {product.price.toLocaleString()}</p>
                <p className="font-system text-[0.62rem] text-bean-muted">${product.usd} USD</p>
                {product.type !== 'course' && (
                  <p className="font-system text-[0.58rem] text-bean-muted mt-1">PDF · Instant delivery</p>
                )}
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={handleAdd}
                  className="bg-bean text-parchment px-8 py-3 font-system text-[0.7rem] uppercase tracking-widest hover:bg-cognac transition-colors active:scale-[0.98]"
                  style={{ background: added ? 'var(--cognac)' : undefined }}
                >
                  {added ? '✓ Added to Cart' : 'Add to Cart'}
                </button>
                <button
                  onClick={() => navigate(`/checkout-inline?product=${product.id}`)}
                  className="text-center font-system text-[0.65rem] text-cognac hover:underline tracking-widest"
                >
                  Buy Now →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
