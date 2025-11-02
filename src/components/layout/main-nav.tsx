'use client';

import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Route,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
import { AppLogo } from '@/components/icons';
import Link from 'next/link';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/roadmap', label: 'Roadmap', icon: Route },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/tools', label: 'AI Tools', icon: Sparkles },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-center p-4">
        <Link href="/" className="flex items-center gap-2 text-primary-foreground">
          <AppLogo className="size-8" />
          <span className="text-lg font-bold font-headline group-data-[collapsible=icon]:hidden">
            PlanItOut
          </span>
        </Link>
      </div>
      <SidebarMenu className="flex-1 p-2">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton
              asChild
              isActive={pathname === item.href}
              tooltip={{ children: item.label }}
            >
              <Link href={item.href}>
                <item.icon />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}
