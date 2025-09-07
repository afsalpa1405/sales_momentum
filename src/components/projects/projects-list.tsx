
'use client';

import type { Project } from '@/types';
import { MOCK_PROJECTS } from '@/lib/data';
import { useUser } from '@/hooks/use-user';
import { ProjectsPanel } from './projects-panel';


export function ProjectsList() {
  const { user } = useUser();
  const projects = user ? MOCK_PROJECTS.filter(p => p.repId === user.id) : [];

  return (
    <ProjectsPanel projects={projects} />
  );
}
