'use client';

import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { User, UserRole } from '@/types';
import { MOCK_USERS } from '@/lib/data';
import { useRouter } from 'next/navigation';

interface UserContextType {
  user: User | null;
  login: (role: UserRole) => void;
  logout: () => void;
}

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUserRole = localStorage.getItem('userRole');
      if (storedUserRole) {
        // Find the first user with the stored role. In a real app, this would be a specific user ID.
        const foundUser = MOCK_USERS.find(u => u.role === storedUserRole);
        setUser(foundUser || null);
      }
    } catch (error) {
      console.log('localStorage not available');
    }
    setLoading(false);
  }, []);

  const login = useCallback((role: UserRole) => {
    const userToLogin = MOCK_USERS.find(u => u.role === role);
    if (userToLogin) {
      setUser(userToLogin);
      try {
        localStorage.setItem('userRole', role);
      } catch (error) {
        console.log('localStorage not available');
      }
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem('userRole');
      router.push('/');
    } catch (error) {
      console.log('localStorage not available');
    }
  }, [router]);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  if (loading) {
      return <div className="flex h-screen w-full items-center justify-center bg-background"><p>Loading...</p></div>;
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}
