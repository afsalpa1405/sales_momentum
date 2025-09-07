'use client';
import type { BD_KPI, BD_Project, BD_Stakeholder, User } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { Award, Briefcase, FilePlus, Flame, PlusCircle, UserPlus, Upload } from 'lucide-react';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';

interface BusinessDevelopmentDashboardProps {
    user: User;
    kpis: BD_KPI[];
    projects: BD_Project[];
    stakeholders: BD_Stakeholder[];
}

const HEATMAP_COLORS = {
    LevelOfSupport: {
        Advocate: 'bg-green-500 text-white',
        Supporter: 'bg-green-300 text-green-900',
        Neutral: 'bg-gray-300 text-gray-800',
        Detractor: 'bg-red-400 text-white',
    },
    StrategicImportance: {
        Critical: 'bg-red-500 text-white',
        Important: 'bg-yellow-400 text-yellow-900',
        'Not Critical': 'bg-gray-300 text-gray-800',
    },
    RiskLevel: {
        High: 'bg-red-500 text-white',
        Moderate: 'bg-orange-400 text-orange-900',
        Low: 'bg-green-300 text-green-900',
    },
    EngagementPriority: {
        Focused: 'bg-purple-500 text-white',
        Regular: 'bg-blue-300 text-blue-900',
        Low: 'bg-gray-300 text-gray-800',
    },
    ProjectImpact: {
        Substantial: 'bg-teal-500 text-white',
        Significant: 'bg-teal-300 text-teal-900',
        Low: 'bg-gray-300 text-gray-800',
    },
};


