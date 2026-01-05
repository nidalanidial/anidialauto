
'use client';

import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { PageHeader } from '@/components/page-header';
import Link from 'next/link';
import { useFirebase, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import type { Reservation } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
import { useMemo } from 'react';

export default function ReservationsPage() {
  const { firestore } = useFirebase();

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId from session
  const companyId = 'demo-company';
  const branchId = 'demo-branch';

  const reservationsRef = useMemo(() => {
    if (!firestore) return null;
    return query(
      collection(firestore, `companies/${companyId}/branches/${branchId}/reservations`),
      orderBy('startDate', 'desc')
    );
  }, [firestore, companyId, branchId]);

  const { data: reservationsData, isLoading } = useCollection<Reservation>(reservationsRef);

  const getStatusBadge = (status: Reservation['status']) => {
    switch (status) {
      case 'Active':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 hover:bg-blue-100/80';
      case 'Confirmed':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300 hover:bg-yellow-100/80';
      case 'Completed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-100/80';
      case 'Cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300 hover:bg-red-100/80';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <div>
      <PageHeader
        title="Reservations"
        description="Manage all vehicle reservations."
      >
        {/* This link will be implemented in a future step */}
        <Button disabled>Create Reservation</Button>
      </PageHeader>
      <Card>
         <CardHeader>
          <CardTitle>Upcoming & Recent Reservations</CardTitle>
          <CardDescription>A list of all reservations for your branch.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Start Date</TableHead>
                <TableHead className="hidden md:table-cell">End Date</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading && Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))}
              {!isLoading && reservationsData?.map((reservation) => (
                <TableRow key={reservation.id}>
                  <TableCell className="font-medium">
                    {reservation.customerName || 'N/A'}
                  </TableCell>
                  <TableCell>{reservation.vehicle || 'N/A'}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusBadge(reservation.status)}>
                      {reservation.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(new Date(reservation.startDate), 'PPP')}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {format(new Date(reservation.endDate), 'PPP')}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        {reservation.status === 'Confirmed' && (
                          <DropdownMenuItem asChild>
                             <Link href={`/dashboard/reservations/${reservation.id}/checkout`}>Hand-off</Link>
                          </DropdownMenuItem>
                        )}
                        {reservation.status === 'Active' && (
                           <DropdownMenuItem disabled>Check-in</DropdownMenuItem>
                        )}
                        <DropdownMenuItem disabled>Edit</DropdownMenuItem>
                        <DropdownMenuItem disabled>View Details</DropdownMenuItem>
                        <DropdownMenuItem disabled>Cancel</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {!isLoading && !reservationsData?.length && (
            <div className="text-center p-8 text-muted-foreground">
              No reservations found.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

    
