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
import { Crown, Star } from "lucide-react";

interface RepData extends User {
    points: number;
}

interface LeaderboardTableProps {
    repData: RepData[];
    limit?: number;
}

const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('');
};

const RankIcon = ({ rank }: { rank: number }) => {
    if (rank === 1) return <Crown className="h-5 w-5 text-amber-400 fill-amber-400" />;
    if (rank === 2) return <Star className="h-5 w-5 text-slate-400 fill-slate-400" />;
    if (rank === 3) return <Star className="h-5 w-5 text-orange-400 fill-orange-400" />;
    return <span className="font-bold">{rank}</span>;
}

export function LeaderboardTable({ repData, limit }: LeaderboardTableProps) {
    const dataToShow = limit ? repData.slice(0, limit) : repData;
    
    return (
        <Table>
            <TableHeader>
                <TableRow>
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>Sales Rep</TableHead>
                <TableHead className="text-right">Points</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {dataToShow.map((rep, index) => (
                    <TableRow key={rep.id}>
                        <TableCell className="font-medium">
                            <div className="flex items-center justify-center h-8 w-8">
                                <RankIcon rank={index + 1} />
                            </div>
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={rep.avatarUrl} alt={rep.name} data-ai-hint="person" />
                                    <AvatarFallback>{getInitials(rep.name)}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium">{rep.name}</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-right">
                           <Badge variant="secondary" className="text-lg">{rep.points.toLocaleString()}</Badge>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
