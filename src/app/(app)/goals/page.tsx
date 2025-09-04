import { GoalSetter } from "@/components/goals/goal-setter";

export default function GoalsPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Team Goals</h1>
                <p className="text-muted-foreground">
                    Create, edit, and track team goals.
                </p>
            </div>
            <GoalSetter />
        </div>
    )
}
