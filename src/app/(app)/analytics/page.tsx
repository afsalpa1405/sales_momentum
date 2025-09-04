import { ActivityChart } from "@/components/analytics/activity-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Lightbulb } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
             <div>
                <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
                <p className="text-muted-foreground">
                    Discover insights by analyzing team activity and outcomes.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Activity vs. Outcomes</CardTitle>
                    <CardDescription>Correlation between proposals sent and deals closed (simulated data).</CardDescription>
                </CardHeader>
                <CardContent>
                    <ActivityChart />
                </CardContent>
            </Card>
            <Alert>
                <Lightbulb className="h-4 w-4" />
                <AlertTitle>Key Insight</AlertTitle>
                <AlertDescription>
                    Reps who complete 10+ proposals a week have a 25% higher close rate on average.
                </AlertDescription>
            </Alert>
        </div>
    )
}
