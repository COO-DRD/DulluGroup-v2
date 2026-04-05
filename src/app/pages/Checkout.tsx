import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Lock, CreditCard, Phone, ArrowLeft, Check } from 'lucide-react';
import MainNav from '../components/MainNav';

type PaymentMethod = 'mpesa' | 'card' | null;
type CheckoutStep = 'auth' | 'payment' | 'processing' | 'success';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, total, clearCart } = useCart();
  const { isAuthenticated, user, login, signUp } = useAuth();
  
  const [step, setStep] = useState<CheckoutStep>('auth');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(null);
  const [isLogin, setIsLogin] = useState(true);
  
  // Auth form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  
  // Payment forms
  const [mpesaPhone, setMpesaPhone] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  useEffect(() => {
    if (items.length === 0) {
      navigate('/shop');
    }
    if (isAuthenticated) {
      setStep('payment');
    }
  }, [items, isAuthenticated, navigate]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);

    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await signUp(email, password, name);
      }
      setStep('payment');
    } catch (error) {
      setAuthError('Authentication failed. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');

    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));

    setStep('success');
    setTimeout(() => {
      clearCart();
      navigate('/shop');
    }, 5000);
  };

  if (step === 'processing') {
    return <ProcessingState />;
  }

  if (step === 'success') {
    return <SuccessState />;
  }

  return (
    <>
      <MainNav />
      <div className="min-h-screen py-20 px-6 pt-32">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/shop')}
            className="flex items-center gap-2 font-system text-[0.65rem] text-bean-muted hover:text-cognac mb-8"
          >
            <ArrowLeft className="w-3 h-3" />
            Back to Shop
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Auth/Payment Form */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="font-display text-[3rem] text-bean mb-8 pressed-ink">
                  Checkout
                </h1>

                {/* Progress indicator */}
                <div className="flex items-center gap-4 mb-8">
                  <div className={`flex items-center gap-2 ${step === 'auth' || !isAuthenticated ? 'text-cognac' : 'text-bean-muted'}`}>
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-system text-xs ${
                      isAuthenticated ? 'bg-cognac border-cognac text-parchment' : 'border-cognac'
                    }`}>
                      {isAuthenticated ? <Check className="w-4 h-4" /> : '1'}
                    </div>
                    <span className="font-system text-[0.65rem]">Account</span>
                  </div>
                  <div className="h-[1px] flex-1 bg-bean" />
                  <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-cognac' : 'text-bean-muted'}`}>
                    <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center font-system text-xs">
                      2
                    </div>
                    <span className="font-system text-[0.65rem]">Payment</span>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  {step === 'auth' && !isAuthenticated && (
                    <motion.div
                      key="auth"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      {/* Auth Form */}
                      <div className="bg-parchment-2 border border-bean rounded-sm p-6">
                        <div className="flex gap-4 mb-6">
                          <button
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 pb-2 border-b-2 font-display ${
                              isLogin ? 'border-cognac text-cognac' : 'border-transparent text-bean-muted'
                            }`}
                          >
                            Sign In
                          </button>
                          <button
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 pb-2 border-b-2 font-display ${
                              !isLogin ? 'border-cognac text-cognac' : 'border-transparent text-bean-muted'
                            }`}
                          >
                            Sign Up
                          </button>
                        </div>

                        <form onSubmit={handleAuth} className="space-y-4">
                          {!isLogin && (
                            <div>
                              <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                                NAME
                              </label>
                              <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                              />
                            </div>
                          )}
                          
                          <div>
                            <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                              EMAIL
                            </label>
                            <input
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              required
                              className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                            />
                          </div>

                          <div>
                            <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                              PASSWORD
                            </label>
                            <input
                              type="password"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              required
                              className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                            />
                          </div>

                          {authError && (
                            <p className="font-system text-[0.6rem] text-[#8B3A3A]">
                              {authError}
                            </p>
                          )}

                          <button
                            type="submit"
                            disabled={authLoading}
                            className="w-full bg-cognac text-parchment py-3 rounded-sm font-display hover:bg-bean transition-colors disabled:opacity-50"
                          >
                            {authLoading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
                          </button>
                        </form>

                        <div className="mt-4 flex items-center gap-2 text-bean-muted">
                          <Lock className="w-3 h-3" />
                          <p className="font-system text-[0.6rem]">
                            Secure checkout. Your data is encrypted.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 'payment' && isAuthenticated && (
                    <motion.div
                      key="payment"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                    >
                      <div className="space-y-6">
                        <p className="font-body text-bean-2">
                          Welcome back, {user?.name}! Choose your payment method:
                        </p>

                        {/* Payment method selection */}
                        <div className="grid grid-cols-2 gap-4">
                          <button
                            onClick={() => setPaymentMethod('mpesa')}
                            className={`p-6 border-2 rounded-sm flex flex-col items-center gap-2 transition-all ${
                              paymentMethod === 'mpesa'
                                ? 'border-cognac bg-cognac-light'
                                : 'border-bean hover:border-cognac'
                            }`}
                          >
                            <Phone className="w-8 h-8 text-cognac" />
                            <span className="font-display">M-Pesa</span>
                          </button>

                          <button
                            onClick={() => setPaymentMethod('card')}
                            className={`p-6 border-2 rounded-sm flex flex-col items-center gap-2 transition-all ${
                              paymentMethod === 'card'
                                ? 'border-cognac bg-cognac-light'
                                : 'border-bean hover:border-cognac'
                            }`}
                          >
                            <CreditCard className="w-8 h-8 text-cognac" />
                            <span className="font-display">Card</span>
                          </button>
                        </div>

                        {/* Payment forms */}
                        <AnimatePresence mode="wait">
                          {paymentMethod === 'mpesa' && (
                            <motion.form
                              key="mpesa"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              onSubmit={handlePayment}
                              className="bg-parchment-2 border border-bean rounded-sm p-6 space-y-4"
                            >
                              <div>
                                <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                                  M-PESA PHONE NUMBER
                                </label>
                                <input
                                  type="tel"
                                  value={mpesaPhone}
                                  onChange={(e) => setMpesaPhone(e.target.value)}
                                  placeholder="254712345678"
                                  required
                                  className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                                />
                              </div>

                              <p className="font-system text-[0.6rem] text-bean-muted">
                                You will receive an STK push notification to complete the payment.
                              </p>

                              <button
                                type="submit"
                                className="w-full bg-cognac text-parchment py-3 rounded-sm font-display hover:bg-bean transition-colors"
                              >
                                Pay KES {total.toLocaleString()}
                              </button>
                            </motion.form>
                          )}

                          {paymentMethod === 'card' && (
                            <motion.form
                              key="card"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -10 }}
                              onSubmit={handlePayment}
                              className="bg-parchment-2 border border-bean rounded-sm p-6 space-y-4"
                            >
                              <div>
                                <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                                  CARD NUMBER
                                </label>
                                <input
                                  type="text"
                                  value={cardNumber}
                                  onChange={(e) => setCardNumber(e.target.value)}
                                  placeholder="4242 4242 4242 4242"
                                  required
                                  className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                                />
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                                    EXPIRY
                                  </label>
                                  <input
                                    type="text"
                                    value={cardExpiry}
                                    onChange={(e) => setCardExpiry(e.target.value)}
                                    placeholder="MM/YY"
                                    required
                                    className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                                  />
                                </div>
                                <div>
                                  <label className="block font-system text-[0.65rem] text-bean-muted mb-2">
                                    CVC
                                  </label>
                                  <input
                                    type="text"
                                    value={cardCvc}
                                    onChange={(e) => setCardCvc(e.target.value)}
                                    placeholder="123"
                                    required
                                    className="w-full bg-parchment border border-bean px-4 py-2 text-bean font-body focus:outline-none focus:border-cognac"
                                  />
                                </div>
                              </div>

                              <button
                                type="submit"
                                className="w-full bg-cognac text-parchment py-3 rounded-sm font-display hover:bg-bean transition-colors"
                              >
                                Pay KES {total.toLocaleString()}
                              </button>
                            </motion.form>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Right: Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:sticky lg:top-8 h-fit"
            >
              <div className="bg-parchment-2 border border-bean rounded-sm p-6">
                <h2 className="font-display text-2xl text-bean mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-body text-sm text-bean">{item.name}</p>
                        <p className="font-system text-[0.6rem] text-bean-muted">
                          Qty: {item.quantity}
                        </p>
                      </div>
                      <p className="font-system text-sm text-bean">
                        KES {(item.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-bean pt-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-system text-[0.65rem] text-bean-muted">SUBTOTAL</span>
                    <span className="font-system text-sm text-bean">KES {total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-system text-[0.65rem] text-bean-muted">VAT (16%)</span>
                    <span className="font-system text-sm text-bean">KES {Math.round(total * 0.16).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-bean">
                    <span className="font-display text-lg text-bean">Total</span>
                    <span className="font-display text-2xl text-bean">
                      KES {Math.round(total * 1.16).toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-cognac-light rounded-sm">
                  <p className="font-system text-[0.6rem] text-bean-muted">
                    <Lock className="w-3 h-3 inline mr-1" />
                    All transactions are secure and encrypted. Digital products will be delivered instantly to your email.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  );
}

function ProcessingState() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <motion.div
          className="w-24 h-24 rounded-full border-2 border-cognac border-t-transparent mx-auto mb-8"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <h2 className="font-display text-2xl text-bean mb-4">Processing Payment</h2>
        <p className="font-system text-[0.65rem] text-bean-muted">
          Please wait while we confirm your transaction...
        </p>
      </motion.div>
    </div>
  );
}

function SuccessState() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
          className="w-24 h-24 rounded-full bg-cognac flex items-center justify-center mx-auto mb-8"
        >
          <Check className="w-12 h-12 text-parchment" />
        </motion.div>
        
        <h2 className="font-display text-3xl text-bean mb-4 pressed-ink">
          Payment Successful
        </h2>
        
        <p className="font-body text-bean-2 mb-8">
          Your order has been confirmed. Check your email for download links and access instructions.
        </p>
        
        <p className="font-system text-[0.6rem] text-bean-muted">
          Redirecting to shop...
        </p>
      </motion.div>
    </div>
  );
}