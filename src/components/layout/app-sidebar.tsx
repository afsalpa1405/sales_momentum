'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUser } from '@/hooks/use-user';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import {
    LayoutDashboard, Users, Trophy, BarChart4, Settings, Rocket, Briefcase
} from 'lucide-react';
import { Button } from '../ui/button';

const managerNav = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Goals', href: '/goals', icon: Trophy },
  { name: 'Rankings & Recognition', href: '/leaderboard', icon: Trophy },
  { name: 'Analytics', href: '/analytics', icon: BarChart4 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const repNav = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Projects', href: '/projects', icon: Briefcase },
  { name: 'Rankings & Recognition', href: '/leaderboard', icon: Trophy },
];

export function AppSidebar() {
    const { user } = useUser();
    const pathname = usePathname();
    const navItems = user?.role === 'manager' ? managerNav : repNav;

    return (
        <Sidebar collapsible="icon" variant="sidebar" className="border-r bg-card text-card-foreground">
            <SidebarHeader className="border-b">
                <Button variant="ghost" className="h-10 w-full justify-start gap-2 px-2" asChild>
                    <Link href="/dashboard">
                        <Rocket className="h-6 w-6 text-primary" />
                        <span className="text-lg font-semibold">Momentum</span>
                    </Link>
                </Button>
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {navItems.map((item) => (
                        <SidebarMenuItem key={item.name}>
                            <SidebarMenuButton
                                asChild
                                isActive={pathname === item.href}
                                tooltip={item.name}
                            >
                                <Link href={item.href}>
                                    <item.icon />
                                    <span>{item.name}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="mt-auto border-t p-2">
                 {/* Can add elements to footer here */}
            </SidebarFooter>
        </Sidebar>
    );
}
