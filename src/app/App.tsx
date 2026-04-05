import { RouterProvider } from 'react-router';
import { router } from './routes';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import DarkModeToggle from './components/DarkModeToggle';
import StellaChat from './components/StellaChat';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <RouterProvider router={router} />
          <DarkModeToggle />
          <StellaChat />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
