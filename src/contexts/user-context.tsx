'use client';

import React, { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import type { User } from '@/types';
import { MOCK_USERS } from '@/lib/data';
import { useRouter } from 'next/navigation';

interface UserContextType {
  user: User | null;
  loginById: (userId: string) => void;
  logout: () => void;
}

export const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedUserId = localStorage.getItem('userId');
      if (storedUserId) {
        const foundUser = MOCK_USERS.find(u => u.id === storedUserId);
        setUser(foundUser || null);
      }
    } catch (error) {
      console.log('localStorage not available');
    }
    setLoading(false);
  }, []);

  const loginById = useCallback((userId: string) => {
    const userToLogin = MOCK_USERS.find(u => u.id === userId);
    if (userToLogin) {
      setUser(userToLogin);
      try {
        localStorage.setItem('userId', userId);
        localStorage.setItem('userRole', userToLogin.role);
      } catch (error) {
        console.log('localStorage not available');
      }
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem('userId');
      localStorage.removeItem('userRole');
      router.push('/');
    } catch (error) {
      console.log('localStorage not available');
    }
  }, [router]);

  const value = useMemo(() => ({ user, loginById, logout }), [user, loginById, logout]);

  if (loading) {
      return <div className="flex h-screen w-full items-center justify-center bg-background"><p>Loading...</p></div>;
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}
