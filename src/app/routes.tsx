import { createBrowserRouter } from 'react-router';
import Foyer from './pages/Foyer';
import Studio from './pages/Studio';
import Library from './pages/Library';
import Vault from './pages/Vault';
import VaultUpgrade from './pages/VaultUpgrade';
import VaultLibrary from './pages/VaultLibrary';
import VaultSovereign from './pages/VaultSovereign';
import Articles from './pages/Articles';
import ArticleDetail from './pages/ArticleDetail';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import CheckoutInline from './pages/CheckoutInline';
import OrderSuccess from './pages/OrderSuccess';
import Media from './pages/Media';
import Partnerships from './pages/Partnerships';
import Contact from './pages/Contact';
import PlaybookCatalog from './pages/PlaybookCatalog';
import CourseCatalog from './pages/CourseCatalog';
import SaneFramework from './pages/SaneFramework';

export const router = createBrowserRouter([
  { path: '/', Component: Foyer },
  { path: '/studio', Component: Studio },
  { path: '/library', Component: Library },

  // Vault: door + all interior routes
  { path: '/vault', Component: Vault },
  { path: '/vault/upgrade', Component: VaultUpgrade },
  { path: '/vault/library', Component: VaultLibrary },
  { path: '/vault/sovereign', Component: VaultSovereign },

  // Content
  { path: '/articles', Component: Articles },
  { path: '/articles/:slug', Component: ArticleDetail },
  { path: '/shop', Component: Shop },
  { path: '/shop/:id', Component: ProductDetail },
  { path: '/checkout', Component: Checkout },
  { path: '/checkout-inline', Component: CheckoutInline },
  { path: '/success', Component: OrderSuccess },
  { path: '/media', Component: Media },
  { path: '/partnerships', Component: Partnerships },
  { path: '/contact', Component: Contact },

  // New catalog pages
  { path: '/playbooks', Component: PlaybookCatalog },
  { path: '/courses', Component: CourseCatalog },
  { path: '/sane-framework', Component: SaneFramework },
]);
