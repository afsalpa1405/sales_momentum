import { GoalSetter } from "@/components/goals/goal-setter";

export default function GoalsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Goal Setting</h1>
                <p className="text-muted-foreground">
                    Create, edit, and assign weekly activity goals for your team.
                </p>
            </div>
            <GoalSetter />
        </div>
    )
}
