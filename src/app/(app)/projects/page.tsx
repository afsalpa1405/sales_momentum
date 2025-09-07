
'use client';

import { ProjectsPanel } from "@/components/projects/projects-panel";
import { MOCK_PROJECTS } from '@/lib/data';
import { useUser } from '@/hooks/use-user';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { FilePlus, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function ProjectsPage() {
    const { user } = useUser();
    const initialProjects = user ? MOCK_PROJECTS.filter(p => p.repId === user.id) : [];
    const [projects, setProjects] = useState(initialProjects);

    return (
        <div className="space-y-6">
             <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Live Projects</h1>
                    <p className="text-muted-foreground">
                        Track the status, next actions, and nudges for your active projects.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline"><Upload className="mr-2" />Import from CRM</Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button><FilePlus className="mr-2" />Add Project</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Add New Project</DialogTitle>
                                <DialogDescription>Manually add a new project to track.</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="project-name" className="text-right">Project Name</Label>
                                    <Input id="project-name" className="col-span-3" />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Save Project</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
            <ProjectsPanel projects={projects} />
        </div>
    )
}
