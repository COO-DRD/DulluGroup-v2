import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  tier?: 'member' | 'sovereign';
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  signUp: (email: string, password: string, name: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('dullu-user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('dullu-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('dullu-user');
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    // Mock authentication - in production, use Supabase
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: 'user-' + Date.now(),
      email,
      name: email.split('@')[0],
    };
    setUser(mockUser);
  };

  const signUp = async (email: string, password: string, name: string) => {
    // Mock sign up - in production, use Supabase
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const mockUser: User = {
      id: 'user-' + Date.now(),
      email,
      name,
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        signUp,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
