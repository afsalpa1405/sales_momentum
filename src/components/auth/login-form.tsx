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
import type { UserRole } from '@/types';
import { Rocket } from 'lucide-react';

export function LoginForm() {
  const { login } = useUser();
  const router = useRouter();

  const handleLogin = (role: UserRole) => {
    login(role);
    router.push('/dashboard');
  };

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
        <Button
          size="lg"
          className="h-12 text-lg"
          onClick={() => handleLogin('manager')}
        >
          Login as Manager
        </Button>
        <Button
          size="lg"
          variant="secondary"
          className="h-12 text-lg"
          onClick={() => handleLogin('rep')}
        >
          Login as Sales Rep
        </Button>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground text-center w-full">Select a role to explore the dashboard.</p>
      </CardFooter>
    </Card>
  );
}
