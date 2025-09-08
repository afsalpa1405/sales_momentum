'use client';
import { useState } from 'react';
import { MOCK_GOALS, MOCK_USERS } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { PlusCircle, Edit } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import type { Goal } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Progress } from '../ui/progress';

const reps = MOCK_USERS.filter(u => u.role === 'rep');

const GoalForm = ({ goal, onSave, closeDialog }: { goal?: Goal, onSave: (goal: Goal) => void; closeDialog: () => void }) => {
    const [title, setTitle] = useState(goal?.title || '');
    const [target, setTarget] = useState(goal?.target || 0);
    const [repId, setRepId] = useState(goal?.repId || '');
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!title || target <= 0 || !repId) {
            toast({
                title: 'Error',
                description: 'Please fill out all fields.',
                variant: 'destructive',
            });
            return;
        }

        const newGoal: Goal = {
            id: goal?.id || `goal-${Date.now()}`,
            title,
            target,
            repId,
            current: goal?.current || 0,
            streak: goal?.streak || 0,
        };

        onSave(newGoal);
        toast({
            title: 'Goal Saved!',
            description: `The goal "${title}" has been saved successfully.`
        });
        closeDialog();
    };

    return (
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">Goal Title</Label>
                <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" placeholder="e.g., Discovery Calls" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="target" className="text-right">Weekly Target</Label>
                <Input id="target" type="number" value={target} onChange={(e) => setTarget(parseInt(e.target.value))} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="rep" className="text-right">Assign To</Label>
                <Select value={repId} onValueChange={setRepId}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a Sales Rep" />
                    </SelectTrigger>
                    <SelectContent>
                        {reps.map(rep => (
                            <SelectItem key={rep.id} value={rep.id}>{rep.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary">Cancel</Button>
                </DialogClose>
                <Button type="submit">Save Goal</Button>
            </DialogFooter>
        </form>
    );
};

export function GoalSetter() {
    const [goals, setGoals] = useState(MOCK_GOALS);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingGoal, setEditingGoal] = useState<Goal | undefined>(undefined);

    const handleSave = (goal: Goal) => {
        const index = goals.findIndex(g => g.id === goal.id);
        if (index > -1) {
            const newGoals = [...goals];
            newGoals[index] = goal;
            setGoals(newGoals);
        } else {
            setGoals([...goals, goal]);
        }
    };

    const openEditDialog = (goal: Goal) => {
      setEditingGoal(goal);
      setIsDialogOpen(true);
    }

    const openNewDialog = () => {
      setEditingGoal(undefined);
      setIsDialogOpen(true);
    }
    
    return (
        <>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Team Activity Goals</CardTitle>
                        <CardDescription>All active weekly goals for the sales team.</CardDescription>
                    </div>
                    <Button onClick={openNewDialog}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Goal
                    </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                    {reps.map(rep => (
                        <div key={rep.id}>
                            <h3 className="text-lg font-semibold mb-2">{rep.name}</h3>
                            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {goals.filter(g => g.repId === rep.id).map(goal => (
                                <div key={goal.id} className="p-4 border rounded-lg flex flex-col gap-2 bg-muted/50">
                                    <div className="flex justify-between items-start">
                                        <p className="font-medium pr-2">{goal.title}</p>
                                        <Button variant="ghost" size="icon" className="h-7 w-7 flex-shrink-0" onClick={() => openEditDialog(goal)}>
                                            <Edit className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <div>
                                        <div className="flex justify-between items-baseline">
                                            <p className="text-sm text-muted-foreground">Progress</p>
                                            <p className="text-sm font-semibold">{goal.current} <span className="text-muted-foreground">/ {goal.target}</span></p>
                                        </div>
                                        <Progress value={(goal.current / goal.target) * 100} className="h-2 mt-1" />
                                    </div>
                                </div>
                            ))}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{editingGoal ? 'Edit Goal' : 'Create New Goal'}</DialogTitle>
                        <DialogDescription>
                            {editingGoal ? 'Update the details for this weekly activity goal.' : 'Set a new weekly activity goal for a team member.'}
                        </DialogDescription>
                    </DialogHeader>
                    <GoalForm goal={editingGoal} onSave={handleSave} closeDialog={() => setIsDialogOpen(false)} />
                </DialogContent>
            </Dialog>
        </>
    );
}
