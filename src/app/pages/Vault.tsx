import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

/* ── Clerk is loaded conditionally — graceful fallback ── */
let useSignIn: any = () => ({ signIn: null, isLoaded: false });
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const clerk = require('@clerk/clerk-react');
  useSignIn = clerk.useSignIn;
} catch (_) {
  // Clerk not configured — mock mode
}

/* ── SVG lock icon (hand-drawn weight) ── */
function LockIcon({ open = false }: { open?: boolean }) {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="10" y="22" width="28" height="22" rx="2" />
      {open ? (
        <path d="M17 22V14a7 7 0 0 1 14 0" />
      ) : (
        <path d="M17 22V16a7 7 0 1 1 14 0v6" />
      )}
      <circle cx="24" cy="33" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Vault() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /* Try Clerk first, fall back to mock */
  let signIn: any = null;
  let isClerkLoaded = false;
  try {
    const { signIn: s, isLoaded } = useSignIn();
    signIn = s;
    isClerkLoaded = isLoaded;
  } catch (_) {
    isClerkLoaded = true; // mock mode: always available
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid address.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (signIn) {
        // Real Clerk magic link
        await signIn.create({
          strategy: 'email_link',
          identifier: email,
          redirectUrl: `${window.location.origin}/vault/library`,
        });
      } else {
        // Mock: simulate sending delay
        await new Promise((r) => setTimeout(r, 800));
      }
      setSent(true);
    } catch (err: any) {
      setError(err?.errors?.[0]?.longMessage || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Back to Foyer */}
      <a
        href="/"
        className="fixed top-6 left-6 font-system text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
      >
        ← Leave
      </a>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-sm w-full text-center"
      >
        {!sent ? (
          <>
            {/* Lock icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8 flex justify-center text-bean"
            >
              <LockIcon open={false} />
            </motion.div>

            <h1 className="font-display italic text-[1.2rem] text-bean mb-10">
              This room is by invitation.
            </h1>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="relative">
                <input
                  id="vault-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e as any)}
                  placeholder="your@address.com"
                  aria-label="Email address for vault access"
                  autoFocus
                  className="w-full bg-transparent pb-2 text-bean font-body text-center focus:outline-none transition-colors"
                  style={{
                    borderBottom: `1px solid ${error ? '#8B3A3A' : 'var(--bean)'}`,
                  }}
                  onFocus={(e) => { if (!error) e.currentTarget.style.borderBottomColor = 'var(--cognac)'; }}
                  onBlur={(e) => { if (!error) e.currentTarget.style.borderBottomColor = 'var(--bean)'; }}
                />
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-body text-[0.8rem]"
                  style={{ color: '#8B3A3A' }}
                >
                  {error}
                </motion.p>
              )}

              <p className="font-system text-[0.58rem] text-bean-muted">
                {loading ? 'Sending key…' : 'Press Enter to request access'}
              </p>
            </form>
          </>
        ) : (
          <>
            {/* Unlocked state */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="mb-8 flex justify-center text-cognac"
            >
              <LockIcon open={true} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-display italic text-[1.2rem] text-bean"
            >
              A key has been sent.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="font-body text-[0.85rem] text-bean-muted mt-4"
            >
              Check your email for the access link.
            </motion.p>

            {/* Dev bypass for testing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="mt-10 space-y-2"
            >
              <p className="font-system text-[0.55rem] text-bean-muted">Dev access:</p>
              <button
                onClick={() => navigate('/vault/library')}
                className="font-system text-[0.55rem] text-bean-muted hover:text-cognac transition-colors mr-4"
              >
                → Member view
              </button>
              <button
                onClick={() => navigate('/vault/sovereign')}
                className="font-system text-[0.55rem] text-bean-muted hover:text-cognac transition-colors"
              >
                → Sovereign view
              </button>
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );
}