export function BusinessDevelopmentDashboard({ user, kpis, projects: initialProjects, stakeholders: initialStakeholders }: BusinessDevelopmentDashboardProps) {
    const [projects, setProjects] = useState(initialProjects);
    const [stakeholders, setStakeholders] = useState(initialStakeholders);

    const [selectedProject, setSelectedProject] = useState(projects[0].id);

    const momentumScore = useMemo(() => {
        const totalProgress = kpis.reduce((acc, kpi) => {
            const progress = Math.min((kpi.current / kpi.target) * 100, 100);
            return acc + progress;
        }, 0);
        return Math.round(totalProgress / kpis.length);
    }, [kpis]);

    const projectStakeholders = useMemo(() => {
        return stakeholders.filter(s => s.projectId === selectedProject);
    }, [selectedProject, stakeholders]);
    
    return (
        <div className="space-y-8">
            {/* User Persona Section */}
            <Card className="overflow-hidden">
                <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-4 lg:col-span-3 bg-teal-50 flex flex-col items-center justify-center p-6 space-y-4 border-b md:border-b-0 md:border-r">
                        <Image src={user.avatarUrl} alt={user.name} width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person" />
                        <div className='text-center'>
                            <h2 className="text-2xl font-bold">{user.name}</h2>
                            <p className="text-muted-foreground">Business Development Executive</p>
                            <p className="text-sm text-muted-foreground">Utilities & Water Sector</p>
                        </div>
                    </div>
                    <div className="md:col-span-8 lg:col-span-9 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">About</h3>
                            <p className="text-sm text-muted-foreground">
                                Strategic thinker responsible for identifying and nurturing long-term project opportunities. Creates the pipeline that the Sales team will eventually close.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Goals & Needs</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Stay organized and track dozens of long-lead-time opportunities.</li>
                                <li>Ensure our company is specified in early project design stages.</li>
                                <li>Build strong relationships with key stakeholders.</li>
                                <li>See if daily/weekly activities contribute to long-term growth.</li>
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-lg mb-2">Frustrations</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Standard CRMs are clunky and geared towards transactional sales.</li>
                                <li>Hard to demonstrate value through lagging indicators like revenue.</li>
                                <li>Losing track of follow-ups with key influencers.</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text_lg mb-2">Motivations</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Being seen as a strategic expert in his field.</li>
                                <li>Uncovering a major new project before the competition.</li>
                                <li>Seeing early-stage efforts translate into major wins.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </Card>

            {/* KPI Dashboard */}
            <Card>
                <CardHeader className="flex flex-row items-start justify-between">
                    <div>
                        <CardTitle>Weekly KPI Dashboard</CardTitle>
                        <CardDescription>Your progress on key leading indicators.</CardDescription>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="text-right">
                           <p className="text-sm font-medium text-muted-foreground">Momentum Score</p>
                           <p className="text-3xl font-bold text-primary">{momentumScore}</p>
                        </div>
                        <Button><PlusCircle className="mr-2"/>Log Activity</Button>
                    </div>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {kpis.map(kpi => (
                        <div key={kpi.id} className="space-y-2">
                             <div className="flex justify-between items-center">
                                <p className="font-medium">{kpi.title}</p>
                                <div className="flex items-center gap-2">
                                    {kpi.streak > 0 && (
                                        <div className="flex items-center gap-1 text-amber-500">
                                            <Flame className="h-4 w-4" />
                                            <span className="font-semibold text-sm">{kpi.streak}w</span>
                                        </div>
                                    )}
                                    <Badge variant="secondary">{kpi.current}/{kpi.target}</Badge>
                                </div>
                             </div>
                             <Progress value={(kpi.current/kpi.target)*100} />
                        </div>
                    ))}
                </CardContent>
            </Card>

             {/* Customer Journey View */}
             <Card>
                <CardHeader>
                    <CardTitle>Customer Journey View</CardTitle>
                    <CardDescription>Visual map of the BD journey for a key account.</CardDescription>
                </CardHeader>
                <CardContent className="relative flex justify-between items-center text-center text-sm font-medium text-muted-foreground p-10 overflow-x-auto">
                   <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -z-10"></div>
                   <div className="absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-primary -z-10"></div>
                   {['Prospecting', 'Initial Contact', 'Needs Analysis', 'Specification', 'Handoff'].map((stage, i) => (
                       <div key={stage} className="flex flex-col items-center gap-2 relative bg-background px-2">
                           <div className={`w-6 h-6 rounded-full flex items-center justify-center ${i < 4 ? 'bg-primary border-2 border-primary-foreground' : 'bg-border'}`}>
                                {i < 4 && <div className="w-3 h-3 rounded-full bg-primary-foreground"></div>}
                           </div>
                           <p className={`${i < 4 ? 'text-primary font-semibold' : ''}`}>{stage}</p>
                       </div>
                   ))}
                </CardContent>
            </Card>

            {/* Stakeholder Heat Map */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                         <div>
                            <CardTitle>Stakeholder Assessment Heat Map</CardTitle>
                            <CardDescription>Visual analysis of key stakeholders for a selected project.</CardDescription>
                        </div>
                         <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline"><UserPlus className="mr-2" />Add Stakeholder</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Add New Stakeholder</DialogTitle>
                                    <DialogDescription>Manually add a new stakeholder for the selected project.</DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="stakeholder-name" className="text-right">Name</Label>
                                        <Input id="stakeholder-name" className="col-span-3" />
                                    </div>
                                    <div className="grid grid-cols-4 items-center gap-4">
                                        <Label htmlFor="stakeholder-role" className="text-right">Role</Label>
                                        <Input id="stakeholder-role" className="col-span-3" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button type="submit">Save Stakeholder</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                     <div className="flex items-center gap-2 mt-4">
                        <Select value={selectedProject} onValueChange={setSelectedProject}>
                            <SelectTrigger className="w-[300px]">
                                <SelectValue placeholder="Select a project" />
                            </SelectTrigger>
                            <SelectContent>
                                {projects.map(p => (
                                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Button variant="outline" size="icon"><Upload className="h-4 w-4" /></Button>
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="outline" size="icon"><FilePlus className="h-4 w-4" /></Button>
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
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Stakeholder</TableHead>
                                <TableHead className="text-center">Support</TableHead>
                                <TableHead className="text-center">Importance</TableHead>
                                <TableHead className="text-center">Risk Level</TableHead>
                                <TableHead className="text-center">Engagement Priority</TableHead>
                                <TableHead className="text-center">Project Impact</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {projectStakeholders.map(stakeholder => (
                                <TableRow key={stakeholder.id}>
                                    <TableCell className="font-medium">
                                        <div className='flex items-center gap-2'>
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={stakeholder.avatarUrl} alt={stakeholder.name} data-ai-hint="person" />
                                                <AvatarFallback>{stakeholder.name.split(' ').map(n=>n[0]).join('')}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p>{stakeholder.name}</p>
                                                <p className="text-xs text-muted-foreground">{stakeholder.role}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="outline" className={cn("font-semibold", HEATMAP_COLORS.LevelOfSupport[stakeholder.ratings.LevelOfSupport])}>{stakeholder.ratings.LevelOfSupport}</Badge>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="outline" className={cn("font-semibold", HEATMAP_COLORS.StrategicImportance[stakeholder.ratings.StrategicImportance])}>{stakeholder.ratings.StrategicImportance}</Badge>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="outline" className={cn("font-semibold", HEATMAP_COLORS.RiskLevel[stakeholder.ratings.RiskLevel])}>{stakeholder.ratings.RiskLevel}</Badge>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="outline" className={cn("font-semibold", HEATMAP_COLORS.EngagementPriority[stakeholder.ratings.EngagementPriority])}>{stakeholder.ratings.EngagementPriority}</Badge>
                                    </TableCell>
                                    <TableCell className="text-center">
                                        <Badge variant="outline" className={cn("font-semibold", HEATMAP_COLORS.ProjectImpact[stakeholder.ratings.ProjectImpact])}>{stakeholder.ratings.ProjectImpact}</Badge>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

        </div>
    );
}
