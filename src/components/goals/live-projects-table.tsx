'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

const mockProjects = [
  {
    id: 1,
    name: 'Neptune WTP - Phase 2 Pumps',
    status: 'On Track',
    nextAction: 'Finalize pump specifications with vendor.',
    nudge: "Let's get those specs locked in to keep the momentum!",
  },
  {
    id: 2,
    name: 'Triton Industrial Valve Assembly Line',
    status: 'At Risk',
    nextAction: 'Resolve CNC machine programming error.',
    nudge: 'The CNC is the bottleneck. A quick fix can get us back on schedule.',
  },
  {
    id: 3,
    name: 'Aqua-Pure Filtration System Skid',
    status: 'Delayed',
    nextAction: 'Source alternative membrane supplier.',
    nudge: 'The current supplier is holding us back. Time to pivot!',
  },
  {
    id: 4,
    name: 'City of Springfield Water Main Upgrade',
    status: 'On Track',
    nextAction: 'Submit pre-fabrication drawings for approval.',
    nudge: 'Approval is the next gate. Let\'s push these drawings through!',
  },
];

const statusColors = {
  'On Track': 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-300 dark:border-green-800',
  'At Risk': 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/50 dark:text-yellow-300 dark:border-yellow-800',
  'Delayed': 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/50 dark:text-red-300 dark:border-red-800',
};

export function LiveProjectsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Projects</CardTitle>
        <CardDescription>
          Real-time status of key discrete manufacturing projects.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Project Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Next Action</TableHead>
              <TableHead className="text-right">Actionable Nudge</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockProjects.map((project) => (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.name}</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn('font-semibold', statusColors[project.status as keyof typeof statusColors])}
                  >
                    {project.status}
                  </Badge>
                </TableCell>
                <TableCell>{project.nextAction}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2 text-muted-foreground">
                    <Lightbulb className="h-4 w-4 text-accent" />
                    <span className="text-xs italic">{project.nudge}</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}