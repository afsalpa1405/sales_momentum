import { ProjectsList } from "@/components/projects/projects-list";

export default function ProjectsPage() {
    return (
        <div className="space-y-6">
             <div>
                <h1 className="text-3xl font-bold tracking-tight">Live Projects</h1>
                <p className="text-muted-foreground">
                    Track the status, next actions, and nudges for your active projects.
                </p>
            </div>
            <ProjectsList />
        </div>
    )
}
