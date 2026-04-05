import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import { motion } from 'motion/react';
import { products, Product } from './ProductDetail';
import { processMpesaPayment, processStripePayment } from '../../lib/payment';
import { useCart } from '../context/CartContext';

/* A lightweight view of what we're checking out */
interface LineItem {
  id: string;
  name: string;
  price: number;
  usd: number;
}

export default function CheckoutInline() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { items: cartItems, clearCart } = useCart();
  const productId = searchParams.get('product');

  /* If ?product= present → single item; else → full cart */
  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'mpesa' | 'stripe' | null>(null);

  // M-Pesa specific state
  const [phone, setPhone] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (productId) {
      const p = products.find((prod) => prod.id === productId);
      if (p) {
        setLineItems([{ id: p.id, name: p.name, price: p.price, usd: p.usd }]);
      } else {
        navigate('/shop');
      }
    } else {
      // Cart-based checkout
      if (cartItems.length === 0) {
        navigate('/shop');
        return;
      }
      const li: LineItem[] = cartItems.map((ci) => {
        const p = products.find((prod) => prod.id === ci.id);
        return {
          id: ci.id,
          name: ci.name,
          price: ci.price * ci.quantity,
          usd: (p?.usd ?? 0) * ci.quantity,
        };
      });
      setLineItems(li);
    }
  }, [productId, cartItems, navigate]);

  if (lineItems.length === 0) return null;

  const totalKes = lineItems.reduce((s, i) => s + i.price, 0);
  const totalUsd = lineItems.reduce((s, i) => s + i.usd, 0);

  /* Success route — pass all purchased IDs as a comma-separated query param */
  const successRoute = () => {
    const ids = lineItems.map((i) => i.id).join(',');
    return `/success?products=${encodeURIComponent(ids)}&method=mpesa`;
  };

  const handleMpesaSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 9) {
      setError('Please enter a valid phone number');
      return;
    }
    setIsProcessing(true);
    setError('');

    try {
      /* Process simulation */
      const result = await processMpesaPayment({
        productId: lineItems[0].id,
        phone,
        amount: totalKes,
      });

      if (result.ok) {
        clearCart();
        navigate(successRoute());
      } else {
        setError(result.error || 'Payment failed. Please try again.');
        setIsProcessing(false);
      }
    } catch {
      setError('An unexpected error occurred.');
      setIsProcessing(false);
    }
  };

  const handleStripeSubmit = async () => {
    setIsProcessing(true);
    try {
      const result = await processStripePayment({
        productIds: lineItems.map(i => i.id),
        amount: totalUsd,
      });

      if (result.ok && result.url) {
        clearCart();
        window.location.href = result.url;
      } else {
        setError(result.error || 'Failed to initialize Stripe checkout.');
        setIsProcessing(false);
      }
    } catch {
      setError('An unexpected error occurred.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen py-24 px-6 flex items-center justify-center relative bg-parchment-2">
      <div
        className="absolute top-6 left-6 text-[0.6rem] text-bean-muted uppercase tracking-widest cursor-pointer hover:text-cognac transition-colors"
        onClick={() => navigate(-1)}
      >
        ← Back
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full bg-parchment p-10 border border-[var(--border)] shadow-sm"
      >
        <h1 className="font-display text-[2rem] text-bean pressed-ink mb-2">Secure Checkout</h1>

        {/* Line items */}
        <div className="mb-6 space-y-1">
          {lineItems.map((item) => (
            <div key={item.id} className="flex justify-between items-baseline">
              <p className="font-body text-bean-muted italic text-[0.9rem] truncate max-w-[60%]">
                {item.name}
              </p>
              <p className="font-system text-[0.7rem] text-bean-muted">
                KES {item.price.toLocaleString()}
              </p>
            </div>
          ))}
          {lineItems.length > 1 && (
            <div className="pt-2 mt-2 border-t border-[var(--border)] flex justify-between">
              <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest">Total</p>
              <p className="font-display text-[1rem] text-bean">
                KES {totalKes.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {!paymentMethod ? (
          <div className="space-y-6">
            <div
              onClick={() => setPaymentMethod('mpesa')}
              className="border border-[var(--border)] p-6 cursor-pointer hover:border-cognac hover:bg-parchment-3 transition-colors text-center group"
            >
              <p className="font-display text-[1.4rem] text-bean group-hover:text-cognac">
                Pay KES {totalKes.toLocaleString()}
              </p>
              <p className="font-system text-[0.65rem] text-bean-muted mt-2 tracking-widest uppercase">
                Via M-Pesa
              </p>
            </div>

            <div
              onClick={() => {
                setPaymentMethod('stripe');
                handleStripeSubmit();
              }}
              className="border border-[var(--border)] p-6 cursor-pointer hover:border-cognac hover:bg-parchment-3 transition-colors text-center group"
            >
              <p className="font-display text-[1.4rem] text-bean group-hover:text-cognac">
                Pay ${totalUsd} USD
              </p>
              <p className="font-system text-[0.65rem] text-bean-muted mt-2 tracking-widest uppercase">
                Via Card / Apple Pay
              </p>
            </div>
          </div>
        ) : paymentMethod === 'mpesa' ? (
          <form onSubmit={handleMpesaSubmit} className="space-y-8">
            <div>
              <label className="block font-system text-[0.65rem] text-bean-muted uppercase tracking-widest mb-4">
                Enter exact M-Pesa phone number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 0712345678"
                className="w-full bg-transparent text-xl font-body text-center focus:outline-none transition-colors pb-2 border-b border-bean text-bean"
                onFocus={(e) => (e.currentTarget.style.borderBottomColor = 'var(--cognac)')}
                onBlur={(e) => (e.currentTarget.style.borderBottomColor = 'var(--bean)')}
                disabled={isProcessing}
                autoFocus
              />
            </div>

            {error && (
              <p className="text-[#8B3A3A] font-body text-[0.9rem] text-center">{error}</p>
            )}

            {isProcessing ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 border-2 border-cognac border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest">
                  Awaiting Confirmation...
                </p>
                <p className="font-body text-[0.85rem] mt-2 text-bean-2 italic">
                  Check your phone to enter PIN
                </p>
              </div>
            ) : (
              <div className="flex justify-between items-center pt-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod(null)}
                  className="font-system text-[0.65rem] text-bean-muted hover:text-cognac"
                >
                  ← Change method
                </button>
                <button
                  type="submit"
                  className="font-display italic text-[1.2rem] text-cognac hover:underline"
                >
                  Send Request →
                </button>
              </div>
            )}
          </form>
        ) : (
          <div className="text-center py-10">
            <div className="w-12 h-12 border-2 border-cognac border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-system text-[0.65rem] text-bean-muted uppercase tracking-widest">
              Forwarding to Stripe...
            </p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
