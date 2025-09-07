'use client';

import { useUser } from '@/hooks/use-user';
import { MOCK_GOALS, MOCK_PROJECTS } from '@/lib/data';
import { GoalProgressCard } from './goal-progress-card';
import { BadgesPanel } from './badges-panel';
import { ProjectsPanel } from './projects-panel';
import { Button } from '../ui/button';
import { PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { BD_MOCK_PROJECTS, BD_STAKEHOLDERS, MOCK_BD_KPIS } from '@/lib/bd-data';
import { BusinessDevelopmentDashboard } from './bd-dashboard';

export function RepDashboard() {
  const { user } = useUser();
  const repGoals = user ? MOCK_GOALS.filter(g => g.repId === user.id) : [];
  const repProjects = user ? MOCK_PROJECTS.filter(p => p.repId === user.id) : [];

  if (!user) {
    return null;
  }

  // Route to the specialized BD dashboard for Alex Reyes
  if (user.id === 'user-2') {
    return <BusinessDevelopmentDashboard user={user} kpis={MOCK_BD_KPIS} projects={BD_MOCK_PROJECTS} stakeholders={BD_STAKEHOLDERS} />;
  }

  // Existing dashboard for other reps (Maria, David)
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {user.name.split(' ')[0]}!
          </h1>
          <p className="text-muted-foreground">
            Here's your progress for the week. Keep up the momentum!
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Log Activity
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Log an Activity</DialogTitle>
              <DialogDescription>
                Select an activity to log. This will update your goal progress. (Feature in development)
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 text-center text-muted-foreground">
              Activity logging form will be here.
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-4">
          Weekly Goals
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {repGoals.map(goal => (
            <GoalProgressCard key={goal.id} goal={goal} />
          ))}
        </div>
      </div>

      {repProjects.length > 0 && (
        <div>
            <h2 className="text-2xl font-semibold tracking-tight mb-4">
                Live Projects
            </h2>
            <ProjectsPanel projects={repProjects} />
        </div>
      )}

      <div>
        <h2 className="text-2xl font-semibold tracking-tight mb-4">
          Your Badges
        </h2>
        <BadgesPanel userId={user.id} />
      </div>
    </div>
  );
}
