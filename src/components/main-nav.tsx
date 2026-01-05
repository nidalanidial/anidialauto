'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Car,
  CalendarDays,
  LayoutDashboard,
  Sparkles,
  User,
  Users,
  FileText,
  Wrench,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';

const navItems = [
  {
    href: '/dashboard',
    icon: LayoutDashboard,
    label: 'Dashboard',
    tooltip: 'Dashboard',
  },
  {
    href: '/dashboard/vehicles',
    icon: Car,
    label: 'Vehicles',
    tooltip: 'Vehicles',
  },
  {
    href: '/dashboard/reservations',
    icon: CalendarDays,
    label: 'Reservations',
    tooltip: 'Reservations',
  },
  {
    href: '/dashboard/customers',
    icon: Users,
    label: 'Customers',
    tooltip: 'Customers',
  },
  {
    href: '/dashboard/invoices',
    icon: FileText,
    label: 'Invoices',
    tooltip: 'Invoices',
  },
  {
    href: '/dashboard/maintenance',
    icon: Wrench,
    label: 'Maintenance',
    tooltip: 'Maintenance',
  },
  {
    href: '/dashboard/ai-inspections',
    icon: Sparkles,
    label: 'AI Inspections',
    tooltip: 'AI Inspections',
  },
  {
    href: '/dashboard/profile',
    icon: User,
    label: 'Profile',
    tooltip: 'Profile',
  },
];

export function MainNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn('flex flex-col', className)}>
      <SidebarMenu>
        {navItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} passHref legacyBehavior>
              <SidebarMenuButton
                isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                tooltip={item.tooltip}
              >
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </nav>
  );
}
