
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { UserProfile } from '../types';
import { memberService } from '../services/memberService';

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string) => Promise<void>;
  register: (data: Partial<UserProfile>) => Promise<void>;
  logout: () => void;
  loading: boolean;
  updateUser: (data: Partial<UserProfile>) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(false);

  // Check for existing session on mount
  useEffect(() => {
    const initAuth = async () => {
      // In a real app, verify token with backend
      const savedUser = localStorage.getItem('yoogoo_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    };
    initAuth();
  }, []);

  const login = async (email: string) => {
    setLoading(true);
    try {
      const loggedInUser = await memberService.login(email);
      setUser(loggedInUser);
      localStorage.setItem('yoogoo_user', JSON.stringify(loggedInUser));
    } finally {
      setLoading(false);
    }
  };

  const register = async (data: Partial<UserProfile>) => {
    setLoading(true);
    try {
      const newUser = await memberService.register(data);
      setUser(newUser);
      localStorage.setItem('yoogoo_user', JSON.stringify(newUser));
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('yoogoo_user');
  };

  const updateUser = (data: Partial<UserProfile>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('yoogoo_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
