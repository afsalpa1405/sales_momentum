'use client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { useUser } from '@/hooks/use-user';
import { MOCK_USERS } from '@/lib/data';
import { Rocket } from 'lucide-react';
import type { User } from '@/types';

const ROLE_MAP: { [key: string]: { title: string; description: string } } = {
    'user-1': { title: 'Login as Manager', description: 'Oversee team performance and analytics.' },
    'user-2': { title: 'Login as Business Development', description: 'Manage long-term projects and stakeholders.' },
    'user-3': { title: 'Login as Sales Rep', description: 'Track weekly goals and sales pipeline.' },
    'user-4': { title: 'Login as Sales Support', description: 'Handle quotations and technical verifications.' },
};


export function LoginForm() {
  const { loginById } = useUser();
  const router = useRouter();

  const handleLogin = (userId: string) => {
    loginById(userId);
    router.push('/dashboard');
  };
  
  const sortedUsers = [
      MOCK_USERS.find(u => u.id === 'user-1'), // Manager
      MOCK_USERS.find(u => u.id === 'user-2'), // BD
      MOCK_USERS.find(u => u.id === 'user-3'), // Sales
      MOCK_USERS.find(u => u.id === 'user-4'), // Support
  ].filter((u): u is User => u !== undefined);


  return (
    <div className="w-full max-w-md mx-auto flex flex-col items-center text-center">
      <Rocket className="h-20 w-20 text-primary mb-6" />
      <h1 className="text-5xl font-bold tracking-tight text-foreground">
        Momentum Leap
      </h1>
      <p className="mt-4 text-xl text-muted-foreground">
        Your Sales Habit & KPI Tracker
      </p>

      <div className="w-full grid gap-4 mt-10">
        {sortedUsers.map((user) => (
          <Button
            key={user.id}
            size="lg"
            variant={user.role === 'manager' ? 'default' : 'secondary'}
            className="h-auto text-lg flex flex-col py-4 items-start text-left"
            onClick={() => handleLogin(user.id)}
          >
            <span className="font-semibold">{ROLE_MAP[user.id]?.title || `Login as ${user.name}`}</span>
            <span className="text-sm font-normal opacity-80">{ROLE_MAP[user.id]?.description || ''}</span>
          </Button>
        ))}
      </div>
       <p className="text-xs text-muted-foreground text-center w-full mt-8">Select a profile to explore the dashboard.</p>
    </div>
  );
}
