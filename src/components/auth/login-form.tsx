'use client';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useUser } from '@/hooks/use-user';
import { MOCK_USERS } from '@/lib/data';
import { Rocket } from 'lucide-react';
import type { User } from '@/types';

// Hardcoded mapping for this specific use case.
// In a real app, this might come from user data.
const ROLE_MAP: { [key: string]: { title: string; description: string } } = {
    'user-1': { title: 'Manager Login', description: '(Sarah Chen)' }, // Manager
    'user-2': { title: 'Business Development Login', description: '(Alex Reyes)' }, // BD
    'user-3': { title: 'Sales Login', description: '(Sales Ninja)' }, // Sales
    'user-4': { title: 'Sales Support Login', description: '(Pre-Sales ProMax)' }, // Support
};


export function LoginForm() {
  const { loginById } = useUser();
  const router = useRouter();

  const handleLogin = (userId: string) => {
    loginById(userId);
    router.push('/dashboard');
  };

  const manager = MOCK_USERS.find(u => u.role === 'manager');
  const reps = MOCK_USERS.filter(u => u.role === 'rep');
  
  const sortedUsers = [
      MOCK_USERS.find(u => u.id === 'user-1'), // Manager
      MOCK_USERS.find(u => u.id === 'user-2'), // BD
      MOCK_USERS.find(u => u.id === 'user-3'), // Sales
      MOCK_USERS.find(u => u.id === 'user-4'), // Support
  ].filter((u): u is User => u !== undefined);


  return (
    <Card className="w-full max-w-md mx-auto shadow-2xl">
      <CardHeader className="text-center space-y-4">
        <Rocket className="mx-auto h-16 w-16 text-primary" />
        <CardTitle className="text-4xl font-bold tracking-tight">
          Momentum Leap
        </CardTitle>
        <CardDescription className="text-lg">
          Your Sales Habit & KPI Tracker
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 pt-4">
        {sortedUsers.map((user) => (
          <Button
            key={user.id}
            size="lg"
            variant={user.role === 'manager' ? 'default' : 'secondary'}
            className="h-auto text-lg flex flex-col py-3"
            onClick={() => handleLogin(user.id)}
          >
            <span>{ROLE_MAP[user.id]?.title || `Login as ${user.name}`}</span>
            <span className="text-sm font-normal opacity-80">{ROLE_MAP[user.id]?.description || ''}</span>
          </Button>
        ))}
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground text-center w-full">Select a profile to explore the dashboard.</p>
      </CardFooter>
    </Card>
  );
}
