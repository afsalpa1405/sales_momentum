import type { User, Goal, Badge, UserBadge, Project } from '@/types';
import { Award, Medal, Star, Trophy, Zap } from 'lucide-react';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Sarah Chen', role: 'manager', avatarUrl: 'https://picsum.photos/100/100?random=1', teamId: 'team-1' },
  { id: 'user-2', name: 'Alex Reyes', role: 'rep', avatarUrl: 'https://picsum.photos/100/100?random=2', teamId: 'team-1' },
  { id: 'user-3', name: 'Maria Garcia', role: 'rep', avatarUrl: 'https://picsum.photos/100/100?random=3', teamId: 'team-1' },
  { id: 'user-4', name: 'David Lee', role: 'rep', avatarUrl: 'https://picsum.photos/100/100?random=4', teamId: 'team-1' },
];

export const MOCK_GOALS: Goal[] = [
  // Alex's Goals
  { id: 'goal-1', title: 'Discovery Calls', target: 10, current: 7, repId: 'user-2', streak: 3 },
  { id: 'goal-2', title: 'Proposals Sent', target: 5, current: 5, repId: 'user-2', streak: 1 },
  { id: 'goal-3', title: 'Prospecting Emails', target: 50, current: 45, repId: 'user-2', streak: 0 },
  // Maria's Goals
  { id: 'goal-4', title: 'Discovery Calls', target: 10, current: 12, repId: 'user-3', streak: 5 },
  { id: 'goal-5', title: 'Proposals Sent', target: 5, current: 3, repId: 'user-3', streak: 4 },
  { id: 'goal-6', title: 'Follow-ups', target: 20, current: 20, repId: 'user-3', streak: 2 },
  // David's Goals
  { id: 'goal-7', title: 'Discovery Calls', target: 10, current: 5, repId: 'user-4', streak: 0 },
  { id: 'goal-8', title: 'Proposals Sent', target: 5, current: 1, repId: 'user-4', streak: 0 },
];

export const MOCK_PROJECTS: Project[] = [
  // Alex's Projects
  {
    id: 'proj-1',
    repId: 'user-2',
    name: 'Neptune WTP - Phase 2 Pumps',
    status: 'On Track',
    nextAction: 'Finalize pump specifications with vendor.',
    nudge: "Let's get those specs locked in to keep the momentum!",
  },
  {
    id: 'proj-2',
    repId: 'user-2',
    name: 'Springfield Water Main Upgrade',
    status: 'At Risk',
    nextAction: 'Confirm delivery date for custom fittings.',
    nudge: 'The timeline is tight on this. A quick call can prevent a delay.',
  },
  // Maria's Projects
  {
    id: 'proj-3',
    repId: 'user-3',
    name: 'Triton Industrial Valve Assembly Line',
    status: 'On Track',
    nextAction: 'Submit final drawings for client approval.',
    nudge: 'The client is waiting. Let\'s get these drawings over the line!',
  },
  // David's Projects
  {
    id: 'proj-4',
    repId: 'user-4',
    name: 'Aqua-Pure Filtration System Skid',
    status: 'Delayed',
    nextAction: 'Source alternative membrane supplier.',
    nudge: 'The current supplier is a roadblock. Time to pivot!',
  },
];


export const MOCK_BADGES: Badge[] = [
    { id: 'badge-1', name: 'Call Starter', description: 'Make your first 10 discovery calls', icon: Zap, threshold: 10, goalType: 'Discovery Calls' },
    { id: 'badge-2', name: 'Proposal Pro', description: 'Send 25 proposals', icon: Medal, threshold: 25, goalType: 'Proposals Sent' },
    { id: 'badge-3', name: 'Streak Champion', description: 'Maintain a 5-week streak on any goal', icon: Star, threshold: 5, goalType: 'streak' },
    { id: 'badge-4', name: 'Discovery Master', description: 'Complete 50 discovery calls', icon: Award, threshold: 50, goalType: 'Discovery Calls' },
    { id: 'badge-5', name: 'Closer\'s Club', description: 'Send 50 proposals', icon: Trophy, threshold: 50, goalType: 'Proposals Sent' },
];

export const MOCK_USER_BADGES: UserBadge[] = [
    { userId: 'user-2', badgeId: 'badge-1', earnedOn: new Date() },
    { userId: 'user-3', badgeId: 'badge-1', earnedOn: new Date() },
    { userId: 'user-3', badgeId: 'badge-3', earnedOn: new Date() },
    { userId: 'user-3', badgeId: 'badge-4', earnedOn: new Date() },
];

// Function to calculate points for leaderboard
export const calculatePoints = (repId: string) => {
    const goals = MOCK_GOALS.filter(g => g.repId === repId);
    let points = 0;
    goals.forEach(goal => {
        points += goal.current * 10; // 10 points per activity
        if (goal.current >= goal.target) {
            points += 100; // 100 bonus points for meeting target
        }
        points += goal.streak * 50; // 50 points per streak week
    });
    return points;
};
