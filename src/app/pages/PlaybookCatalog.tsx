import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { products, Product } from './ProductDetail';

/* ─── Only playbooks + bundle in this catalog ───────────────── */
const playbookProducts = products.filter(
  (p) => p.type === 'playbook' || p.type === 'bundle'
);

/* ─── Filter tabs ───────────────────────────────────────────── */
const filters = [
  { key: 'all', label: 'ALL' },
  { key: 'scan', label: 'SCAN — P1' },
  { key: 'architect', label: 'ARCHITECT — P2' },
  { key: 'install', label: 'INSTALL — P3' },
  { key: 'evolve', label: 'EVOLVE — P4' },
];

/* ─── Phase colours ──────────────────────────────────────────── */
const phaseColor: Record<string, string> = {
  scan: '#EF9F27',
  architect: '#D85A30',
  install: '#534AB7',
  evolve: '#1D9E75',
  all: '#8B4513',
};

export default function PlaybookCatalog() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [openSheet, setOpenSheet] = useState<Product | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('dullu-theme') as 'light' | 'dark') || 'light';
  });
  const { addItem, itemCount } = useCart();
  const navigate = useNavigate();

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('dullu-theme', next);
    document.documentElement.setAttribute('data-theme', next);
  };

  const filtered =
    activeFilter === 'all'
      ? playbookProducts
      : playbookProducts.filter(
          (p) => p.sanePhase === activeFilter || p.sanePhase === 'all'
        );

  const handleAddToCart = (product: Product) => {
    addItem({ id: product.id, name: product.name, price: product.price, type: product.type });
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

      {/* ── NAV ────────────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-6 bg-parchment/80 backdrop-blur-sm md:bg-transparent">
        <Link to="/" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '0.9rem', letterSpacing: '0.2em', color: 'var(--bean)', textDecoration: 'none' }}>
          DULLU GROUP
        </Link>
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/playbooks" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', letterSpacing: '0.08em', color: 'var(--cognac)', textDecoration: 'none' }}>
            Playbooks
          </Link>
          <Link to="/courses" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', letterSpacing: '0.08em', color: 'var(--bean-muted)', textDecoration: 'none' }}>
            Courses
          </Link>
          <Link to="/sane-framework" style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', letterSpacing: '0.08em', color: 'var(--bean-muted)', textDecoration: 'none' }}>
            S.A.N.E.
          </Link>
          <button
            onClick={() => navigate('/checkout-inline')}
            className="relative"
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.55rem', md: '0.6rem', color: 'var(--bean-muted)' }}>
              CART
            </span>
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
        {/* ── HERO ─────────────────────────────────────────────── */}
        <section className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[var(--border)]">
          <p className="font-mono text-[0.62rem] tracking-[0.12em] text-cognac mb-4 md:mb-6 uppercase">
            YOUNG AFRICAN FOUNDER · SOVEREIGN INFRASTRUCTURE · PRODUCT CATALOG
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(2.5rem,8vw,6.5rem)', fontWeight: 400, lineHeight: 0.95, letterSpacing: '-0.02em', marginBottom: '1.5rem' }}>
            Field<br /><em style={{ fontStyle: 'italic', color: 'var(--cognac)' }}>Playbooks.</em>
          </h1>
          <p className="font-body text-[1rem] md:text-[1.05rem] text-bean-muted max-w-[52ch] leading-[1.7] mb-6">
            Operational field manuals for African founders. Each one maps to a phase of the S.A.N.E. Framework.
            Each one produces a measurable change in your operational chassis.
          </p>
          <p className="font-mono text-[0.62rem] text-bean-muted uppercase">
            KES 999 – 3,500 · PDF + TEMPLATES · INSTANT DELIVERY
          </p>
        </section>

        {/* ── FILTER ROW ────────────────────────────────────────── */}
        <div className="flex gap-6 md:gap-10 flex-wrap py-6 border-b border-[var(--border)]">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className="relative bg-none border-none cursor-pointer p-0"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: '0.1em',
                color: activeFilter === f.key ? 'var(--cognac)' : 'var(--bean-muted)',
              }}
            >
              <span className="text-[0.55rem] md:text-[0.6rem]">{f.label}</span>
              {activeFilter === f.key && (
                <motion.div
                  layoutId="pb-filter-line"
                  className="absolute left-0 right-0 h-px bg-cognac"
                  style={{ bottom: '-2px' }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* ── GRID ─────────────────────────────────────────────── */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 border-l border-[var(--border)]"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpenSheet(p)}
                className={`cursor-pointer border-r border-b border-[var(--border)] p-8 md:p-10 relative overflow-hidden transition-colors ${p.type === 'bundle' ? 'bg-parchment-2 col-span-1 md:col-span-2' : 'hover:bg-parchment-2'}`}
              >
                {/* Code */}
                <p className="font-mono text-[0.55rem] md:text-[0.58rem] tracking-[0.1em] mb-3" style={{ color: phaseColor[p.sanePhase] }}>
                  {p.code.split(' · ').slice(0, 2).join(' · ')}
                  {p.badge ? ` · ${p.badge}` : ''}
                </p>
                {/* Title */}
                <h2 className={`font-serif font-normal leading-[1.2] mb-2 ${p.type === 'bundle' ? 'text-[1.6rem] md:text-[2rem]' : 'text-[1.4rem] md:text-[1.6rem]'}`}>
                  {p.name}
                </h2>
                {/* Hook */}
                <p className="font-body text-[0.85rem] md:text-[0.88rem] text-bean-muted leading-[1.6] mb-6">
                  {p.tagline}
                </p>
                {/* Meta */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className={`font-serif font-normal ${p.type === 'bundle' ? 'text-[1.4rem] md:text-[1.6rem]' : 'text-[1.2rem] md:text-[1.3rem]'}`}>
                      KES {p.price.toLocaleString()}
                    </span>
                    {p.type === 'bundle' && (
                      <span className="font-body text-[0.75rem] md:text-[0.8rem] text-bean-muted ml-2 md:ml-4 line-through">
                        KES 4,997
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[0.55rem] md:text-[0.58rem] text-bean-muted">
                    {p.type === 'bundle' ? '3-PLAYBOOK BUNDLE · SAVE KES 1,497' : p.sub.split(' · ')[0]}
                  </span>
                </div>
                {/* Hover arrow - only show on md+ screens */}
                <span
                  className="hidden md:block absolute bottom-8 right-8 font-mono text-[0.6rem] text-cognac opacity-70"
                >
                  OPEN →
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <footer className="py-8 border-t border-cognac mt-16 flex flex-col md:flex-row justify-between gap-4 text-center md:text-left">
          <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">© DULLU GROUP · NAIROBI</span>
          <span className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">UBUNTU OS · MEDIA.DULLUGROUP.CO.KE</span>
        </footer>
      </div>

      {/* ── DETAIL SHEET OVERLAY ──────────────────────────────── */}
      <AnimatePresence>
        {openSheet && (
          <DetailSheet
            product={openSheet}
            onClose={() => setOpenSheet(null)}
            onAdd={() => { handleAddToCart(openSheet); }}
            onBuyNow={() => { navigate(`/checkout-inline?product=${openSheet.id}`); setOpenSheet(null); }}
          />
        )}
      </AnimatePresence>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 200, background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem' }}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--bean-muted)" strokeWidth="1.5">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>
    </div>
  );
}

/* ── Detail Sheet ──────────────────────────────────────────────── */
function DetailSheet({
  product, onClose, onAdd, onBuyNow,
}: {
  product: Product;
  onClose: () => void;
  onAdd: () => void;
  onBuyNow: () => void;
}) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const phaseColor: Record<string, string> = {
    scan: '#EF9F27', architect: '#D85A30', install: '#534AB7', evolve: '#1D9E75', all: '#8B4513',
  };

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[300]"
        style={{ background: 'rgba(45,36,30,0.5)' }}
      />
      {/* Sheet */}
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 32, stiffness: 280 }}
        className="fixed bottom-0 left-0 right-0 z-[301] overflow-y-auto bg-parchment max-h-[90vh] max-w-[760px] mx-auto p-6 md:p-12"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 font-mono text-[0.6rem] text-bean-muted bg-none border-none cursor-pointer tracking-[0.1em]"
        >
          CLOSE ×
        </button>

        {/* Code */}
        <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.1em] mb-4 md:mb-5" style={{ color: phaseColor[product.sanePhase] }}>
          {product.code}
        </p>

        {/* Title */}
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(1.5rem, 5vw, 3rem)', fontWeight: 400, lineHeight: 1.15, marginBottom: '1rem' }}>
          {product.name}
        </h2>

        {/* Price */}
        <div className="mb-6 md:mb-8">
          <p className="font-serif text-[1.3rem] md:text-[1.5rem] text-bean mb-1">
            KES {product.price.toLocaleString()}
          </p>
          <p className="font-mono text-[0.55rem] md:text-[0.6rem] text-bean-muted">
            {product.sub}
          </p>
        </div>

        {/* Cognac rule */}
        <div className="w-full h-px bg-cognac mb-6 md:mb-8" />

        {/* Intro */}
        <p className="font-body text-[0.95rem] md:text-[1rem] leading-[1.85] text-bean-2 mb-6 md:mb-8">
          {product.description}
        </p>

        {/* Ideal for */}
        <div className="bg-parchment-2 p-4 md:p-6 my-6 border-l-2 border-cognac">
          <p className="font-mono text-[0.55rem] md:text-[0.58rem] text-cognac tracking-[0.08em] mb-2">IDEAL FOR</p>
          <p className="font-body text-[0.85rem] md:text-[0.88rem] text-bean-2 leading-[1.6]">{product.ideal}</p>
        </div>

        {/* Bundle items */}
        {product.bundleItems && (
          <div className="mb-6">
            <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.1em] text-bean-muted mb-3">WHAT IS INCLUDED</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[var(--border)]">
              {product.bundleItems.map((bi) => (
                <div key={bi.code} className="bg-parchment-3 p-4">
                  <p className="font-mono text-[0.55rem] text-bean-muted mb-1">{bi.code}</p>
                  <p className="font-serif text-[1rem] leading-[1.3] mb-1">{bi.name}</p>
                  <p className="font-mono text-[0.55rem] text-bean-muted">{bi.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contents */}
        <div className="mb-6">
          <p className="font-mono text-[0.55rem] md:text-[0.6rem] tracking-[0.1em] text-bean-muted mb-3">CONTENTS</p>
          <ul className="list-none border-l border-[var(--border)] pl-4 md:pl-6">
            {product.contents.map((c, i) => (
              <li key={i} className="font-body text-[0.85rem] md:text-[0.92rem] text-bean-2 leading-[1.7] py-1 border-b border-[var(--border)] last:border-b-0">
                <span className="inline-block w-1 h-1 rounded-full bg-cognac mr-3 align-middle" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* CTAs */}
        <div className="flex gap-6 md:gap-8 items-center mt-8 flex-wrap">
          <button
            onClick={handleAdd}
            className="font-serif text-[1rem] md:text-[1.1rem] italic bg-none border-none cursor-pointer border-b border-current pb-0.5 transition-colors"
            style={{ color: added ? 'var(--bean)' : 'var(--cognac)' }}
          >
            {added ? '✓ Added to cart' : 'Add to cart →'}
          </button>
          <button
            onClick={onBuyNow}
            className="font-mono text-[0.6rem] md:text-[0.65rem] tracking-[0.1em] text-bean bg-parchment-3 border-none cursor-pointer px-4 py-2 md:px-5 md:py-2.5 transition-colors hover:bg-parchment-2"
          >
            BUY NOW
          </button>
        </div>
      </motion.div>
    </>
  );
}
