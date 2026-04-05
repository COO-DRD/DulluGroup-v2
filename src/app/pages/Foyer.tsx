import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

/* ── Social icon components (inline SVG, no external deps) ── */
function IconInstagram() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function IconSubstack() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
    </svg>
  );
}

/* ── Native scroll only (Lerp removed for performance) ── */

export default function Foyer() {

  const [lightPos, setLightPos] = useState({ x: 50, y: 50 });
  const [hoveredPortal, setHoveredPortal] = useState<string | null>(null);
  const [showBio, setShowBio] = useState(false);
  const ianRef = useRef<HTMLDivElement>(null);
  const stellaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setLightPos({ x, y });
    };
    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  const handlePanelMove = (e: React.MouseEvent<HTMLDivElement>, ref: React.RefObject<HTMLDivElement | null>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty('--spec-x', `${x}%`);
    ref.current.style.setProperty('--spec-y', `${y}%`);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* ── Luminance cursor layer ── */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${lightPos.x}% ${lightPos.y}%, rgba(200,169,110,0.12) 0%, transparent 55%)`,
          zIndex: 1,
        }}
      />

      {/* ── Page dim on portal hover ── */}
      <div
        className="fixed inset-0 bg-[var(--bean)] pointer-events-none transition-opacity duration-300"
        style={{ opacity: hoveredPortal ? 0.08 : 0, zIndex: 2 }}
      />

      {/* ════════════════════════
          SECTION A — THE ENTRANCE
          ════════════════════════ */}
      <section className="h-screen flex flex-col items-center justify-start pt-28 md:pt-36 px-6">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="font-display text-[2.5rem] md:text-[3rem] tracking-[0.3em] text-bean pressed-ink text-center"
        >
          DULLU GROUP
        </motion.h1>

        {/* Cognac rule draws left → right */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="h-[1px] bg-cognac mt-8"
        />

        {/* 40vh silence */}
        <div className="h-[40vh]" />
      </section>

      {/* ════════════════════════
          SECTION B — THE MANIFESTO
          ════════════════════════ */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="max-w-[65ch] mx-auto px-6 py-20 md:py-32"
      >
        <p className="font-display text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.7] text-bean pressed-ink mb-12">
          The Dullu Group helps founders fix the structural problems holding
          their businesses back — strategy, media, and frameworks built for
          Africa's serious operators.
        </p>
        <p className="font-display text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.7] text-bean pressed-ink">
          We find what's broken. We build systems that fix it permanently.
          We leave you with a business that works without you in every room.
        </p>
      </motion.section>

      {/* ════════════════════════
          SECTION C — THE ENTITIES
          ════════════════════════ */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="max-w-5xl mx-auto px-6 py-20 md:py-32"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">

          {/* ── Ian Portrait (Glass Lens) ── */}
          <div className="space-y-5">
            <div
              ref={ianRef}
              className="relative aspect-[3/4] overflow-hidden group cursor-pointer"
              onClick={() => setShowBio(true)}
              style={{
                background: 'rgba(245,242,237,0.4)',
                backdropFilter: 'blur(2px)',
                border: '1px solid rgba(45,36,30,0.08)',
                borderRadius: '2px',
              }}
              onMouseMove={(e) => handlePanelMove(e, ianRef)}
            >
              {/* Portrait image */}
              <img
                src="/dullu.png"
                alt="Ian (Dr. Dullu) Dullu — Founder"
                className="absolute inset-0 w-full h-full object-cover object-top transition-all duration-200"
                style={{
                  filter: 'grayscale(100%) contrast(1.08) brightness(0.95)',
                  mixBlendMode: 'multiply',
                }}
              />

              {/* SVG grain overlay */}
              <div
                className="absolute inset-0 pointer-events-none group-hover:opacity-60 transition-opacity duration-200"
                style={{
                  opacity: 0.4,
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`,
                  mixBlendMode: 'multiply',
                }}
              />

              {/* Specular highlight follows cursor */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at var(--spec-x,50%) var(--spec-y,50%), rgba(255,255,255,0.10) 0%, transparent 55%)',
                  zIndex: 5,
                }}
              />
            </div>

            {/* Ian label + socials */}
            <div className="text-center space-y-3">
              <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-wider">
                IAN (DR. DULLU) DULLU · FOUNDER
              </p>
              <div className="flex items-center justify-center gap-5">
                <a
                  href="https://instagram.com/dr.dullu_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bean-muted hover:text-cognac transition-colors duration-200"
                  aria-label="Ian on Instagram"
                >
                  <IconInstagram />
                </a>
                <a
                  href="https://linkedin.com/in/ian-dullu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bean-muted hover:text-cognac transition-colors duration-200"
                  aria-label="Ian on LinkedIn"
                >
                  <IconLinkedIn />
                </a>
                <a
                  href="https://substack.com/@dr.dullu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-bean-muted hover:text-cognac transition-colors duration-200"
                  aria-label="Ian on Substack"
                >
                  <IconSubstack />
                </a>
              </div>
            </div>
          </div>

          {/* ── Stella Presence (Glass Lens) ── */}
          <div className="space-y-5">
            <div
              ref={stellaRef}
              className="relative aspect-[3/4] overflow-hidden flex items-center justify-center cursor-default"
              style={{
                background: 'rgba(245,242,237,0.4)',
                backdropFilter: 'blur(2px)',
                border: '1px solid rgba(45,36,30,0.08)',
                borderRadius: '2px',
              }}
              onMouseMove={(e) => handlePanelMove(e, stellaRef)}
            >
              {/* Warm radial glow orb */}
              <div
                className="w-48 h-48 rounded-full animate-breathe"
                style={{
                  background: 'radial-gradient(circle, rgba(200,169,110,0.45) 0%, rgba(200,169,110,0.1) 50%, transparent 70%)',
                  boxShadow: '0 0 80px 20px rgba(200,169,110,0.15)',
                }}
              />

              {/* Specular */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at var(--spec-x,50%) var(--spec-y,50%), rgba(255,255,255,0.08) 0%, transparent 55%)',
                }}
              />
            </div>

            <div className="text-center">
              <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-wider">
                STELLA · COO · AI
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ════════════════════════
          SECTION D — THE PORTALS
          ════════════════════════ */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="max-w-2xl mx-auto px-6 py-20 md:py-32 space-y-10"
      >
        <PortalLink to="/studio" label="DR. DULLU Studio" desc="Diagnostic intake" onHover={setHoveredPortal} />
        <PortalLink to="/media" label="The Media" desc="Young African Founder" onHover={setHoveredPortal} />
        <PortalLink to="/library" label="The Library" desc="Logic tree & frameworks" onHover={setHoveredPortal} />
        <div className="relative">
          <PortalLink to="/vault" label="The Vault" desc="Members only" onHover={setHoveredPortal} />
          <span className="ml-2 font-system text-[0.65rem] text-bean-muted">(By Invitation)</span>
        </div>

        {/* Shop — highlighted, must be visible */}
        <div className="pt-6 border-t border-[var(--border)]">
          <ShopPortalLink onHover={setHoveredPortal} />
        </div>
      </motion.section>

      {/* ════════════════════════
          SECTION E — FOOTER
          ════════════════════════ */}
      <footer className="border-t border-cognac py-8 mt-16">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-system text-[0.65rem] text-bean-muted">
            © DULLU GROUP · NAIROBI
          </p>
          <div className="flex items-center gap-6">
            <Link to="/articles" className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors">
              The Archive
            </Link>
            <Link to="/contact" className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors">
              Contact
            </Link>
            <p className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors cursor-default">
              UBUNTU OS
            </p>
          </div>
        </div>
      </footer>

      {/* ════════════════════════
          BIOGRAPHY MODAL
          ════════════════════════ */}
      <AnimatePresence>
        {showBio && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[var(--parchment)] bg-opacity-95 backdrop-blur-md"
          >
            <div className="max-w-2xl w-full border border-bean bg-parchment p-10 md:p-14 relative shadow-2xl max-h-[85vh] overflow-y-auto">
              <button
                onClick={() => setShowBio(false)}
                className="absolute top-6 right-6 text-bean-muted hover:text-cognac transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <p className="font-system text-[0.65rem] text-cognac uppercase tracking-widest mb-4">Architecture Lead</p>
              <h2 className="font-display text-4xl text-bean mb-8 leading-tight">Ian (DR. DULLU) Dullu</h2>
              
              <div className="space-y-6 font-body text-bean-2 leading-[1.8]">
                <p>
                  As an architectural strategist, Dr. Dullu builds sovereign systems that eliminate the "founder bottleneck." He identifies where mechanical breakdowns occur within young and scaling businesses—specifically targeting the Structural Governance Crisis (SGC) and Delegation Deficits.
                </p>
                <p>
                  His methodology, the <strong>Ubuntu OS</strong>, is not a collection of motivational mantras. It is a precise, mechanical framework that enforces responsibility scaling and logic tree deployment, allowing a founder's business to operate securely without their constant physical presence.
                </p>
                <p>
                  Dr. Dullu provides surgical diagnostic audits through the Strategy sanctuary, equipping top-tier African operators with the exact blueprints needed to permanently fix their organisational pathologies.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Portal link with cognac underline draw ── */
interface PortalLinkProps {
  to: string;
  label: string;
  desc?: string;
  onHover: (v: string | null) => void;
}

function PortalLink({ to, label, desc, onHover }: PortalLinkProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={to}
      className="block relative group"
      onMouseEnter={() => { setHovered(true); onHover(label); }}
      onMouseLeave={() => { setHovered(false); onHover(null); }}
    >
      <span className="font-display italic text-[1.3rem] md:text-[1.4rem] text-bean group-hover:text-cognac transition-colors duration-300">
        → {label}
      </span>
      {desc && (
        <span className="ml-3 font-system text-[0.6rem] text-bean-muted opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {desc}
        </span>
      )}
      {/* Underline draws left → right */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: hovered ? '100%' : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="absolute bottom-0 left-0 h-[1px] bg-cognac"
      />
    </Link>
  );
}

/* ── Shop portal — visually distinct (the "must be seen" link) ── */
function ShopPortalLink({ onHover }: { onHover: (v: string | null) => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to="/shop"
      className="block relative group"
      onMouseEnter={() => { setHovered(true); onHover('shop'); }}
      onMouseLeave={() => { setHovered(false); onHover(null); }}
    >
      <div
        className="flex items-center justify-between px-6 py-4 transition-all duration-300"
        style={{
          border: `1px solid ${hovered ? 'var(--cognac)' : 'rgba(45,36,30,0.15)'}`,
          borderRadius: '2px',
          background: hovered ? 'var(--cognac-light)' : 'transparent',
        }}
      >
        <span className="font-display italic text-[1.3rem] md:text-[1.4rem] text-bean group-hover:text-cognac transition-colors duration-300">
          → The Shop
        </span>
        <span className="font-system text-[0.6rem] text-bean-muted group-hover:text-cognac transition-colors duration-300">
          PLAYBOOKS · SESSIONS · COURSES
        </span>
      </div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: hovered ? '100%' : 0 }}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        className="h-[1px] bg-cognac"
      />
    </Link>
  );
}