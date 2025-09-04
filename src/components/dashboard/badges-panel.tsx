import { MOCK_BADGES, MOCK_USER_BADGES } from '@/lib/data';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Card, CardContent } from '../ui/card';
import { cn } from '@/lib/utils';

interface BadgesPanelProps {
  userId: string;
}

export function BadgesPanel({ userId }: BadgesPanelProps) {
  const userBadgeIds = MOCK_USER_BADGES
    .filter(ub => ub.userId === userId)
    .map(ub => ub.badgeId);
  
  const earnedBadges = MOCK_BADGES.filter(b => userBadgeIds.includes(b.id));
  const unearnedBadges = MOCK_BADGES.filter(b => !userBadgeIds.includes(b.id));

  return (
    <Card>
        <CardContent className="p-6">
            <div className="flex flex-wrap gap-4">
            {earnedBadges.map(badge => (
                <TooltipProvider key={badge.id}>
                <Tooltip>
                    <TooltipTrigger>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 border-2 border-accent text-accent">
                        <badge.icon className="h-8 w-8" />
                    </div>
                    </TooltipTrigger>
                    <TooltipContent>
                    <p className="font-bold">{badge.name}</p>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </TooltipContent>
                </Tooltip>
                </TooltipProvider>
            ))}
            {unearnedBadges.map(badge => (
                <TooltipProvider key={badge.id}>
                <Tooltip>
                    <TooltipTrigger>
                    <div className={cn("flex h-16 w-16 items-center justify-center rounded-full bg-muted text-muted-foreground", "opacity-50")}>
                        <badge.icon className="h-8 w-8" />
                    </div>
                    </TooltipTrigger>
                    <TooltipContent>
                    <p className="font-bold">{badge.name}</p>
                    <p className="text-sm text-muted-foreground">{badge.description}</p>
                    <p className="text-xs text-muted-foreground italic">(Not earned yet)</p>
                    </TooltipContent>
                </Tooltip>
                </TooltipProvider>
            ))}
            </div>
        </CardContent>
    </Card>
  );
}
