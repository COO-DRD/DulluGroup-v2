import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { fetchPurchases, fetchGapScore, sendVaultMessage, getSignedDownloadUrl, type VaultPurchase } from '../../lib/vault';
import { supabase } from '../../lib/supabase';

/* ── Try Clerk ── */
let useUser: any = () => ({ user: null, isLoaded: true });
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  useUser = require('@clerk/clerk-react').useUser;
} catch (_) {}

/* ── Mock data for dev ── */
const MOCK_UUID = 'A3-9F1C';
const MOCK_PURCHASES: VaultPurchase[] = [
  {
    id: '1',
    product_id: 'playbook-sgc',
    product_name: 'The Structural Governance Playbook',
    file_path: 'purchases/playbook-sgc.pdf',
    purchased_at: '2026-03-15T10:00:00Z',
  },
];
const MOCK_EXCLUSIVE = [
  { id: 'e1', title: 'The Founder\'s Isolation Protocol', slug: 'isolation-protocol', type: 'article', published_at: '2026-04-01T09:00:00Z' },
  { id: 'e2', title: 'Sovereign Systems: The Architecture Map', slug: 'architecture-map', type: 'download', published_at: '2026-03-20T09:00:00Z' },
];

export default function VaultSovereign() {
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState<VaultPurchase[]>([]);
  const [gapScore, setGapScore] = useState<number | null>(67);
  const [message, setMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);
  const [messageError, setMessageError] = useState('');
  const [downloadStatus, setDownloadStatus] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  let email = 'sovereign@example.com';
  let userId = MOCK_UUID;
  try {
    const { user } = useUser();
    email = user?.primaryEmailAddress?.emailAddress ?? email;
    userId = user?.id?.slice(-6).toUpperCase() ?? MOCK_UUID;
  } catch (_) {}

  useEffect(() => {
    async function load() {
      const [purchases, score] = await Promise.all([
        fetchPurchases(email),
        fetchGapScore(email),
      ]);
      setPurchases(purchases.length > 0 ? purchases : MOCK_PURCHASES);
      if (score !== null) setGapScore(score);
      setLoading(false);
    }
    load();

    // Supabase Realtime for gap score
    const sb = supabase;
    if (sb) {
      const channel = sb
        .channel('gap-score-update')
        .on('postgres_changes', {
          event: 'UPDATE',
          schema: 'public',
          table: 'gap_scores',
          filter: `client_email=eq.${email}`,
        }, (payload: any) => {
          setGapScore((payload.new as { score: number }).score);
        })
        .subscribe();
      return () => { sb.removeChannel(channel); };
    }
  }, [email]);

  const handleDownload = async (purchase: VaultPurchase) => {
    setDownloadStatus((s) => ({ ...s, [purchase.id]: 'loading' }));
    const url = await getSignedDownloadUrl(purchase.file_path);
    if (url) window.open(url, '_blank');
    setDownloadStatus((s) => ({ ...s, [purchase.id]: 'done' }));
    setTimeout(() => setDownloadStatus((s) => ({ ...s, [purchase.id]: '' })), 3000);
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    const result = await sendVaultMessage(email, message);
    if (result.ok) {
      setMessageSent(true);
      setMessage('');
    } else {
      setMessageError(result.error || 'Unable to send. Try again.');
    }
  };

  const scoreColor = gapScore === null ? 'var(--bean)'
    : gapScore < 40 ? 'var(--cognac)'
    : gapScore > 70 ? '#5A7A3A'
    : 'var(--bean)';

  return (
    <div className="min-h-screen py-16 px-6">
      {/* Header */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="flex items-center justify-between mb-1">
          <span className="font-system text-[0.6rem] text-bean-muted">{email}</span>
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot"
              style={{ background: 'var(--cognac)' }}
            />
            <span className="font-system text-[0.6rem]" style={{ color: 'var(--cognac)' }}>
              VAULT-{userId} · SOVEREIGN
            </span>
          </div>
        </div>
        <div className="h-[1px] bg-cognac" />
      </div>

      <div className="max-w-2xl mx-auto space-y-24">

        {/* ═══════════════════════════════════
            ROOM 1 — THE ARCHIVE
            ═══════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-[2rem] text-bean pressed-ink mb-2">The Archive</h2>
          <div className="h-[1px] bg-cognac mb-8" />

          {/* Purchases */}
          {loading ? (
            <p className="font-system text-[0.6rem] text-bean-muted">Loading…</p>
          ) : (
            <div className="space-y-0 mb-8">
              {purchases.map((p, i) => (
                <div
                  key={p.id}
                  className="py-5 border-b border-[var(--border)] flex justify-between items-center hover:bg-parchment-3 transition-colors -mx-4 px-4"
                >
                  <div>
                    <p className="font-body text-[1rem] text-bean font-medium">{p.product_name}</p>
                    <p className="font-system text-[0.6rem] text-bean-muted mt-1">
                      {new Date(p.purchased_at).toLocaleDateString('en-KE', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDownload(p)}
                    className="font-system text-[0.65rem] text-cognac hover:underline shrink-0"
                  >
                    {downloadStatus[p.id] === 'loading' ? 'Preparing…' : downloadStatus[p.id] === 'done' ? 'Downloaded.' : 'Download →'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Sovereign-exclusive content */}
          <p className="font-system text-[0.6rem] text-cognac tracking-widest uppercase mb-4">
            Sovereign Content
          </p>
          <div className="space-y-0">
            {MOCK_EXCLUSIVE.map((item) => (
              <div
                key={item.id}
                className="py-5 border-b border-[var(--border)] flex justify-between items-center hover:bg-parchment-3 transition-colors -mx-4 px-4"
              >
                <div>
                  <p className="font-body text-[1rem] text-bean font-medium">{item.title}</p>
                  <p className="font-system text-[0.6rem] mt-1">
                    <span style={{ color: 'var(--cognac)' }}>· SOVEREIGN</span>
                    <span className="text-bean-muted ml-2">
                      {new Date(item.published_at).toLocaleDateString('en-KE', { month: 'short', day: 'numeric' })}
                    </span>
                  </p>
                </div>
                <span className="font-system text-[0.65rem] text-cognac shrink-0">
                  {item.type === 'download' ? 'Download →' : 'Read →'}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        <div className="h-[1px] bg-parchment-3" />

        {/* ═══════════════════════════════════
            ROOM 2 — THE MEMO
            ═══════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-[2rem] text-bean pressed-ink mb-2">The Memo</h2>
          <div className="h-[1px] bg-cognac mb-8" />

          <p className="font-system text-[0.6rem] text-bean-muted mb-1 uppercase tracking-widest">
            Your Architecture Memo
          </p>
          <p className="font-system text-[0.6rem] text-bean-muted mb-6">
            Last updated: March 15, 2026
          </p>

          {/* Preview (faded) */}
          <p
            className="font-body text-[1rem] text-bean-2 leading-[1.9] mb-6 max-w-xl"
            style={{ opacity: 0.5 }}
          >
            Your business operates primarily through informal coordination. Decisions
            accumulate at the founder layer because there is no documented framework
            for distributing authority to…
          </p>

          <a
            href="/vault/sovereign/memo"
            className="font-display italic text-cognac hover:underline text-[1rem]"
          >
            → Open full memo
          </a>
        </motion.section>

        <div className="h-[1px] bg-parchment-3" />

        {/* ═══════════════════════════════════
            ROOM 3 — THE GAP SCORE
            ═══════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-display text-[2rem] text-bean pressed-ink mb-2">The Gap Score</h2>
          <div className="h-[1px] bg-cognac mb-8" />

          <div className="flex items-baseline gap-4">
            {/* Breathing live dot */}
            <span
              className="w-2 h-2 rounded-full animate-pulse-dot shrink-0 mb-2"
              style={{ background: 'var(--cognac)' }}
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={gapScore}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="font-display leading-none"
                style={{
                  fontSize: 'clamp(5rem,15vw,12rem)',
                  color: scoreColor,
                }}
              >
                {gapScore ?? '—'}
              </motion.span>
            </AnimatePresence>
          </div>

          <p className="font-system text-[0.65rem] text-bean-muted mt-2 tracking-widest uppercase">
            Gap Score · Live
          </p>
          <p className="font-system text-[0.6rem] text-bean-muted mt-2">
            {(gapScore ?? 0) < 40
              ? 'Critical — structural intervention needed'
              : (gapScore ?? 0) > 70
              ? 'Healthy — maintain and expand'
              : 'Developing — active work recommended'}
          </p>
        </motion.section>

        <div className="h-[1px] bg-parchment-3" />

        {/* ═══════════════════════════════════
            ROOM 4 — THE LINE (Message Ian)
            ═══════════════════════════════════ */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="pb-16"
        >
          <h2 className="font-display text-[2rem] text-bean pressed-ink mb-2">A Direct Line</h2>
          <div className="h-[1px] bg-cognac mb-8" />

          <p className="font-system text-[0.6rem] text-bean-muted uppercase tracking-widest mb-2">
            A Direct Line
          </p>
          <p className="font-body italic text-bean-2 text-[0.9rem] leading-[1.7] mb-8 max-w-md">
            Ian reads every message. One per week.
          </p>

          {!messageSent ? (
            <div className="space-y-4">
              <textarea
                value={message}
                onChange={(e) => { setMessage(e.target.value); setMessageError(''); }}
                placeholder="Leave a message for Ian."
                rows={4}
                aria-label="Message to Ian"
                className="w-full bg-transparent font-body text-[1rem] text-bean resize-none focus:outline-none transition-colors pb-2"
                style={{ borderBottom: '1px solid var(--bean)' }}
                onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--cognac)')}
                onBlur={(e) => (e.currentTarget.style.borderBottomColor = 'var(--bean)')}
              />
              {messageError && (
                <p className="font-system text-[0.6rem]" style={{ color: '#8B3A3A' }}>
                  {messageError}
                </p>
              )}
              {message.trim() && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={handleSendMessage}
                  className="font-display italic text-cognac hover:underline text-[1rem]"
                >
                  Send →
                </motion.button>
              )}
            </div>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display italic text-[1.1rem] text-bean"
            >
              Received. Ian will respond within 72 hours.
            </motion.p>
          )}
        </motion.section>
      </div>

      {/* Sign out */}
      <div className="max-w-2xl mx-auto mt-8 pt-8 border-t border-[var(--border)]">
        <button
          onClick={() => {
            try { require('@clerk/clerk-react').useClerk().signOut(); } catch (_) {}
            navigate('/vault');
          }}
          className="font-system text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
        >
          Leave the Vault
        </button>
      </div>
    </div>
  );
}
