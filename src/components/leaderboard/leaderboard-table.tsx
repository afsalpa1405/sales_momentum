import type { User } from "@/types";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Crown, Star, Medal } from "lucide-react";
import { cn } from "@/lib/utils";
import { MOCK_BADGES, MOCK_USER_BADGES } from "@/lib/data";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';


interface RepData extends User {
    points: number;
}

interface LeaderboardTableProps {
    repData: RepData[];
    limit?: number;
    currentUserId?: string;
}

const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('');
};

const REP_TITLES: { [key: string]: string } = {
    'user-2': 'Level 2: BD Professional',
    'user-3': 'Level 2: Sales Ninja',
    'user-4': 'Level 2: Pre-Sales ProMax',
};


const RankIcon = ({ rank }: { rank: number }) => {
    if (rank === 1) return <Crown className="h-6 w-6 text-amber-400 fill-amber-400" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-slate-400 fill-slate-400" />;
    if (rank === 3) return <Star className="h-6 w-6 text-orange-400 fill-orange-400" />;
    return <span className="font-bold text-lg text-muted-foreground">{rank}</span>;
}

export function LeaderboardTable({ repData, limit, currentUserId }: LeaderboardTableProps) {
    const dataToShow = limit ? repData.slice(0, limit) : repData;
    
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[80px] text-center">Rank</TableHead>
                    <TableHead>Team Member</TableHead>
                    <TableHead>Badges Earned</TableHead>
                    <TableHead className="text-right">Momentum Score</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {dataToShow.map((rep, index) => {
                    const earnedBadgeIds = MOCK_USER_BADGES
                        .filter(ub => ub.userId === rep.id)
                        .map(ub => ub.badgeId);
                    const earnedBadges = MOCK_BADGES.filter(b => earnedBadgeIds.includes(b.id));

                    return (
                        <TableRow key={rep.id} className={cn(rep.id === currentUserId && "bg-accent/50")}>
                            <TableCell className="font-medium">
                                <div className="flex items-center justify-center h-10 w-10">
                                    <RankIcon rank={index + 1} />
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <Avatar className="h-12 w-12">
                                        <AvatarImage src={rep.avatarUrl} alt={rep.name} data-ai-hint="person" />
                                        <AvatarFallback>{getInitials(rep.name)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <span className="font-medium text-base">{rep.name}</span>
                                        <p className="text-sm text-muted-foreground">{REP_TITLES[rep.id] || 'Level 2'}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex gap-2">
                                    {earnedBadges.map(badge => (
                                        <TooltipProvider key={badge.id}>
                                            <Tooltip>
                                                <TooltipTrigger>
                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted border text-accent">
                                                        <badge.icon className="h-5 w-5" />
                                                    </div>
                                                </TooltipTrigger>
                                                <TooltipContent>
                                                    <p className="font-bold">{badge.name}</p>
                                                </TooltipContent>
                                            </Tooltip>
                                        </TooltipProvider>
                                    ))}
                                </div>
                            </TableCell>
                            <TableCell className="text-right">
                            <Badge variant="secondary" className="text-lg font-bold">{rep.points.toLocaleString()}</Badge>
                            </TableCell>
                        </TableRow>
                    );
                })}
            </TableBody>
        </Table>
    );
}
