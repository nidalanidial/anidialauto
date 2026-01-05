'use client';

import Image from 'next/image';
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
import { vehicles } from '@/lib/mock-data';
import Link from 'next/link';
import {
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import { collection } from 'firebase/firestore';
import type { Vehicle } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function VehiclesPage() {
  const firestore = useFirestore();

  // IMPORTANT: MOCK DATA - Replace with actual companyId and branchId
  const companyId = 'acme-company-123';
  const branchId = 'main-branch-456';

  const vehiclesRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(
      firestore,
      `companies/${companyId}/branches/${branchId}/vehicles`
    );
  }, [firestore, companyId, branchId]);

  const { data: vehiclesData, isLoading } = useCollection<Vehicle>(vehiclesRef);

  return (
    <div>
      <PageHeader
        title="Vehicles"
        description="Manage your fleet of vehicles."
      >
        <Button asChild>
          <Link href="/dashboard/vehicles/new">
            <PlusCircle className="mr-2" />
            Add Vehicle
          </Link>
        </Button>
      </PageHeader>
      <Card>
        <CardHeader>
          <CardTitle>Vehicle List</CardTitle>
          <CardDescription>A list of all vehicles in your branch.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">Image</span>
                </TableHead>
                <TableHead>Make & Model</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>License Plate</TableHead>
                <TableHead className="hidden md:table-cell">VIN</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading &&
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell className="hidden sm:table-cell">
                      <Skeleton className="h-16 w-16 rounded-md" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-5 w-24" />
                      <Skeleton className="mt-1 h-4 w-16 md:hidden" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Skeleton className="h-5 w-20" />
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Skeleton className="h-5 w-32" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-8 w-8" />
                    </TableCell>
                  </TableRow>
                ))}
              {!isLoading && vehiclesData?.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={vehicle.imageUrl || 'https://placehold.co/64x64'}
                      width="64"
                      data-ai-hint={vehicle.imageHint}
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    <div className="font-medium">{`${vehicle.make} ${vehicle.model}`}</div>
                    <div className="text-sm text-muted-foreground md:hidden">
                      {vehicle.licensePlate}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        vehicle.status === 'available'
                          ? 'secondary'
                          : vehicle.status === 'rented' || vehicle.status === 'reserved'
                          ? 'outline'
                          : 'default'
                      }
                      className={
                        vehicle.status === 'available'
                          ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300'
                          : vehicle.status === 'rented' || vehicle.status === 'reserved'
                          ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300'
                          : 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                      }
                    >
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {vehicle.licensePlate}
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {vehicle.vin}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                           <Link href={`/dashboard/vehicles/${vehicle.id}/edit`}>Edit</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
           {!isLoading && !vehiclesData?.length && (
            <div className="text-center p-8 text-muted-foreground">
              No vehicles found.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
