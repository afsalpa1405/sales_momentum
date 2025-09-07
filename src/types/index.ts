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

export type BadgeCategory = 'Core Performance' | 'Strategic Habits' | 'Professional Development';
export interface Badge {
  id:string;
  name: string;
  description: string;
  icon: LucideIcon;
  category: BadgeCategory;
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


// Business Development Specific Types
export interface BD_KPI {
    id: string;
    title: string;
    target: number;
    current: number;
    streak: number;
    kpiArea: 'Market Penetration' | 'Engagement' | 'Opportunity Generation' | 'Pipeline Contribution';
}

export interface BD_Project {
    id: string;
    name: string;
}

export interface BD_Stakeholder {
    id: string;
    name: string;
    role: string;
    avatarUrl: string;
    projectId: string;
    ratings: {
        LevelOfSupport: 'Advocate' | 'Supporter' | 'Neutral' | 'Detractor';
        StrategicImportance: 'Critical' | 'Important' | 'Not Critical';
        RiskLevel: 'High' | 'Moderate' | 'Low';
        EngagementPriority: 'Focused' | 'Regular' | 'Low';
        ProjectImpact: 'Substantial' | 'Significant' | 'Low';
    };
}
