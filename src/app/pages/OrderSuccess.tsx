import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { products, Product } from './ProductDetail';

export default function OrderSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams.get('product'); // Single item (from direct buy)
  const productIds = searchParams.get('products'); // Multiple items (from cart)
  const method = searchParams.get('method');

  const [purchasedProducts, setPurchasedProducts] = useState<Product[]>([]);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    let ids: string[] = [];
    if (productId) {
      ids = [productId];
    } else if (productIds) {
      ids = productIds.split(',');
    }

    if (ids.length > 0) {
      const found = ids.map(id => products.find(p => p.id === id)).filter((p): p is Product => !!p);
      if (found.length > 0) {
        setPurchasedProducts(found);
      } else {
        navigate('/');
      }
    } else {
      navigate('/');
    }
  }, [productId, productIds, navigate]);

  if (purchasedProducts.length === 0) return null;

  const playbooksToDownload = purchasedProducts.filter(p => p.type === 'playbook' || p.type === 'bundle');

  const handleVaultClaim = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      // Logic would push email + product assignment to Supabase
      setSent(true);
      // We don't navigate away immediately if there are downloads to show
      if (playbooksToDownload.length === 0) {
        setTimeout(() => navigate('/vault'), 3000);
      }
    }
  };

  return (
    <div className="min-h-screen py-24 px-6 flex flex-col items-center justify-center bg-parchment text-center">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}>
        <div className="w-16 h-16 mx-auto mb-8 border border-cognac rounded-full flex items-center justify-center">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--cognac)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h1 className="font-display italic text-[2.5rem] text-bean mb-4">Payment Confirmed</h1>
        <p className="font-body text-bean-2 max-w-md mx-auto leading-[1.7] mb-12">
          Your purchase of <strong>{purchasedProducts.length === 1 ? purchasedProducts[0].name : `${purchasedProducts.length} items`}</strong> was successful via {method === 'mpesa' ? 'M-Pesa' : 'Card'}.
        </p>

        <div className="bg-parchment-2 p-10 border border-[var(--border)] max-w-lg mx-auto shadow-sm">
          {!sent ? (
            <>
              <h2 className="font-display text-[1.5rem] text-bean pressed-ink mb-2">Claim your Vault Key</h2>
              <p className="font-body text-[0.9rem] text-bean-muted mb-8 leading-[1.6]">
                Enter your email to link this purchase to a private Vault. If you're an existing member, we will add it to your archive.
              </p>

              <form onSubmit={handleVaultClaim} className="space-y-6">
                <input
                   type="email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
                   placeholder="your@address.com"
                   className="w-full bg-transparent text-lg font-body text-center focus:outline-none transition-colors pb-2 border-b border-bean text-bean"
                   onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--cognac)')}
                   onBlur={(e) => (e.currentTarget.style.borderBottomColor = 'var(--bean)')}
                   required
                />
                <button type="submit" className="font-display italic text-[1.2rem] text-cognac hover:underline">
                  Unlock Archive →
                </button>
              </form>
            </>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
              <h2 className="font-display text-[1.5rem] text-bean pressed-ink mb-4">Access Granted</h2>
              <p className="font-body text-[0.9rem] text-bean-muted mb-8">
                Your Vault key has been sent to <strong>{email}</strong>.
              </p>

              {playbooksToDownload.length > 0 && (
                <div className="space-y-4 mb-8">
                  <p className="font-system text-[0.6rem] text-cognac tracking-widest uppercase">Immediate Downloads</p>
                  {playbooksToDownload.map(p => (
                    <div key={p.id} className="flex items-center justify-between p-4 bg-parchment-3 border border-[var(--border)]">
                      <div className="text-left">
                        <p className="font-display text-[1rem] text-bean">{p.name}</p>
                        <p className="font-system text-[0.55rem] text-bean-muted uppercase">{p.type}</p>
                      </div>
                      <a
                        href={p.downloadUrl}
                        download
                        className="font-system text-[0.65rem] text-cognac hover:underline tracking-widest"
                      >
                        DOWNLOAD PDF ↓
                      </a>
                    </div>
                  ))}
                </div>
              )}

              <button
                onClick={() => navigate('/vault')}
                className="font-display italic text-[1.2rem] text-bean hover:text-cognac transition-colors"
              >
                Enter the Vault →
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
