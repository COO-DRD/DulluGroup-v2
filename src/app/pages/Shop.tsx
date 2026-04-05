import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router';
import BackToFoyer from '../components/BackToFoyer';
import { products, Product } from './ProductDetail';

/* ─── Categories ────────────────────────────────────────────────── */
const categories = [
  { key: 'all', label: 'Everything' },
  { key: 'playbook', label: 'Playbooks' },
  { key: 'bundle', label: 'Bundles' },
  { key: 'course', label: 'Courses' },
];

const faqs = [
  {
    q: 'How is this different from a business coach?',
    a: "Coaches help you think differently. We fix structural problems. The difference is that our work produces something permanent — a system, a framework, a document — not just a changed mindset. Mindset alone doesn't pay staff.",
  },
  {
    q: "I'm based outside Kenya. Can I still access these?",
    a: 'Yes. All playbooks and courses are digital and available globally. Strategy sessions are conducted via video call. Prices are shown in both KES and USD.',
  },
  {
    q: "What if the playbook doesn't apply to my business?",
    a: "Every framework in our playbooks is built from real founder situations, not textbooks. If you work through the materials and genuinely find them inapplicable, contact us and we'll sort it out.",
  },
  {
    q: 'How long until I see results?',
    a: 'The playbooks take 2–4 weeks to implement properly. Strategy sessions produce a plan in 2 hours. The full course runs 6 weeks. Results depend on implementation — we give you the architecture, you build it.',
  },
  {
    q: 'Do I need to have a big team?',
    a: 'No. Most of our clients have between 3 and 30 people. The frameworks scale. Some of the most valuable work is done by solo founders preparing to hire their first team members.',
  },
];

/* ─── Phase colour map ──────────────────────────────────────────── */
const phaseColor: Record<string, string> = {
  scan: '#EF9F27',
  architect: '#D85A30',
  install: '#534AB7',
  evolve: '#1D9E75',
  all: 'var(--cognac)',
};

/* ─── Main Component ─────────────────────────────────────────── */
export default function Shop() {
  const [filter, setFilter] = useState<string>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { addItem } = useCart();

  const filtered = filter === 'all' ? products : products.filter((p) => p.type === filter);

  return (
    <div className="min-h-screen">
      <BackToFoyer />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="max-w-3xl"
        >
          <p className="font-system text-[0.62rem] text-cognac tracking-[0.12em] mb-4 uppercase">
            YOUNG AFRICAN FOUNDER · SOVEREIGN INFRASTRUCTURE · PRODUCT CATALOG
          </p>
          <h1 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] text-bean pressed-ink leading-[0.95] mb-8">
            Field<br /><em className="italic text-cognac">Playbooks.</em>
          </h1>
          <p className="font-body text-[1.05rem] text-bean-2 leading-[1.7] max-w-xl mx-auto mb-4">
            Operational field manuals and courses for African founders. Each one maps to a phase of the S.A.N.E.
            Framework. Each one produces a measurable change in your operational chassis.
          </p>
          <p className="font-system text-[0.62rem] text-bean-muted mb-10">
            KES 999 – 12,000 · PDF + TEMPLATES · INSTANT DELIVERY
          </p>

          <div className="h-[1px] bg-cognac w-32 mx-auto mb-8" />
          <div className="flex gap-6 justify-center flex-wrap">
            <Link to="/playbooks" className="font-system text-[0.65rem] text-cognac hover:underline tracking-widest uppercase">
              Full Playbook Catalog →
            </Link>
            <Link to="/courses" className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors tracking-widest uppercase">
              Courses →
            </Link>
            <Link to="/sane-framework" className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors tracking-widest uppercase">
              S.A.N.E. Framework →
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── PRODUCTS SECTION ─────────────────────────────────── */}
      <section id="products" className="py-16 px-6 bg-parchment-2">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] text-bean pressed-ink mb-4">
              The Frameworks
            </h2>
            <div className="h-[1px] bg-cognac mb-10" />
          </motion.div>

          {/* Filters */}
          <div className="flex gap-6 mb-12 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key)}
                className="relative font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors"
              >
                {cat.label}
                {filter === cat.key && (
                  <motion.div
                    layoutId="shop-filter"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-cognac"
                    transition={{ duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Product list */}
          <div className="space-y-0">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, i) => (
                <ProductRow
                  key={product.id}
                  product={product}
                  index={i}
                  onAdd={() => addItem({ id: product.id, name: product.name, price: product.price, type: product.type })}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ─────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="py-20 px-6"
      >
        <div className="max-w-[65ch] mx-auto text-center">
          <p className="font-system text-[0.65rem] text-bean-muted tracking-widest uppercase mb-10">
            Who this is for
          </p>
          <div className="space-y-8">
            {[
              '"I finally understood why delegation kept failing — and fixed it in 6 weeks."',
              '"The governance playbook was the clearest framework I\'ve read. No fluff."',
              '"Ian diagnosed in 90 minutes what I\'d been trying to figure out for two years."',
            ].map((quote, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="font-display italic text-[clamp(1.1rem,2vw,1.4rem)] text-bean leading-[1.6] pressed-ink"
                style={{ borderLeft: '2px solid var(--cognac)', paddingLeft: '1.5rem', textAlign: 'left' }}
              >
                {quote}
              </motion.blockquote>
            ))}
          </div>
          <p className="font-system text-[0.65rem] text-bean-muted mt-10">
            — Founders across Nairobi, Lagos, and Johannesburg
          </p>
        </div>
      </motion.section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-parchment-2">
        <div className="max-w-2xl mx-auto">
          <p className="font-system text-[0.65rem] text-bean-muted tracking-widest uppercase mb-10">
            Common questions
          </p>
          <div className="space-y-0">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-[var(--border)]">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full text-left py-6 flex items-center justify-between gap-4 group"
                >
                  <span className="font-display text-[1.1rem] text-bean group-hover:text-cognac transition-colors">
                    {faq.q}
                  </span>
                  <span className="font-system text-[0.7rem] text-bean-muted shrink-0">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                    >
                      <p className="font-body text-bean-2 leading-[1.8] pb-6 pr-8">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        className="py-24 px-6 text-center"
      >
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] text-bean pressed-ink mb-6 leading-[1.2]">
            The right structure changes everything.
          </h2>
          <p className="font-body text-bean-2 leading-[1.7] mb-10">
            Start with the playbook that fits your situation, or begin the full S.A.N.E. curriculum.
            Either way: you'll leave with a clear diagnosis and a concrete plan.
          </p>
          <a
            href="#products"
            className="font-display italic text-cognac text-[1.3rem] hover:underline"
          >
            → Choose your starting point
          </a>
        </div>
      </motion.section>
    </div>
  );
}

