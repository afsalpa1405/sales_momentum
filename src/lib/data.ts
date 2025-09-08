import type { User, Goal, Badge, UserBadge, Project } from '@/types';
import { Award, Medal, Star, Trophy, Zap, Handshake, Target, Clock, BrainCircuit, BookOpen, Mic } from 'lucide-react';

export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Sarah Chen', role: 'manager', avatarUrl: 'https://picsum.photos/100/100?random=1', teamId: 'team-1' },
  { id: 'user-2', name: 'Alex Reyes', role: 'rep', avatarUrl: 'https://picsum.photos/100/100?random=2', teamId: 'team-1' },
  { id: 'user-3', name: 'Maria Garcia', role: 'rep', avatarUrl: 'https://picsum.photos/100/100?random=3', teamId: 'team-1' },
  { id: 'user-4', name: 'David Lee', role: 'rep', avatarUrl: 'https://picsum.photos/100/100?random=4', teamId: 'team-1' },
];

export const MOCK_GOALS: Goal[] = [
  // Alex's Goals (Business Development)
  { id: 'goal-1', title: 'New Key Accounts Identified', target: 5, current: 4, repId: 'user-2', streak: 2 },
  { id: 'goal-2', title: 'Meaningful Engagements', target: 10, current: 8, repId: 'user-2', streak: 5 },
  { id: 'goal-3', title: 'New Project Opportunities', target: 2, current: 2, repId: 'user-2', streak: 4 },
  // Maria's Goals (Sales)
  { id: 'goal-4', title: 'Proposals Sent', target: 8, current: 6, repId: 'user-3', streak: 5 },
  { id: 'goal-5', title: 'Follow-ups', target: 25, current: 25, repId: 'user-3', streak: 4 },
  { id: 'goal-6', title: 'Deals Closed', target: 2, current: 1, repId: 'user-3', streak: 2 },
  // David's Goals (Sales Support)
  { id: 'goal-7', title: 'Quotations Prepared', target: 15, current: 12, repId: 'user-4', streak: 0 },
  { id: 'goal-8', title: 'Technical Specs Verified', target: 15, current: 10, repId: 'user-4', streak: 0 },
];

export const MOCK_PROJECTS: Project[] = [
  // Alex's Projects (Prospecting)
  {
    id: 'proj-1',
    repId: 'user-2',
    name: 'Jupiter Manufacturing Expansion',
    status: 'On Track',
    nextAction: 'Initial outreach to Plant Manager.',
    nudge: "They're expanding their production line. A perfect time to connect!",
  },
  {
    id: 'proj-2',
    repId: 'user-2',
    name: 'Crestwood City Waterworks RFP',
    status: 'On Track',
    nextAction: 'Research their current pump systems.',
    nudge: "Let's go into the discovery call armed with knowledge.",
  },
   {
    id: 'proj-7',
    repId: 'user-2',
    name: 'Titan Industrial Automation Upgrade',
    status: 'On Track',
    nextAction: 'Identify key decision-makers in the engineering department.',
    nudge: 'This is a major opportunity; early engagement is critical.',
  },
  // Maria's Projects (Closing)
  {
    id: 'proj-3',
    repId: 'user-3',
    name: 'Triton Industrial Valve Assembly Line',
    status: 'At Risk',
    nextAction: 'Follow up on proposal. Address pricing concerns.',
    nudge: 'They went quiet after the proposal. A quick call could re-engage them.',
  },
  {
    id: 'proj-4',
    repId: 'user-3',
    name: 'Neptune WTP - Phase 2 Pumps',
    status: 'On Track',
    nextAction: 'Negotiate final terms and delivery schedule.',
    nudge: "You're so close to the finish line on this one!",
  },
  // David's Projects (Support)
  {
    id: 'proj-5',
    repId: 'user-4',
    name: 'Aqua-Pure Filtration System Skid',
    status: 'On Track',
    nextAction: 'Finalize bill of materials for quotation.',
    nudge: 'Maria needs this quote by EOD to keep the deal moving.',
  },
  {
    id: 'proj-6',
    repId: 'user-4',
    name: 'Springfield Water Main Upgrade',
    status: 'Delayed',
    nextAction: 'Source alternative for custom fittings, supplier unresponsive.',
    nudge: 'The project is stalled. Finding a new supplier is top priority.',
  },
];


