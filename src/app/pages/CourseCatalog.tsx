import { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { products } from './ProductDetail';

/* ─── Only courses ──────────────────────────────────────────── */
const courseProducts = products.filter((p) => p.type === 'course');

/* ─── Phase colour map ──────────────────────────────────────── */
const phaseColor: Record<string, string> = {
  scan: '#EF9F27',
  architect: '#D85A30',
  install: '#534AB7',
  evolve: '#1D9E75',
  all: '#8B4513',
};

/* ─── Week-by-week content map ──────────────────────────────── */
const weekCurricula: Record<string, { num: string; title: string; sub: string }[]> = {
  'course-01': [
    { num: 'WEEK 1', title: 'Running your first Gap Score', sub: 'Live diagnosis — 3 lessons + gap score worksheet' },
    { num: 'WEEK 2', title: 'Pathology mapping', sub: 'The 5 UBUNTU OS diseases — how to locate and name each one' },
    { num: 'WEEK 3', title: 'Vocabulary OS + Logic Trees', sub: 'Build your UBUNTU OS and your first decision tree' },
    { num: 'WEEK 4', title: 'Async operations', sub: 'The full transition playbook — moving off WhatsApp and meetings' },
    { num: 'WEEK 5', title: 'Payment infrastructure', sub: 'Daraja, automations, client portals — no code required' },
    { num: 'WEEK 6', title: 'The 90-day protocol', sub: 'Maintenance, re-audit, and graduation Gap Score comparison' },
  ],
  'course-02': [
    { num: 'WEEK 1', title: 'The Gap Score methodology', sub: 'Full technical breakdown — how each of the 100 points is derived' },
    { num: 'WEEK 2', title: 'Running a live scan', sub: 'Three practice businesses — anonymised case studies with guided scoring' },
    { num: 'WEEK 3', title: 'Scoring and presenting findings', sub: 'The Architecture Memo format — how to communicate findings without softening them' },
    { num: 'WEEK 4', title: 'Final assessment', sub: 'Submit a real Gap Score on a real business — Ian reviews and issues certificate' },
  ],
  'course-03': [
    { num: 'WEEK 1', title: 'Daraja architecture', sub: 'What it is, what it can do, what it cannot — plain-language, no prerequisites' },
    { num: 'WEEK 2', title: 'Building the 3 core flows', sub: 'STK Push, payment confirmation webhook, B2C payout — built from scratch' },
    { num: 'WEEK 3', title: 'The full automated pipeline', sub: 'Payment → Supabase → email → client portal, assembled in Make.com with no code' },
  ],
  'course-04': [
    { num: 'WEEK 1', title: 'What brand actually is', sub: 'Identity vs aesthetics vs marketing — the structural distinction' },
    { num: 'WEEK 1', title: 'African design as competitive moat', sub: 'Akan, Kuba, Adinkra as strategic frameworks — not decoration' },
    { num: 'WEEK 2', title: 'Building the brand infrastructure layer', sub: 'Language, visual system, behavioural protocols — the three layers of sovereign brand' },
    { num: 'WEEK 2', title: 'Case study — live workshop', sub: 'Kitenge Treasures + DR.DULLU as parallel examples of brand built as infrastructure' },
  ],
};

export default function CourseCatalog() {
  const { addItem, itemCount } = useCart();
  const navigate = useNavigate();
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleAdd = (id: string) => {
    const p = courseProducts.find((c) => c.id === id);
    if (!p) return;
    addItem({ id: p.id, name: p.name, price: p.price, type: p.type });
    setAddedId(id);
    setTimeout(() => setAddedId(null), 2000);
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--parchment)', color: 'var(--bean)' }}>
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
        <Link to="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9rem', letterSpacing: '0.2em', color: 'var(--bean)', textDecoration: 'none' }}>
          DULLU GROUP
        </Link>
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/playbooks" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', letterSpacing: '0.08em', color: 'var(--bean-muted)', textDecoration: 'none' }}>Playbooks</Link>
          <Link to="/courses"   style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', letterSpacing: '0.08em', color: 'var(--cognac)',    textDecoration: 'none' }}>Courses</Link>
          <Link to="/sane-framework" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', letterSpacing: '0.08em', color: 'var(--bean-muted)', textDecoration: 'none' }}>S.A.N.E.</Link>
          <button onClick={() => navigate('/checkout-inline')} style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', color: 'var(--bean-muted)' }}>CART</span>
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-3 w-4 h-4 rounded-full flex items-center justify-center text-[0.5rem]"
                style={{ background: 'var(--cognac)', color: 'var(--parchment)' }}>
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      <div className="max-w-[900px] mx-auto px-4 md:px-8">

        {/* ── HERO ────────────────────────────────────────────── */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[var(--border)]">
          <p className="font-mono text-[0.62rem] tracking-[0.12em] text-cognac mb-4 md:mb-6 uppercase">
            YOUNG AFRICAN FOUNDER · COURSES · S.A.N.E. CURRICULUM
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.5rem,8vw,6.5rem)', fontWeight: 400, lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
            Sovereign<br /><em style={{ fontStyle: 'italic', color: 'var(--cognac)' }}>Curricula.</em>
          </h1>
          <p className="font-body text-[1rem] md:text-[1.05rem] text-bean-muted max-w-[52ch] leading-[1.7] mb-6">
            Four courses structured around the S.A.N.E. Framework. Self-paced. Fully async. Delivered without
            meetings. Each one installs a phase of your sovereign infrastructure.
          </p>
          <p className="font-mono text-[0.62rem] text-bean-muted uppercase">
            KES 6,500 – 12,000 · SELF-PACED · NO LIVE SESSIONS REQUIRED
          </p>
        </section>

        {/* ── FLAGSHIP BAND ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-parchment-3 p-6 md:p-8 my-8 md:my-12 border-l-2 md:border-l-4 border-cognac"
        >
          <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.1em] text-cognac mb-2 md:mb-3 uppercase">RECOMMENDED ENTRY POINT</p>
          <p className="font-serif text-[1.1rem] md:text-[1.2rem] italic text-bean leading-[1.6]">
            "Begin with The Sovereign Operator if you want the complete framework. Begin with the specialist courses
            if you have a specific operational problem that cannot wait six weeks."
          </p>
          <p className="mt-4 font-mono text-[0.55rem] md:text-[0.58rem] text-bean-muted">
            — Ian (DR.DULLU) Dullu
          </p>
        </motion.div>

        {/* ── COURSE LIST ─────────────────────────────────────── */}
        <section className="mt-0">
          {courseProducts.map((course, idx) => {
            const curriculum = weekCurricula[course.id] || [];
            const isAdded = addedId === course.id;
            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className={`grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 md:gap-12 py-10 md:py-14 border-b border-[var(--border)] items-start ${idx === 0 ? 'border-t' : ''}`}
              >
                {/* Left col */}
                <div>
                  <p className="font-mono text-[0.55rem] md:text-[0.58rem] tracking-[0.1em] mb-3" style={{ color: phaseColor[course.sanePhase] }}>
                    {course.code.split(' · ').slice(0, 2).join(' · ')}
                  </p>
                  <p className="font-serif text-[2rem] md:text-[2.5rem] font-normal leading-none text-bean mb-1">
                    KES {course.price.toLocaleString()}
                  </p>
                  <p className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted mb-3">
                    ~${course.usd} USD
                  </p>
                  <p className="font-mono text-[0.55rem] md:text-[0.58rem] text-bean-muted leading-[1.6] whitespace-pre-line">
                    {course.sub.split(' · ').join('\n')}
                  </p>
                  {course.badge && (
                    <span className="inline-block mt-4 font-mono text-[0.5rem] md:text-[0.55rem] tracking-[0.08em] text-cognac bg-cognac-light px-2 py-1 md:px-3 md:py-1.5 uppercase">
                      {course.badge}
                    </span>
                  )}
                </div>

                {/* Right col */}
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.4rem,4vw,2.5rem)', fontWeight: 400, lineHeight: 1.15, marginBottom: '0.8rem' }}>
                    {course.name}
                  </h2>
                  <p className="font-body italic text-[0.95rem] md:text-[1rem] text-bean-muted mb-5 leading-[1.6]">
                    {course.tagline}
                  </p>
                  <p className="font-body text-[0.9rem] md:text-[0.95rem] text-bean-2 leading-[1.8] mb-6">
                    {course.description}
                  </p>

                  {/* Curriculum */}
                  {curriculum.length > 0 && (
                    <div className="my-6">
                      <p className="font-mono text-[0.55rem] md:text-[0.58rem] tracking-[0.1em] text-bean-muted mb-4 uppercase">
                        CURRICULUM · {curriculum.filter((w, i, arr) => arr.findIndex(x => x.num === w.num) === i).length} WEEKS
                      </p>
                      {curriculum.map((week, wi) => (
                        <div key={wi} className="flex gap-3 md:gap-4 py-3 border-t border-[var(--border)] items-baseline">
                          <span className="font-mono text-[0.55rem] md:text-[0.58rem] text-cognac min-w-[3.5rem] md:min-w-[4rem] shrink-0">
                            {week.num}
                          </span>
                          <div className="flex flex-col md:flex-row md:items-baseline md:gap-2">
                            <span className="font-serif text-[1rem] font-normal text-bean">
                              {week.title}
                            </span>
                            <span className="font-body text-[0.75rem] md:text-[0.82rem] text-bean-muted">
                              {week.sub}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Includes */}
                  <div className="my-6 p-4 md:p-6 bg-parchment-2 border-l-2 border-cognac">
                    <p className="font-mono text-[0.55rem] md:text-[0.58rem] tracking-[0.08em] text-cognac mb-3 uppercase">WHAT IS INCLUDED</p>
                    <ul className="list-none flex flex-wrap gap-2">
                      {course.details.map((d, di) => (
                        <li key={di} className="font-mono text-[0.55rem] md:text-[0.58rem] text-bean-2 bg-parchment-3 px-2 py-1 md:px-2.5 md:py-1.5 uppercase">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTAs */}
                  <div className="flex gap-6 md:gap-8 items-center mt-2 flex-wrap">
                    <button
                      onClick={() => handleAdd(course.id)}
                      className="font-mono text-[0.6rem] md:text-[0.65rem] tracking-[0.1em] no-underline border-b border-current pb-0.5 bg-none border-none cursor-pointer transition-opacity hover:opacity-80"
                      style={{ color: isAdded ? 'var(--bean)' : 'var(--cognac)' }}
                    >
                      {isAdded ? '✓ ADDED TO CART' : 'ADD TO CART →'}
                    </button>
                    <button
                      onClick={() => {
                        const p = courseProducts.find(c => c.id === course.id);
                        if (p) window.location.href = `/checkout-inline?product=${p.id}`;
                      }}
                      className="font-mono text-[0.6rem] md:text-[0.65rem] tracking-[0.1em] text-bean bg-parchment-3 border-none cursor-pointer px-4 py-2 md:px-5 md:py-2.5 hover:bg-parchment-2 transition-colors"
                    >
                      ENROL NOW
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* ── LEARNING PATHWAY ────────────────────────────────── */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="py-12 md:py-16 border-t border-[var(--border)]"
        >
          <p className="font-mono text-[0.62rem] tracking-[0.1em] text-bean-muted mb-8 md:mb-10 uppercase">
            RECOMMENDED_PATH · HOW TO SEQUENCE YOUR LEARNING
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border border-[var(--border)]">
            {[
              { num: 'STEP 01', title: 'PB-02', sub: 'Why Your Business Breaks at 10 Clients — KES 999. Understand the problem.' },
              { num: 'STEP 02', title: 'PB-01', sub: 'The 48-Hour Business Scan — KES 1,499. Produce your Gap Score.' },
              { num: 'STEP 03', title: 'COURSE-01', sub: 'The Sovereign Operator — KES 12,000. Complete all four S.A.N.E. phases.' },
              { num: 'STEP 04', title: 'FULL AUDIT', sub: 'Infrastructure Audit with Ian — KES 8,999. The professional diagnostic.' },
            ].map((step, i) => (
              <div key={i} className="p-5 md:p-6 border-r border-b border-[var(--border)] relative last:border-b-0 sm:even:border-r-0 md:border-b-0 md:even:border-r md:last:border-r-0">
                <p className="font-mono text-[0.55rem] md:text-[0.58rem] text-cognac mb-2">{step.num}</p>
                <p className="font-serif text-[1rem] md:text-[1.1rem] mb-1">{step.title}</p>
                <p className="font-body text-[0.75rem] md:text-[0.78rem] text-bean-muted leading-[1.5]">{step.sub}</p>
                {i < 3 && (
                  <span className="hidden md:block absolute top-6 -right-2 font-mono text-[0.6rem] text-cognac bg-parchment z-10">→</span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-6 md:mt-8 font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted uppercase">
            SPECIALIST COURSES (DARAJA · BRAND · CERTIFICATION) CAN BE TAKEN AT ANY POINT IN THE SEQUENCE
          </p>
        </motion.section>

        {/* Footer */}
        <footer className="py-8 border-t border-cognac mt-16 flex flex-col md:flex-row justify-between gap-4 text-center md:text-left">
          <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">© DULLU GROUP · NAIROBI</span>
          <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">UBUNTU OS · MEDIA.DULLUGROUP.CO.KE</span>
        </footer>
      </div>
    </div>
  );
}
