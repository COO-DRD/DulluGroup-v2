import { useState } from 'react';
import { Link } from 'react-router';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function MainNav() {
  const [isOpen, setIsOpen] = useState(false);
  const { itemCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();

  const primaryLinks = [
    { to: '/studio', label: 'Studio' },
    { to: '/library', label: 'Library' },
    { to: '/shop', label: 'Shop' },
    { to: '/media', label: 'Media' },
    { to: '/vault', label: 'Vault' },
    { to: '/articles', label: 'Archive' },
    { to: '/partnerships', label: 'Partnerships' },
    { to: '/contact', label: 'Contact' },
  ];

  const catalogLinks = [
    { to: '/playbooks', label: 'Playbooks' },
    { to: '/courses', label: 'Courses' },
    { to: '/sane-framework', label: 'S.A.N.E.' },
  ];

  const allMobileLinks = [...primaryLinks, ...catalogLinks];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 bg-parchment/95 backdrop-blur-sm border-b border-bean">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="font-display text-xl tracking-widest text-bean hover:text-cognac transition-colors">
            DULLU GROUP
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {primaryLinks.slice(0, 4).map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Divider */}
            <div className="w-px h-3 bg-[var(--border)]" />

            {/* Catalog sub-links */}
            {catalogLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors"
              >
                {link.label}
              </Link>
            ))}

            {/* Cart icon → goes to checkout */}
            <Link
              to="/checkout-inline"
              className="relative flex items-center gap-1 font-system text-[0.65rem] text-bean-muted hover:text-cognac transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-cognac text-parchment rounded-full flex items-center justify-center text-[0.6rem] font-system">
                  {itemCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="font-system text-[0.65rem] text-bean-muted">
                  {user?.name}
                </span>
                <button
                  onClick={logout}
                  className="font-system text-[0.65rem] text-cognac hover:underline"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/vault"
                className="font-system text-[0.65rem] text-cognac hover:underline"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile: cart badge + hamburger */}
          <div className="md:hidden flex items-center gap-4">
            <Link to="/checkout-inline" className="relative">
              <ShoppingCart className="w-5 h-5 text-bean-muted" />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-cognac text-parchment rounded-full flex items-center justify-center text-[0.5rem] font-system">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-bean hover:text-cognac transition-colors"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[73px] left-0 right-0 z-30 bg-parchment border-b border-bean md:hidden overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {allMobileLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="block font-display text-lg text-bean hover:text-cognac transition-colors"
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-4 border-t border-bean">
                {isAuthenticated ? (
                  <div className="space-y-2">
                    <p className="font-system text-[0.65rem] text-bean-muted">
                      Signed in as {user?.name}
                    </p>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="font-display text-cognac hover:underline"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/vault"
                    onClick={() => setIsOpen(false)}
                    className="block font-display text-cognac hover:underline"
                  >
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
