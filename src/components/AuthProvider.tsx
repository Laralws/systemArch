import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType>({ 
  user: null, 
  loading: true, 
  login: async () => {}, 
  logout: () => {} 
});

const MOCK_USERS: Record<string, any> = {
  'admin@archiview.com': { 
    id: '1', 
    email: 'admin@archiview.com', 
    password: 'admin123', 
    displayName: 'Admin Archiview', 
    role: 'admin' 
  },
  'cliente@gmail.com': { 
    id: '2', 
    email: 'cliente@gmail.com', 
    password: 'cliente123', 
    displayName: 'Ricardo Almeida', 
    role: 'client' 
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('archiview_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error('Error loading user from storage', e);
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const mockUser = MOCK_USERS[email];
    if (mockUser && mockUser.password === password) {
      const { password: _, ...userData } = mockUser;
      setUser(userData);
      localStorage.setItem('archiview_user', JSON.stringify(userData));
    } else {
      throw new Error('Credenciais inválidas. Use os dados informados na tela de login.');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('archiview_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
