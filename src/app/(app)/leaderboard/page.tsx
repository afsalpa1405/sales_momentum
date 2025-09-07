import { LeaderboardTable } from "@/components/leaderboard/leaderboard-table";
import { MOCK_USERS, calculatePoints } from "@/lib/data";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LeaderboardPage() {
    const repData = MOCK_USERS.filter(u => u.role === 'rep').map(rep => ({
        ...rep,
        points: calculatePoints(rep.id),
    })).sort((a,b) => b.points - a.points);

    return (
        <div className="space-y-6">
             <div>
                <h1 className="text-3xl font-bold tracking-tight">Rankings & Recognition</h1>
                <p className="text-muted-foreground">See who's leading the pack and earning achievements.</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Weekly Rankings</CardTitle>
                    <CardDescription>Rankings are based on activities, goals met, and streaks.</CardDescription>
                </CardHeader>
                <CardContent>
                    <LeaderboardTable repData={repData} />
                </CardContent>
            </Card>
        </div>
    )
}
