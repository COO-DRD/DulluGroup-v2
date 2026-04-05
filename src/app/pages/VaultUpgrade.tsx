import { motion } from 'motion/react';
import { useNavigate } from 'react-router';

export default function VaultUpgrade() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <a
        href="/vault"
        className="fixed top-6 left-6 font-system text-[0.6rem] text-bean-muted hover:text-cognac transition-colors"
      >
        ← Back
      </a>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full"
      >
        <h1 className="font-display italic text-[2rem] text-bean pressed-ink mb-4 text-center">
          You're at the threshold.
        </h1>
        <div className="h-[1px] bg-cognac mb-12" />

        <div className="space-y-12">

          {/* Option 1: Check purchases */}
          <div>
            <p className="font-display text-[1.2rem] text-bean mb-2">
              Already purchased something?
            </p>
            <p className="font-body text-bean-2 leading-[1.7] mb-4">
              If you've bought a playbook or session and aren't seeing access,
              we can look that up for you.
            </p>
            <button
              onClick={() => {
                // In production: API call to verify purchase by email
                // For now, grant member access
                navigate('/vault/library');
              }}
              className="font-display italic text-cognac hover:underline text-[1rem]"
            >
              → Check my purchases
            </button>
          </div>

          <div className="h-[1px] bg-[var(--border)]" />

          {/* Option 2: Sovereign subscription */}
          <div>
            <p className="font-display text-[1.2rem] text-bean mb-2">
              Become a Vault Sovereign.
            </p>
            <p className="font-body text-bean-2 leading-[1.7] mb-2">
              Full estate access. Your personal strategy document — the Architecture
              Memo — written by Ian. A live gap score updated as your business evolves.
              And a direct line to Ian (one message per week).
            </p>
            <p className="font-system text-[0.65rem] text-bean-muted mb-4">
              KES 500 / month · KES 5,000 / year · Cancel any time.
            </p>
            <a
              href="/checkout"
              className="font-display italic text-cognac hover:underline text-[1rem]"
            >
              → Enter the estate
            </a>
          </div>

          <div className="h-[1px] bg-[var(--border)]" />

          {/* Contact */}
          <p className="font-system text-[0.6rem] text-bean-muted text-center">
            Not sure which applies?{' '}
            <a href="/contact" className="text-cognac hover:underline">
              Ask Ian directly.
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
