import { GoalSetter } from "@/components/goals/goal-setter";
import { LiveProjectsTable } from "@/components/goals/live-projects-table";

export default function GoalsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Team Goals & Projects</h1>
                <p className="text-muted-foreground">
                    Create, edit, and track team goals and live project statuses.
                </p>
            </div>
            <GoalSetter />
            <LiveProjectsTable />
        </div>
    )
}