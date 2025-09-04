import type { Goal } from '@/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Progress } from '../ui/progress';
import { Flame } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

interface GoalProgressCardProps {
  goal: Goal;
}

export function GoalProgressCard({ goal }: GoalProgressCardProps) {
  const progressPercentage = Math.min((goal.current / goal.target) * 100, 100);
  const isComplete = goal.current >= goal.target;

  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-4">
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>{goal.title}</CardTitle>
                <CardDescription>Weekly Target: {goal.target}</CardDescription>
            </div>
            {goal.streak > 0 && (
                 <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            <div className="flex items-center gap-1 text-amber-500">
                                <Flame className="h-5 w-5" />
                                <span className="font-bold text-lg">{goal.streak}</span>
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{goal.streak}-week streak!</p>
                        </TooltipContent>
                    </Tooltip>
                 </TooltipProvider>
            )}
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-end">
        <div className="text-center mb-2">
            <span className="text-4xl font-bold">{goal.current}</span>
            <span className="text-xl text-muted-foreground">/{goal.target}</span>
        </div>
        <Progress value={progressPercentage} className={isComplete ? 'bg-primary' : ''} />
      </CardContent>
    </Card>
  );
}