/* ─── Product row ────────────────────────────────────────────── */
function ProductRow({ product, index, onAdd }: { product: Product; index: number; onAdd: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [added, setAdded] = useState(false);

  const typeLabel: Record<string, string> = {
    playbook: 'PLAYBOOK',
    bundle: 'BUNDLE',
    course: 'COURSE',
    session: 'SESSION',
    webinar: 'WEBINAR',
  };

  const phaseLabel: Record<string, string> = {
    scan: 'SCAN · P1',
    architect: 'ARCHITECT · P2',
    install: 'INSTALL · P3',
    evolve: 'EVOLVE · P4',
    all: 'ALL PHASES',
  };

  const handleAdd = () => {
    onAdd();
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="py-6 md:py-8 border-b border-[var(--border)] group"
    >
      {/* Top row */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span
              className="font-system text-[0.55rem] md:text-[0.58rem] px-2 py-0.5"
              style={{ background: 'var(--cognac-light)', color: phaseColor[product.sanePhase] }}
            >
              {typeLabel[product.type] || product.type.toUpperCase()}
            </span>
            <span className="font-system text-[0.55rem] md:text-[0.58rem] text-bean-muted">
              {phaseLabel[product.sanePhase]}
            </span>
            {product.badge && (
              <span className="font-system text-[0.5rem] md:text-[0.55rem] text-cognac bg-cognac-light px-2 py-0.5">
                {product.badge}
              </span>
            )}
          </div>
          <Link to={`/shop/${product.id}`}>
            <h3 className="font-display text-[1.2rem] md:text-[1.35rem] text-bean hover:text-cognac transition-colors duration-200 mb-1">
              {product.name}
            </h3>
          </Link>
          <p className="font-body text-[0.85rem] md:text-[0.9rem] text-bean-muted italic">{product.tagline}</p>
        </div>
        {/* Price */}
        <div className="text-left md:text-right shrink-0">
          <p className="font-display text-[1.2rem] md:text-[1.4rem] text-bean">KES {product.price.toLocaleString()}</p>
          <p className="font-system text-[0.55rem] md:text-[0.6rem] text-bean-muted">${product.usd} USD</p>
          {product.type === 'bundle' && (
            <p className="font-system text-[0.5rem] md:text-[0.55rem] text-cognac mt-1">Save KES 1,497</p>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="font-body text-[0.9rem] md:text-[0.95rem] text-bean-2 leading-[1.8] mt-4 max-w-2xl">
        {product.description.slice(0, 180)}...
      </p>

      {/* Outcome */}
      <p className="font-display italic text-cognac text-[0.9rem] md:text-[0.95rem] mt-3" style={{ textShadow: '0 0.5px 0 rgba(139,69,19,0.15)' }}>
        {product.outcome}
      </p>

      {/* Details toggle */}
      <div className="mt-4">
        <button
          onClick={() => setExpanded(!expanded)}
          className="font-system text-[0.55rem] md:text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
        >
          {expanded ? '− Hide contents' : "+ What's included"}
        </button>
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <ul className="mt-3 space-y-1">
                {product.contents.slice(0, 5).map((c, i) => (
                  <li key={i} className="font-system text-[0.55rem] md:text-[0.6rem] text-bean-muted flex gap-2">
                    <span className="text-cognac shrink-0">·</span> {c}
                  </li>
                ))}
                {product.contents.length > 5 && (
                  <li className="font-system text-[0.55rem] md:text-[0.6rem] text-bean-muted">
                    + {product.contents.length - 5} more sections
                  </li>
                )}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA */}
      <div className="mt-5 flex items-center gap-4 md:gap-6 flex-wrap">
        <button
          onClick={handleAdd}
          className="font-display italic text-[0.9rem] md:text-[1rem] transition-colors duration-200"
          style={{ color: added ? 'var(--bean)' : 'var(--cognac)' }}
        >
          {added ? 'Added ✓' : 'Add to cart →'}
        </button>
        <Link
          to={`/shop/${product.id}`}
          className="font-system text-[0.55rem] md:text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
        >
          View details
        </Link>
        <div className="ml-auto">
          <Link
            to={`/checkout-inline?product=${product.id}`}
            className="font-system text-[0.55rem] md:text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
          >
            Buy now →
          </Link>
        </div>
      </div>
    </motion.div>
  );
}