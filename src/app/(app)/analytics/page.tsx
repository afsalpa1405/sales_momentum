
import { FunnelChart } from "@/components/analytics/funnel-chart";
import { TeamPerformanceTabs } from "@/components/analytics/team-performance-tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MOCK_USERS, MOCK_GOALS, calculatePoints } from "@/lib/data";
import { Activity, Award, BarChart4, ChevronDown, Flame } from "lucide-react";

const repData = MOCK_USERS.filter(u => u.role === 'rep').map(rep => ({
    ...rep,
    points: calculatePoints(rep.id),
})).sort((a, b) => b.points - a.points);


export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
             <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
                    <p className="text-muted-foreground">
                        Your command center for sales lifecycle insights.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                This Quarter <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>This Week</DropdownMenuItem>
                            <DropdownMenuItem>Last Week</DropdownMenuItem>
                            <DropdownMenuItem>This Month</DropdownMenuItem>
                            <DropdownMenuItem>Last Month</DropdownMenuItem>
                            <DropdownMenuItem>This Quarter</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Full Funnel Velocity</CardTitle>
                    <CardDescription>High-level view of the entire sales pipeline to identify bottlenecks.</CardDescription>
                </CardHeader>
                <CardContent className="pt-4">
                   <FunnelChart />
                </CardContent>
            </Card>

            <TeamPerformanceTabs />

            <Card>
                <CardHeader>
                    <CardTitle>Activity-to-Outcome Correlation</CardTitle>
                    <CardDescription>Connecting the dots between team activities and business results.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="p-6 bg-muted rounded-lg text-center">
                         <BarChart4 className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                        <h3 className="font-semibold">Correlation Analytics</h3>
                        <p className="text-sm text-muted-foreground">This widget will show relationships between actions and outcomes. (e.g., Engagements vs. Win Rate).</p>
                    </div>
                </CardContent>
            </Card>


            <Card>
                <CardHeader>
                    <CardTitle>Gamification & Engagement Overview</CardTitle>
                    <CardDescription>A pulse on team morale, engagement, and adoption of Momentum.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold mb-2">Team Leaderboard</h3>
                         <ul className="space-y-2">
                           {repData.slice(0,3).map(rep => (
                             <li key={rep.id} className="flex items-center justify-between p-2 rounded-md bg-muted/50">
                               <div className="flex items-center gap-3">
                                 <span className="font-bold text-lg w-6 text-center">{repData.indexOf(rep)+1}</span>
                                 <p>{rep.name}</p>
                               </div>
                               <p className="font-bold text-primary">{rep.points.toLocaleString()} pts</p>
                             </li>
                           ))}
                         </ul>
                    </div>
                     <div>
                        <h3 className="font-semibold mb-2">Streak Health</h3>
                         <div className="grid grid-cols-2 gap-4">
                            {MOCK_USERS.filter(u => u.role === 'rep').map(rep => {
                                const goals = MOCK_GOALS.filter(g => g.repId === rep.id);
                                const totalStreak = goals.reduce((sum, g) => sum + g.streak, 0);
                                return (
                                    <div key={rep.id} className="flex items-center gap-2 p-2 rounded-md bg-muted/50">
                                        <Flame className={`h-5 w-5 ${totalStreak > 0 ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'}`} />
                                        <p className="text-sm">{rep.name.split(' ')[0]}</p>
                                    </div>
                                )
                            })}
                         </div>
                    </div>
                     <div className="md:col-span-2">
                        <h3 className="font-semibold mb-2">Achievement Feed</h3>
                        <div className="space-y-2 text-sm p-3 border rounded-lg h-32 overflow-y-auto">
                            <p className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> Maria Garcia just earned the 'Proposal Pro' badge!</p>
                            <p className="flex items-center gap-2"><Activity className="h-4 w-4 text-muted-foreground" /> Alex Reyes logged a Meaningful Engagement.</p>
                            <p className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> David Lee just earned the 'Product Pro' badge!</p>
                             <p className="flex items-center gap-2"><Activity className="h-4 w-4 text-muted-foreground" /> Maria Garcia closed a deal.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
