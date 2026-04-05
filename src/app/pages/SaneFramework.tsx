import { motion } from 'motion/react';
import { Link } from 'react-router';

/* ─── S.A.N.E. Phase data ───────────────────────────────────── */
const phases = [
  {
    id: 'scan',
    letter: 'S',
    code: 'PHASE_01 · DIAGNOSTIC_LAYER',
    name: 'Scan',
    verb: 'Read the business like a clinician reads a patient.',
    color: '#EF9F27',
    body: [
      'Most founders believe they understand their operations. They do not. They understand a story about their operations — a narrative assembled from memory, filtered through optimism, and distorted by proximity. The Scan phase removes the narrative. It maps what is actually running: the real process (not the assumed one), the real bottlenecks (not the symptoms), and the real pathology (not the surface complaint).',
      'The primary tool is the Gap Score — a 100-point clinical index measuring your business\'s operational sovereignty. A score below 40 indicates a critical structural failure in progress. A score above 70 indicates a business that can survive the temporary absence of its founder.',
      'Scanning is not comfortable. It reveals that the problem you thought was about your team is actually about your communication architecture. The problem you thought was about cash flow is actually about Semantic Decay. Every surface symptom has a structural root. The Scan finds the root.',
    ],
    deliverables: 'Gap Score (0–100) · Operational Map · Primary UBUNTU OS Pathology · Secondary Signal List · Recommended Architect phase entry point',
    diagnostics: [
      { code: 'P1', title: 'Delegation Deficit.', body: 'Decisions cannot be made without your explicit approval. Routine operations require your physical or digital presence. The business is renting your cognition by the hour.', cure: 'Cure: Algorithmic decision trees and asynchronous approval protocols.' },
      { code: 'P2', title: 'Semantic Decay.', body: 'Your team uses generic words for specific things. Information degrades at every handoff. Your value proposition confuses your own clients.', cure: 'Cure: Installation of the UBUNTU OS vocabulary system across all touchpoints.' },
      { code: 'P3', title: 'The Formalisation Trap.', body: 'You have SOPs that nobody reads. Processes are documented but not enforced by the architecture itself. Paper compliance masquerading as infrastructure.', cure: 'Cure: Move logic from documents into software. Code enforces behaviour; documents merely suggest it.' },
      { code: 'P4', title: 'Structural Governance Crisis.', body: 'Access control is chaotic. Sensitive data travels over WhatsApp. You cannot instantly revoke access for offboarded contractors. Your business has no memory beyond its founder.', cure: 'Cure: Centralised identity management and Role-Based Access Control.' },
      { code: 'P5', title: 'The Sync Call Tax.', body: 'Your calendar is full of meetings that could have been memos. Knowledge is lost when the call ends. You are paying a compounding cognitive tax on every hour of real work.', cure: 'Cure: Async-by-default culture via living documents, Loom, and tracked milestone boards.' },
    ],
  },
  {
    id: 'architect',
    letter: 'A',
    code: 'PHASE_02 · DESIGN_LAYER',
    name: 'Architect',
    verb: 'Design the replacement chassis from first principles.',
    color: '#D85A30',
    body: [
      'The Architect phase is not about optimising what currently exists. It is about designing what should exist. A business built on the Architect phase does not improve its broken processes — it replaces them with designed infrastructure that makes the broken processes impossible.',
      'The centrepiece of this phase is the Architecture Memo — a living document that contains the complete sovereign design for your operational chassis: every decision tree, every vocabulary term, every access protocol, every async rhythm. It is not a strategy document. It is a construction document. It tells the installer exactly what to build.',
      'The secondary tool is the UBUNTU OS — the proprietary vocabulary system that ends Semantic Decay. Every role, every process, every decision is given a single unambiguous word that belongs only to your business. When a team shares precise vocabulary, information stops degrading at every handoff.',
    ],
    deliverables: 'Architecture Memo (living document) · UBUNTU OS Vocabulary Map · Logic Trees for top 3 decision types · Access Control Design · Async Communication Protocol',
    diagnostics: [],
  },
  {
    id: 'install',
    letter: 'N',
    code: 'PHASE_03 · INSTALLATION_LAYER',
    name: 'Install',
    verb: 'Move logic from documents into running infrastructure.',
    color: '#534AB7',
    body: [
      'Documents suggest. Code enforces. The Install phase is the transition from design to operating reality. Everything produced in the Architect phase — the Logic Trees, the vocabulary protocols, the access systems — gets built into infrastructure that runs independently of the founder\'s involvement.',
      'For Kenyan and East African founders, this phase includes something most global frameworks ignore entirely: payment infrastructure. The Daraja API — Safaricom\'s M-Pesa developer platform — is the most powerful financial automation tool available to businesses in the region, yet the overwhelming majority of founders collecting hundreds of M-Pesa payments per month are still doing it manually, one by one, reading notifications off a feature phone screen.',
      'Artisanal Industrialism is the philosophy of this phase: build with the precision of traditional African craft, the intentionality of a master maker, and the efficiency of modern automation. Not importing Western SaaS stacks wholesale. Building lean, context-aware, Daraja-native infrastructure that fits the actual operating environment of an East African business.',
    ],
    deliverables: 'Running Daraja payment automation · Supabase data infrastructure · Client portal (magic link access) · Async delivery pipeline · Make.com automation stack · Role-Based Access Control implementation',
    diagnostics: [],
  },
  {
    id: 'evolve',
    letter: 'E',
    code: 'PHASE_04 · COMPOUNDING_LAYER',
    name: 'Evolve',
    verb: 'Maintain the sovereignty. Prevent the regression.',
    color: '#1D9E75',
    body: [
      'Growth creates new pathologies. A business that was healthy at five clients develops new Delegation Deficits at twenty. The Formalisation Trap re-emerges when new hires arrive without vocabulary onboarding. Structural Governance Crises resurface when a contractor leaves and their access is not immediately revoked.',
      'The Evolve phase is the maintenance protocol for sovereign infrastructure. Every 90 days, a Re-Audit is run. The Gap Score is updated. The Architecture Memo is reviewed. The UBUNTU OS vocabulary is checked for drift. This is not optional maintenance — it is the discipline that separates businesses that reached sovereignty and stayed there from those that regressed under the pressure of growth.',
      'The explicit target of this phase is multi-generational scale: infrastructure that outlasts the founder, survives a key hire\'s departure, and compounds in value over decades. Every system designed and installed in the S.A.N.E. framework is judged against this standard before it is considered complete.',
    ],
    deliverables: '90-Day Re-Audit report · Updated Gap Score · Vocabulary drift report · Regression signals list · Next quarter remediation plan',
    diagnostics: [],
  },
];

