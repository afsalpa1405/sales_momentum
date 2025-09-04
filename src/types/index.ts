import type { LucideIcon } from 'lucide-react';

export type UserRole = 'manager' | 'rep';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  avatarUrl: string;
  teamId: string;
}

export interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  repId: string;
  streak: number;
}

export interface Badge {
  id:string;
  name: string;
  description: string;
  icon: LucideIcon;
  threshold: number; // e.g., number of calls to earn the badge
  goalType: string; // e.g., 'Discovery Calls'
}

export interface UserBadge {
  userId: string;
  badgeId: string;
  earnedOn: Date;
}

export interface Project {
  id: string;
  name: string;
  repId: string;
  status: 'On Track' | 'At Risk' | 'Delayed';
  nextAction: string;
  nudge: string;
}
