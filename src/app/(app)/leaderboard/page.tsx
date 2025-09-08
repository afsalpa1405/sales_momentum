

import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { MOCK_USERS, MOCK_BADGES, MOCK_USER_BADGES, calculatePoints } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cookies } from "next/headers";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const badgeCategories = {
    'Core Performance': MOCK_BADGES.filter(b => b.category === 'Core Performance'),
    'Strategic Habits': MOCK_BADGES.filter(b => b.category === 'Strategic Habits'),
    'Professional Development': MOCK_BADGES.filter(b => b.category === 'Professional Development'),
}

function getUserRole() {
    const cookieStore = cookies();
    return cookieStore.get('userRole')?.value || 'rep';
}

function getUserId() {
    const cookieStore = cookies();
    return cookieStore.get('userId')?.value || 'user-3'; // Default to Sales Ninja
}


export default function LeaderboardPage() {
    const userId = getUserId();
    const role = getUserRole();

    const repData = MOCK_USERS.filter(u => u.role === 'rep').map(rep => ({
        ...rep,
        points: calculatePoints(rep.id),
    })).sort((a,b) => b.points - a.points);
    
    const reps = MOCK_USERS.filter(u => u.role === 'rep');
    const userBadgeIds = MOCK_USER_BADGES
        .filter(ub => ub.userId === userId)
        .map(ub => ub.badgeId);

    const getBadgeEarners = (badgeId: string) => {
        return MOCK_USER_BADGES
            .filter(ub => ub.badgeId === badgeId)
            .map(ub => reps.find(rep => rep.id === ub.userId))
            .filter((u): u is NonNullable<typeof u> => u !== undefined);
    };

    const getInitials = (name: string) => {
        return name
        .split(' ')
        .map(n => n[0])
        .join('');
    };

    return (
        <div className="space-y-8">
             <div>
                <h1 className="text-3xl font-bold tracking-tight">Rankings & Recognition</h1>
                <p className="text-muted-foreground">See who's leading the pack, celebrate achievements, and track your progression.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Weekly Momentum Leaderboard</CardTitle>
                    <CardDescription>Based on the weighted completion of weekly KPIs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <LeaderboardTable repData={repData} currentUserId={userId} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Achievement Badges</CardTitle>
                    <CardDescription>Milestones and rewards for your consistent high-value activities.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {Object.entries(badgeCategories).map(([category, badges]) => (
                        <div key={category}>
                            <h3 className="text-lg font-semibold mb-4">{category}</h3>
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-8">
                            {badges.map(badge => {
                                const earners = getBadgeEarners(badge.id);
                                const isEarnedByCurrentUser = userBadgeIds.includes(badge.id);
                                const isManagerView = role === 'manager';

                                return (
                                    <TooltipProvider key={badge.id}>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <div className="flex flex-col items-center gap-3 text-center">
                                                <div className={cn(
                                                    "relative flex h-24 w-24 items-center justify-center rounded-full border-4",
                                                    (isManagerView && earners.length > 0) || (!isManagerView && isEarnedByCurrentUser)
                                                        ? "bg-accent/20 border-accent text-accent" 
                                                        : "bg-muted border-muted-foreground/20 text-muted-foreground opacity-50"
                                                )}>
                                                    <badge.icon className="h-12 w-12" />

                                                    {isManagerView && earners.length > 0 && (
                                                        <div className="absolute -bottom-3 flex -space-x-2">
                                                            {earners.map(earner => (
                                                                <Avatar key={earner.id} className="h-8 w-8 border-2 border-background">
                                                                    <AvatarImage src={earner.avatarUrl} alt={earner.name} data-ai-hint="person" />
                                                                    <AvatarFallback>{getInitials(earner.name)}</AvatarFallback>
                                                                </Avatar>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                                <p className="text-sm font-medium leading-tight mt-1">{badge.name}</p>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent className="max-w-xs">
                                            <p className="font-bold">{badge.name}</p>
                                            <p className="text-sm text-muted-foreground">{badge.description}</p>
                                            {isManagerView && (
                                                <div className="mt-2">
                                                    {earners.length > 0 ? (
                                                        <>
                                                          <p className="text-xs font-semibold">Earned by:</p>
                                                          <ul className="list-disc list-inside text-xs text-muted-foreground">
                                                            {earners.map(e => <li key={e.id}>{e.name}</li>)}
                                                          </ul>
                                                        </>
                                                    ) : (
                                                        <p className="text-xs text-muted-foreground italic mt-1">(Not earned by anyone yet)</p>
                                                    )}
                                                </div>
                                            )}
                                            {!isManagerView && !isEarnedByCurrentUser && <p className="text-xs text-muted-foreground italic mt-1">(Not earned yet)</p>}
                                        </TooltipContent>
                                    </Tooltip>
                                    </TooltipProvider>
                                );
                            })}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    )
}
