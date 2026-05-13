import React, { createContext, useContext, useState, useEffect } from 'react';
import type { CurrentUser, UserRole } from '@/lib/types';
import { getCurrentUser, setCurrentUser, getMotherByEmail, getLeaderByEmail, initData } from '@/lib/data';

interface AuthContextType {
  user: CurrentUser | null;
  login: (email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<CurrentUser | null>(null);

  useEffect(() => {
    initData();
    const stored = getCurrentUser();
    if (stored) setUserState(stored);
  }, []);

  const login = (email: string, password: string, role: UserRole): boolean => {
    if (role === 'admin') {
      if (email === 'admin@wowmom.org' && password === 'admin123') {
        const adminUser: CurrentUser = { id: 'admin', role: 'admin', email, name: 'System Admin' };
        setUserState(adminUser);
        setCurrentUser(adminUser);
        return true;
      }
      return false;
    }

    if (role === 'mother') {
      const mother = getMotherByEmail(email);
      if (mother && mother.password === password) {
        const u: CurrentUser = { id: mother.id, role: 'mother', email, name: mother.fullName };
        setUserState(u);
        setCurrentUser(u);
        return true;
      }
      return false;
    }

    if (role === 'leader') {
      const leader = getLeaderByEmail(email);
      if (leader && leader.password === password && leader.approvedByAdmin) {
        const u: CurrentUser = { id: leader.id, role: 'leader', email, name: leader.fullName };
        setUserState(u);
        setCurrentUser(u);
        return true;
      }
      return false;
    }

    return false;
  };

  const logout = () => {
    setUserState(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}