/* ─── Pillars ────────────────────────────────────────────────── */
const pillars = [
  {
    code: 'PILLAR_01 · SCAN ↔ ARCHITECT',
    name: 'Systems Pathology',
    desc: 'The discipline of reading a business as a clinician reads a patient — identifying the root pathology, not the surface symptom. Delegation Deficit is never about trust. Semantic Decay is never about communication. Every problem has a structural cause. Finding it is the first act of sovereignty.',
  },
  {
    code: 'PILLAR_02 · ARCHITECT',
    name: 'Sovereign Vocabulary',
    desc: 'African businesses lose precision through borrowed language. The UBUNTU OS is a proprietary vocabulary system that gives every role, process, and decision a single unambiguous word. When a team shares vocabulary, information stops degrading at every handoff. Precision is a competitive moat.',
  },
  {
    code: 'PILLAR_03 · INSTALL',
    name: 'Artisanal Industrialism',
    desc: 'The philosophy of building digital systems with the precision and cultural intentionality of traditional African craft. Not importing Western SaaS stacks whole. Building lean, Daraja-native, context-aware infrastructure that fits the actual operating environment. The maker\'s philosophy applied to digital systems.',
  },
  {
    code: 'PILLAR_04 · EVOLVE',
    name: 'Multi-Generational Scale',
    desc: 'The explicit rejection of next-funding-round thinking. Sovereign infrastructure is built to outlast the founder, survive a key hire\'s departure, and compound in value over decades. Every system is judged against this standard before it is installed. The foundation must survive the founder.',
  },
];

