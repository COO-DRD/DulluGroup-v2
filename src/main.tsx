import { createRoot } from 'react-dom/client';
import App from './app/App.tsx';
import './styles/index.css';
import { ClerkProvider } from '@clerk/clerk-react';

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string;

const root = createRoot(document.getElementById('root')!);

if (CLERK_KEY && !CLERK_KEY.includes('your_clerk')) {
  root.render(
    <ClerkProvider publishableKey={CLERK_KEY}>
      <App />
    </ClerkProvider>
  );
} else {
  // Dev mode: Clerk not yet configured — app still loads
  console.warn('[Dullu] Add VITE_CLERK_PUBLISHABLE_KEY to .env.local to enable auth');
  root.render(<App />);
}