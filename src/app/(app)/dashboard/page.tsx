import { ManagerDashboard } from '@/components/dashboard/manager-dashboard';
import { RepDashboard } from '@/components/dashboard/rep-dashboard';
import { cookies } from 'next/headers';

// This function simulates getting the user role.
// In a real app, you might get this from a session cookie or an API call.
function getUserRole() {
  const cookieStore = cookies();
  const userRole = cookieStore.get('userRole')?.value;
  return userRole === 'manager' ? 'manager' : 'rep';
}

export default function DashboardPage() {
  const role = getUserRole();

  return (
    <div className="space-y-6">
      {role === 'manager' ? <ManagerDashboard /> : <RepDashboard />}
    </div>
  );
}