/* ─── Product teaser grid ────────────────────────────────────── */
const productTeasers = [
  { phase: 'SCAN · PB-01', title: 'The 48-Hour Business Scan', price: 'KES 1,499 · PDF PLAYBOOK', id: 'pb-01' },
  { phase: 'SCAN · PB-02', title: 'Why Your Business Breaks at 10 Clients', price: 'KES 999 · PDF PLAYBOOK', id: 'pb-02' },
  { phase: 'ARCHITECT · PB-03', title: 'The Sovereign Vocabulary Kit', price: 'KES 1,999 · PDF + NOTION TEMPLATE', id: 'pb-03' },
  { phase: 'ARCHITECT · PB-04', title: 'Build Your First Logic Tree', price: 'KES 1,499 · PDF + TEMPLATE', id: 'pb-04' },
  { phase: 'INSTALL · PB-05', title: 'The Async Business', price: 'KES 1,499 · PDF PLAYBOOK', id: 'pb-05' },
  { phase: 'INSTALL · PB-06', title: 'Daraja for Non-Developers', price: 'KES 1,999 · PDF PLAYBOOK', id: 'pb-06' },
  { phase: 'EVOLVE · PB-07', title: 'The 90-Day Re-Audit', price: 'KES 999 · PDF PLAYBOOK', id: 'pb-07' },
  { phase: 'ALL PHASES · COURSE-01', title: 'The Sovereign Operator', price: 'KES 12,000 · 6-WEEK COURSE', id: 'course-01', highlight: true },
];

