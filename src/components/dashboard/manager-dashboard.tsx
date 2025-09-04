'use client';

import { useUser } from '@/hooks/use-user';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { MOCK_USERS, MOCK_GOALS, calculatePoints } from '@/lib/data';
import { BarChart, Users, Trophy } from 'lucide-react';
import { LeaderboardTable } from '../leaderboard/leaderboard-table';
import { Button } from '../ui/button';
import Link from 'next/link';

export function ManagerDashboard() {
  const { user } = useUser();
  const teamMembers = MOCK_USERS.filter(u => u.role === 'rep');
  const totalActivities = MOCK_GOALS.reduce((sum, goal) => sum + goal.current, 0);
  const goalsMet = MOCK_GOALS.filter(g => g.current >= g.target).length;

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Manager Dashboard
        </h1>
        <p className="text-muted-foreground">
          Oversee your team's performance and drive success.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{teamMembers.length}</div>
            <p className="text-xs text-muted-foreground">Active sales reps</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Activities Logged</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalActivities}</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Goals Met</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goalsMet} / {MOCK_GOALS.length}</div>
            <p className="text-xs text-muted-foreground">Team-wide progress</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
                <CardTitle>Team Leaderboard</CardTitle>
                <CardDescription>Top performers this week.</CardDescription>
            </div>
            <Button asChild variant="outline">
                <Link href="/leaderboard">View All</Link>
            </Button>
        </CardHeader>
        <CardContent>
          <LeaderboardTable repData={teamMembers.map(rep => ({...rep, points: calculatePoints(rep.id)})).sort((a,b) => b.points - a.points)} limit={3} />
        </CardContent>
      </Card>
    </div>
  );
}
