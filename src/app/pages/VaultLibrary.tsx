import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router';
import { fetchPurchases, getSignedDownloadUrl, type VaultPurchase } from '../../lib/vault';

/* ── Try Clerk ── */
let useUser: any = () => ({ user: null, isLoaded: true });
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  useUser = require('@clerk/clerk-react').useUser;
} catch (_) {}

/* ── Mock purchases for dev/demo ── */
const MOCK_PURCHASES: VaultPurchase[] = [
  {
    id: '1',
    product_id: 'playbook-sgc',
    product_name: 'The Structural Governance Playbook',
    file_path: 'purchases/playbook-sgc.pdf',
    purchased_at: '2026-03-15T10:00:00Z',
  },
  {
    id: '2',
    product_id: 'playbook-delegation',
    product_name: 'The Delegation Architecture Guide',
    file_path: 'purchases/playbook-delegation.pdf',
    purchased_at: '2026-02-28T14:30:00Z',
  },
];

export default function VaultLibrary() {
  const navigate = useNavigate();
  const [purchases, setPurchases] = useState<VaultPurchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadStatus, setDownloadStatus] = useState<Record<string, string>>({});

  let email = 'member@example.com';
  try {
    const { user } = useUser();
    email = user?.primaryEmailAddress?.emailAddress ?? email;
  } catch (_) {}

  useEffect(() => {
    async function load() {
      const data = await fetchPurchases(email);
      setPurchases(data.length > 0 ? data : MOCK_PURCHASES);
      setLoading(false);
    }
    load();
  }, [email]);

  const handleDownload = async (purchase: VaultPurchase) => {
    setDownloadStatus((s) => ({ ...s, [purchase.id]: 'loading' }));
    const url = await getSignedDownloadUrl(purchase.file_path);
    if (url) {
      window.open(url, '_blank');
      setDownloadStatus((s) => ({ ...s, [purchase.id]: 'done' }));
      setTimeout(() => {
        setDownloadStatus((s) => ({ ...s, [purchase.id]: '' }));
      }, 3000);
    } else {
      // Dev: simulate download
      setDownloadStatus((s) => ({ ...s, [purchase.id]: 'done' }));
      setTimeout(() => {
        setDownloadStatus((s) => ({ ...s, [purchase.id]: '' }));
      }, 2000);
    }
  };

  const handleSignOut = () => {
    try {
      require('@clerk/clerk-react').useClerk().signOut();
    } catch (_) {}
    navigate('/vault');
  };

  return (
    <div className="min-h-screen py-16 px-6">
      {/* Header bar */}
      <div className="max-w-2xl mx-auto mb-12">
        <div className="flex items-center justify-between mb-1">
          <span className="font-system text-[0.6rem] text-bean-muted">{email}</span>
          <span
            className="font-system text-[0.6rem] px-2 py-0.5"
            style={{ color: 'var(--cognac)', border: '1px solid rgba(139,69,19,0.3)' }}
          >
            VAULT-MEMBER
          </span>
        </div>
        <div className="h-[1px] bg-[var(--border)]" />
      </div>

      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="font-display text-[2.5rem] text-bean pressed-ink mb-3">
            Your Archive
          </h1>
          <div className="h-[1px] bg-cognac mb-10" />
        </motion.div>

        {/* Purchases list */}
        {loading ? (
          <div className="py-20 text-center">
            <p className="font-system text-[0.6rem] text-bean-muted">Loading your archive…</p>
          </div>
        ) : purchases.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <p className="font-display italic text-[1.2rem] text-bean-muted mb-6">
              Your archive is empty.
            </p>
            <a href="/shop" className="font-display italic text-cognac hover:underline">
              → Browse the shop
            </a>
          </motion.div>
        ) : (
          <div className="space-y-0">
            {purchases.map((purchase, i) => {
              const status = downloadStatus[purchase.id];
              return (
                <motion.div
                  key={purchase.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="py-6 border-b border-[var(--border)] flex items-center justify-between gap-6 hover:bg-parchment-3 transition-colors duration-150 -mx-4 px-4"
                >
                  <div>
                    <p className="font-body text-[1rem] text-bean font-medium">{purchase.product_name}</p>
                    <p className="font-system text-[0.6rem] text-bean-muted mt-1">
                      {new Date(purchase.purchased_at).toLocaleDateString('en-KE', {
                        month: 'short', day: 'numeric', year: 'numeric',
                      })}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDownload(purchase)}
                    disabled={status === 'loading'}
                    className="font-system text-[0.65rem] text-cognac hover:underline shrink-0 transition-colors disabled:opacity-50"
                  >
                    {status === 'loading' ? 'Preparing…' : status === 'done' ? 'Downloaded.' : 'Download →'}
                  </button>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Upgrade prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-20 pt-8 border-t border-cognac"
        >
          <p className="font-display italic text-[1.1rem] text-bean mb-3">
            Unlock the full estate.
          </p>
          <p className="font-body text-[0.9rem] text-bean-2 leading-[1.7] mb-4 max-w-lg">
            Sovereign membership includes your personal Architecture Memo written by Ian,
            a live Gap Score updated as your business evolves, and a direct line to Ian
            — one message per week.
          </p>
          <a
            href="/vault/upgrade"
            className="font-display italic text-cognac hover:underline text-[1rem]"
          >
            → Become Sovereign
          </a>
        </motion.div>
      </div>

      {/* Sign out */}
      <div className="max-w-2xl mx-auto mt-20">
        <button
          onClick={handleSignOut}
          className="font-system text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
        >
          Leave the Vault
        </button>
      </div>
    </div>
  );
}
