
import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { MOCK_USERS, MOCK_BADGES, MOCK_USER_BADGES, calculatePoints } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser } from "@/hooks/use-user";
import { cookies } from "next/headers";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const badgeCategories = {
    'Core Performance': MOCK_BADGES.filter(b => b.category === 'Core Performance'),
    'Strategic Habits': MOCK_BADGES.filter(b => b.category === 'Strategic Habits'),
    'Professional Development': MOCK_BADGES.filter(b => b.category === 'Professional Development'),
}

function getUserId() {
    const cookieStore = cookies();
    return cookieStore.get('userId')?.value || 'user-3'; // Default to Sales Ninja
}


export default function LeaderboardPage() {
    const userId = getUserId();
    const repData = MOCK_USERS.filter(u => u.role === 'rep').map(rep => ({
        ...rep,
        points: calculatePoints(rep.id),
    })).sort((a,b) => b.points - a.points);
    
    const userBadgeIds = MOCK_USER_BADGES
        .filter(ub => ub.userId === userId)
        .map(ub => ub.badgeId);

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
                            <h3 className="text-lg font-semibold mb-3">{category}</h3>
                            <div className="flex flex-wrap gap-4">
                            {badges.map(badge => {
                                const isEarned = userBadgeIds.includes(badge.id);
                                return (
                                    <TooltipProvider key={badge.id}>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <div className={cn("flex flex-col items-center gap-2 w-28 text-center", !isEarned && "opacity-40")}>
                                                <div className={cn(
                                                    "flex h-20 w-20 items-center justify-center rounded-full border-4",
                                                    isEarned ? "bg-accent/20 border-accent text-accent" : "bg-muted border-muted-foreground/20 text-muted-foreground"
                                                )}>
                                                    <badge.icon className="h-10 w-10" />
                                                </div>
                                                <p className="text-sm font-medium leading-tight">{badge.name}</p>
                                            </div>
                                        </TooltipTrigger>
                                        <TooltipContent className="max-w-xs">
                                        <p className="font-bold">{badge.name}</p>
                                        <p className="text-sm text-muted-foreground">{badge.description}</p>
                                        {!isEarned && <p className="text-xs text-muted-foreground italic mt-1">(Not earned yet)</p>}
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