export default function SaneFramework() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--parchment)', color: 'var(--bean)', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[999]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          opacity: 0.035,
        }}
      />

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-6 bg-parchment/80 backdrop-blur-sm md:bg-transparent">
        <Link to="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9rem', letterSpacing: '0.2em', color: 'var(--bean)', textDecoration: 'none' }}>DULLU GROUP</Link>
        <div className="flex items-center gap-4 md:gap-8">
          <a href="#scan" className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.08em] text-bean-muted no-underline">S.A.N.E</a>
          <a href="#pillars" className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.08em] text-bean-muted no-underline">Pillars</a>
          <a href="#products" className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.08em] text-bean-muted no-underline">Products</a>
          <span className="hidden sm:inline font-mono text-[0.65rem] tracking-[0.06em] text-bean-muted">UBUNTU OS · v1.0</span>
        </div>
      </nav>

      <div className="max-w-[760px] mx-auto px-6 md:px-8">

        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="min-h-screen flex flex-col justify-end pb-16 md:pb-32 pt-32 md:pt-24 border-b border-[var(--border)]">
          <p className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.12em] text-cognac mb-6 md:mb-8 uppercase">
            DR.DULLU · PROPRIETARY METHODOLOGY · UBUNTU OS v1.0
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(3rem,10vw,8rem)', fontWeight: 400, lineHeight: 0.92, letterSpacing: '-0.02em', color: 'var(--bean)', marginBottom: '1.5rem' }}>
            The<br /><em style={{ fontStyle: 'italic', color: 'var(--cognac)' }}>S.A.N.E.</em><br />Framework
          </h1>
          <p className="font-body text-[1rem] md:text-[1.05rem] text-bean-muted max-w-[52ch] leading-[1.7] mb-8 md:mb-12">
            A clinical operating system for African founders who have outgrown generic business advice. Four phases. One sovereign outcome.
          </p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
            className="w-full h-px bg-cognac origin-left"
          />
        </section>

        {/* ── MANIFESTO ────────────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="py-12 md:py-20"
        >
          <p className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.12em] text-bean-muted mb-8 md:mb-12">THE_MANDATE · WHY THIS EXISTS</p>
          <blockquote style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.2rem,3vw,2rem)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.7, color: 'var(--bean)', maxWidth: '55ch' }}>
            "Most African businesses do not fail from lack of ambition. They fail from lack of architecture. The S.A.N.E. Framework is the installation sequence for sovereign infrastructure."
          </blockquote>
          <blockquote style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.2rem,3vw,2rem)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.7, color: 'var(--bean)', maxWidth: '55ch', marginTop: '2rem' }}>
            "Every pathology has a structural cause. Every structural cause has a fix. The fix is never motivation — it is always a system."
          </blockquote>
          <p className="mt-10 md:mt-12 font-mono text-[0.55rem] md:text-[0.65rem] text-bean-muted">
            — Ian (DR.DULLU) Dullu · Business Pathologist · Nairobi, Kenya
          </p>
        </motion.section>

        <div className="w-full h-px bg-[var(--border)] mb-12 md:mb-20" />

        {/* ── SYSTEM OVERVIEW ──────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          id="overview"
        >
          <p className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.12em] text-bean-muted mb-8 md:mb-12">
            SYSTEM_OVERVIEW · THE FOUR PHASES
          </p>
          <p className="font-serif text-[1.3rem] md:text-[1.5rem] leading-[1.6] mb-8 md:mb-10">
            Each phase builds on the last. A business that completes all four phases does not merely improve — it becomes sovereign. It runs without the founder's constant presence. It compounds in value over decades, not quarters.
          </p>
          <div>
            {phases.map((ph, i) => (
              <div key={ph.id} className="flex gap-6 md:gap-8 py-5 md:py-6 border-t border-[var(--border)] items-center last:border-b">
                <span className="font-serif text-[2.5rem] md:text-[3rem] font-normal min-w-[3rem] md:min-w-[3.5rem] leading-none" style={{ color: ph.color }}>{ph.letter}</span>
                <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">→</span>
                <div>
                  <p className="font-serif text-[1.2rem] md:text-[1.4rem] font-normal mb-1">{ph.name}</p>
                  <p className="font-body text-[0.8rem] md:text-[0.88rem] text-bean-muted">{ph.verb}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="w-full h-px bg-[var(--border)] my-12 md:my-20" />

        {/* ── PHASE BLOCKS ─────────────────────────────────────── */}
        {phases.map((ph, phIdx) => (
          <motion.section
            key={ph.id}
            id={ph.id}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className={`relative py-12 md:py-16 border-t border-[var(--border)] ${phIdx === phases.length - 1 ? 'border-b' : ''}`}
          >
            {/* Header */}
            <div className="grid grid-cols-[auto_1fr] gap-4 md:gap-8 items-start mb-6 md:mb-10">
              <span className="font-serif text-[3.5rem] md:text-[5rem] font-normal leading-none" style={{ color: ph.color }}>{ph.letter}</span>
              <div>
                <p className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.1em] text-bean-muted mb-2">{ph.code}</p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.8rem,5vw,3.5rem)', fontWeight: 400, lineHeight: 1.1, marginBottom: '0.4rem' }}>{ph.name}</h2>
                <p className="font-body text-[0.8rem] md:text-[0.85rem] italic" style={{ color: ph.color }}>{ph.verb}</p>
              </div>
            </div>

            {/* Body */}
            <div className="md:pl-28">
              {ph.body.map((para, pi) => (
                <p key={pi} className="font-body text-[1rem] md:text-[1.05rem] leading-[1.85] text-bean-2 mb-6 md:mb-8">{para}</p>
              ))}

              {/* Deliverables */}
              <div className="mt-6 p-4 md:p-6 bg-parchment-2 border-l-2 border-cognac">
                <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.1em] text-bean-muted mb-2">
                  {ph.code.split(' · ')[0]}_DELIVERABLES · WHAT YOU PRODUCE
                </p>
                <p className="font-body text-[0.85rem] md:text-[0.9rem] text-bean-2 leading-[1.6]">{ph.deliverables}</p>
              </div>

              {/* Diagnostics (Scan only) */}
              {ph.diagnostics.length > 0 && (
                <div className="mt-8">
                  <p className="font-mono text-[0.55rem] md:text-[0.62rem] text-bean-muted mb-4 tracking-[0.08em]">
                    DIAGNOSTIC_SIGNALS · THE FIVE UBUNTU OS PATHOLOGIES
                  </p>
                  {ph.diagnostics.map((d) => (
                    <div key={d.code} className="flex gap-3 md:gap-4 py-4 border-t border-[var(--border)] items-start">
                      <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted min-w-[2rem] md:min-w-[2.5rem] pt-1">{d.code}</span>
                      <span className="font-body text-[0.88rem] md:text-[0.95rem] text-bean-2 leading-[1.6]">
                        <strong className="font-serif text-[1.05rem] md:text-[1.1rem] text-bean">{d.title}</strong>{' '}{d.body}{' '}
                        <em className="text-bean-muted">{d.cure}</em>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.section>
        ))}

        <div className="w-full h-px bg-[var(--border)] my-12 md:my-20" />

        {/* ── PILLARS ───────────────────────────────────────────── */}
        <motion.section
          id="pillars"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.12em] text-bean-muted mb-8 md:mb-12">
            UBUNTU_OS · THE FOUR SOVEREIGN PILLARS
          </p>
          <p className="font-serif text-[1.3rem] md:text-[1.4rem] leading-[1.6] mb-8 md:mb-10 max-w-[55ch]">
            The S.A.N.E. Framework rests on four intellectual pillars. Each phase draws from all four. Each product maps to at least one. Together, they constitute the UBUNTU OS — the cognitive architecture of a sovereign African business.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[var(--border)] border border-[var(--border)] mb-8 md:mb-12">
            {pillars.map((pillar) => (
              <div key={pillar.code} className="bg-parchment p-6 md:p-8 md:px-10">
                <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.1em] text-cognac mb-3 md:mb-4">{pillar.code}</p>
                <h3 className="font-serif text-[1.4rem] md:text-[1.6rem] font-normal leading-[1.2] mb-3 md:mb-4">{pillar.name}</h3>
                <p className="font-body text-[0.85rem] md:text-[0.9rem] text-bean-2 leading-[1.7]">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="w-full h-px bg-[var(--border)] my-12 md:my-20" />

        {/* ── PRODUCTS GRID ─────────────────────────────────────── */}
        <motion.section
          id="products"
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-[0.55rem] md:text-[0.62rem] tracking-[0.12em] text-bean-muted mb-8 md:mb-12">
            PRODUCT_CATALOG · LEARN THE FRAMEWORK
          </p>
          <p className="font-serif text-[1.3rem] md:text-[1.4rem] leading-[1.6] mb-8 md:mb-10 max-w-[55ch]">
            Every product in the DR.DULLU catalog teaches one or more phases of S.A.N.E. Begin where you are. The framework meets you there.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] bg-[var(--border)] border border-[var(--border)] mb-8">
            {productTeasers.map((pt) => (
              <Link
                key={pt.id}
                to={`/shop/${pt.id}`}
                className={`no-underline p-6 md:p-8 block transition-colors ${pt.highlight ? 'bg-parchment-2' : 'bg-parchment hover:bg-parchment-2'}`}
              >
                <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.08em] text-cognac mb-2">{pt.phase}</p>
                <p className="font-serif text-[1.15rem] md:text-[1.25rem] font-normal leading-[1.3] mb-2 text-bean">{pt.title}</p>
                <p className="font-mono text-[0.65rem] md:text-[0.7rem] text-bean-muted">{pt.price}</p>
              </Link>
            ))}
          </div>
          <p className="text-center font-mono text-[0.55rem] md:text-[0.62rem] text-bean-muted flex flex-col md:flex-row justify-center gap-2 md:gap-4">
            <Link to="/playbooks" className="text-cognac no-underline">BROWSE ALL PLAYBOOKS →</Link>
            <span className="hidden md:inline">·</span>
            <Link to="/courses" className="text-cognac no-underline">BROWSE ALL COURSES →</Link>
          </p>
        </motion.section>

      </div>

      {/* Footer */}
      <footer className="px-8 py-12 md:py-16 border-t border-cognac flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left max-w-[760px] mx-auto mt-24 md:mt-32">
        <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">© DULLU GROUP · NAIROBI</span>
        <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">UBUNTU OS · v1.0</span>
      </footer>
    </div>
  );
}
