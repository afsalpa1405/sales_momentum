import { LoginForm } from '@/components/auth/login-form';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-8 bg-background">
      <LoginForm />
    </main>
  );
}