export const MOCK_BADGES: Badge[] = [
    // Core Performance
    { id: 'badge-1', name: 'Engagement Engine', description: 'Log 50 Meaningful Engagements', icon: Handshake, category: 'Core Performance', threshold: 50, goalType: 'Meaningful Engagements Logged' },
    { id: 'badge-2', name: 'Opportunity Spotter', description: 'Identify 10 New Opportunities', icon: Target, category: 'Core Performance', threshold: 10, goalType: 'New Project Opportunities Identified' },
    { id: 'badge-3', name: 'Spec-tacular', description: 'Achieve 10 "Get Specified" Wins', icon: Award, category: 'Core Performance', threshold: 10, goalType: '"Get Specified" Activities' },
    
    // Strategic Habits
    { id: 'badge-4', name: 'CRM Steward', description: 'Maintain a 7-day CRM update streak', icon: Clock, category: 'Strategic Habits', threshold: 7, goalType: 'streak' },
    { id: 'badge-5', name: 'Market Maven', description: 'Log 10 Competitor Intel Reports', icon: BrainCircuit, category: 'Strategic Habits', threshold: 10, goalType: 'Competitor Intel Reports Logged' },
    { id: 'badge-6', name: 'Perfect Week', description: 'Hit 100% of all KPIs in 1 week', icon: Star, category: 'Strategic Habits', threshold: 1, goalType: 'perfect_week' },
    
    // Professional Development
    { id: 'badge-7', name: 'Product Pro', description: 'Complete 1 L&D module on a product', icon: BookOpen, category: 'Professional Development', threshold: 1, goalType: 'ld_module' },
    { id: 'badge-8', name: 'Industry Expert', description: 'Attend an industry webinar/seminar', icon: Mic, category: 'Professional Development', threshold: 1, goalType: 'event' },
    { id: 'badge-9', name: 'Proposal Pro', description: 'Send 25 proposals', icon: Medal, category: 'Core Performance', threshold: 25, goalType: 'Proposals Sent' },
    { id: 'badge-10', name: 'Closer\'s Club', description: 'Send 50 proposals', icon: Trophy, category: 'Core Performance', threshold: 50, goalType: 'Proposals Sent' },
];

export const MOCK_USER_BADGES: UserBadge[] = [
    { userId: 'user-2', badgeId: 'badge-1', earnedOn: new Date() },
    { userId: 'user-2', badgeId: 'badge-4', earnedOn: new Date() },
    { userId: 'user-3', badgeId: 'badge-9', earnedOn: new Date() },
    { userId: 'user-3', badgeId: 'badge-4', earnedOn: new Date() },
    { userId: 'user-3', badgeId: 'badge-6', earnedOn: new Date() },
    { userId: 'user-4', badgeId: 'badge-7', earnedOn: new Date() },
];

// Function to calculate points for leaderboard
export const calculatePoints = (repId: string) => {
    // This is a simplified version of the Momentum Score.
    // A real implementation would use weighted KPIs.
    const goals = MOCK_GOALS.filter(g => g.repId === repId);
    let points = 0;
    goals.forEach(goal => {
        points += goal.current * 10; // 10 points per activity
        if (goal.current >= goal.target) {
            points += 100; // 100 bonus points for meeting target
        }
        points += goal.streak * 50; // 50 points per streak week
    });

    // Add points for BD KPIs for Alex
    if(repId === 'user-2') {
        // Since bd-kpis are not in MOCK_GOALS, we add them separately
        // This is a mock calculation
        points += 850; 
    }
    
    // Add points for earned badges
    const earnedBadges = MOCK_USER_BADGES.filter(ub => ub.userId === repId);
    points += earnedBadges.length * 250; // 250 bonus points per badge

    return points;
};
