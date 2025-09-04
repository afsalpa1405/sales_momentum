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

export function LoginForm() {
  const { loginById } = useUser();
  const router = useRouter();

  const handleLogin = (userId: string) => {
    loginById(userId);
    router.push('/dashboard');
  };

  const manager = MOCK_USERS.find(u => u.role === 'manager');
  const reps = MOCK_USERS.filter(u => u.role === 'rep');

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
        {manager && (
            <Button
            size="lg"
            className="h-12 text-lg"
            onClick={() => handleLogin(manager.id)}
            >
            Login as {manager.name} (Manager)
            </Button>
        )}
        <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                    Or login as a Sales Rep
                </span>
            </div>
        </div>
        {reps.map((rep: User) => (
          <Button
            key={rep.id}
            size="lg"
            variant="secondary"
            className="h-12 text-lg"
            onClick={() => handleLogin(rep.id)}
          >
            Login as {rep.name}
          </Button>
        ))}
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground text-center w-full">Select a user to explore the dashboard.</p>
      </CardFooter>
    </Card>
  );
}
