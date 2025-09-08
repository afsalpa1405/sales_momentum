
'use client';
import type { Goal, User } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';
import { PlusCircle, Flame, FileQuestion } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

interface PreSalesDashboardProps {
    user: User;
    goals: Goal[];
}

export function PreSalesDashboard({ user, goals }: PreSalesDashboardProps) {
    
    return (
        <div className="space-y-8">
            {/* User Persona Section */}
            <Card className="overflow-hidden">
                 <div className="grid md:grid-cols-12 gap-0">
                    <div className="md:col-span-4 lg:col-span-3 bg-yellow-50 flex flex-col items-center justify-center p-6 space-y-4 border-b md:border-b-0 md:border-r">
                        <Image src={user.avatarUrl} alt={user.name} width={150} height={150} className="rounded-full border-4 border-white shadow-lg" data-ai-hint="person" />
                        <div className='text-center'>
                            <h2 className="text-2xl font-bold">{user.name}</h2>
                            <p className="text-muted-foreground">Pre-Sales ProMax</p>
                            <p className="text-sm text-muted-foreground">Technical Quotation Team</p>
                        </div>
                    </div>
                    <div className="md:col-span-8 lg:col-span-9 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">About</h3>
                            <p className="text-sm text-muted-foreground">
                                The technical backbone of the sales process. Responsible for creating accurate, competitive, and timely quotations and resolving technical queries.
                            </p>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Goals & Needs</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Clear and complete information from the sales team.</li>
                                <li>Quick access to technical specifications and pricing data.</li>
                                <li>A streamlined process for handling revisions and queries.</li>
                                <li>Visibility into how their work impacts deal success.</li>
                            </ul>
                        </div>
                         <div>
                            <h3 className="font-semibold text-lg mb-2">Frustrations</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Incomplete or inaccurate information slowing down quotes.</li>
                                <li>Constant revisions due to changing customer requirements.</li>
                                <li>Being seen as a bottleneck in the sales process.</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Motivations</h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                <li>Providing the perfect technical solution for the customer.</li>
                                <li>Helping the sales team win deals with quality proposals.</li>
                                <li>Being recognized for their technical expertise and efficiency.</li>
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
                        <CardDescription>Your progress on key support activities.</CardDescription>
                    </div>
                    <Button><PlusCircle className="mr-2"/>Log Activity</Button>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {goals.map(goal => (
                        <div key={goal.id} className="space-y-2">
                             <div className="flex justify-between items-center">
                                <p className="font-medium">{goal.title}</p>
                                <div className="flex items-center gap-2">
                                    {goal.streak > 0 && (
                                        <div className="flex items-center gap-1 text-amber-500">
                                            <Flame className="h-4 w-4" />
                                            <span className="font-semibold text-sm">{goal.streak}w</span>
                                        </div>
                                    )}
                                    <Badge variant="secondary">{goal.current}/{goal.target}</Badge>
                                </div>
                             </div>
                             <Progress value={(goal.current/goal.target)*100} />
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Query Closure View */}
             <Card>
                <CardHeader>
                    <CardTitle>Quotation & Query Lifecycle</CardTitle>
                    <CardDescription>Visual map of the pre-sales process.</CardDescription>
                </CardHeader>
                 <CardContent className="relative flex justify-between items-center text-center text-sm font-medium text-muted-foreground p-10 overflow-x-auto">
                   <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -z-10"></div>
                   <div className="absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-primary -z-10"></div>
                   {['Quote Submission', 'Tech Review', 'Commercial Review', 'Queries Resolved', 'Final Proposal'].map((stage, i) => (
                       <div key={stage} className="flex flex-col items-center gap-2 relative bg-background px-2">
                           <div className={`w-6 h-6 rounded-full flex items-center justify-center ${i < 4 ? 'bg-primary border-2 border-primary-foreground' : 'bg-border'}`}>
                                {i < 4 && <div className="w-3 h-3 rounded-full bg-primary-foreground"></div>}
                           </div>
                           <p className={`${i < 4 ? 'text-primary font-semibold' : ''}`}>{stage}</p>
                       </div>
                   ))}
                </CardContent>
            </Card>

             {/* Active Queries Card */}
            <Card>
                <CardHeader>
                    <CardTitle>Active Technical & Commercial Queries</CardTitle>
                    <CardDescription>Queries requiring your attention to move deals forward.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-start p-4 rounded-lg border bg-muted/50">
                        <FileQuestion className="h-6 w-6 mr-4 text-accent" />
                        <div className="flex-grow">
                            <p className="font-semibold">Triton Valves - Material Compatibility</p>
                            <p className="text-sm text-muted-foreground">Maria is waiting for confirmation on using SS316 for the valve bodies with the specified fluid.</p>
                        </div>
                        <Badge variant="destructive">High Priority</Badge>
                    </div>
                     <div className="flex items-start p-4 rounded-lg border bg-muted/50">
                        <FileQuestion className="h-6 w-6 mr-4 text-muted-foreground" />
                        <div className="flex-grow">
                            <p className="font-semibold">Neptune Pumps - Alternative Motor</p>
                            <p className="text-sm text-muted-foreground">Customer is asking for a lower-cost motor option. Need to verify performance specs.</p>
                        </div>
                         <Badge variant="outline">Medium Priority</Badge>
                    </div>
                </CardContent>
            </Card>

        </div>
    );
}
