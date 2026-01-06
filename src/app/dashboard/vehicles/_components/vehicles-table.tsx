
'use client';

import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Vehicle } from '@/lib/types';
import { useEffect, useState } from 'react';
import { listVehicles } from '@/firebase/vehicles';
import { DocumentSnapshot } from 'firebase/firestore/lite';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { VehicleActions } from './vehicle-actions';
import { PlusCircle } from 'lucide-react';

export function VehiclesTable({
  companyId,
  branchId,
  q,
  status,
  page,
}: {
  companyId: string;
  branchId: string;
  q?: string;
  status?: string;
  page?: number;
}) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastVisible, setLastVisible] = useState<DocumentSnapshot | null>(null);
  const [firstVisible, setFirstVisible] = useState<DocumentSnapshot | null>(null);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const fetchVehicles = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const { vehicles, lastVisible: newLastVisible } = await listVehicles({
          companyId,
          branchId,
          q,
          status,
          page,
          // We don't pass lastVisible for page 1
          lastVisible: page && page > 1 ? lastVisible! : undefined,
        });
        setVehicles(vehicles);
        if (newLastVisible) {
          setLastVisible(newLastVisible);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicles();
  }, [companyId, branchId, q, status, page]);

  const handleNextPage = () => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String((page || 1) + 1));
    router.push(`${pathname}?${params.toString()}`);
  };

  const handlePrevPage = () => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String((page || 2) - 1));
    router.push(`${pathname}?${params.toString()}`);
  };
  
  const getStatusBadgeVariant = (status: Vehicle['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'rented':
      case 'reserved':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'maintenance':
      case 'out_of_service':
        return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
    }
  };


  if (isLoading) {
    return (
      <div className="border rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
              <TableHead>Make & Model</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>License Plate</TableHead>
              <TableHead className="hidden md:table-cell">Year</TableHead>
              <TableHead className="hidden md:table-cell">Mileage</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {Array.from({ length: 5 }).map((_, i) => (
              <TableRow key={i}>
                <TableCell className="hidden sm:table-cell"><Skeleton className="h-16 w-16 rounded-md" /></TableCell>
                <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-16" /></TableCell>
                <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-20" /></TableCell>
                <TableCell><Skeleton className="h-8 w-8" /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-10 text-red-500">Error: {error}</div>;
  }
  
  if (vehicles.length === 0) {
    return (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-xl font-semibold tracking-tight">No vehicles found</h3>
            <p className="text-muted-foreground mt-2">
                Get started by adding your first vehicle to the fleet.
            </p>
            <Button className="mt-4" onClick={() => router.push('?showDialog=true')}>
                <PlusCircle className="mr-2"/>
                Add your first vehicle
            </Button>
        </div>
    )
  }


  return (
    <div>
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">Image</TableHead>
                <TableHead>Make & Model</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>License Plate</TableHead>
                <TableHead className="hidden md:table-cell">Year</TableHead>
                <TableHead className="hidden md:table-cell">Mileage</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicles.map((vehicle) => (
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
                  <TableCell>
                    <div className="font-medium">{`${vehicle.make} ${vehicle.model}`}</div>
                    <div className="text-sm text-muted-foreground md:hidden">{vehicle.licensePlate}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusBadgeVariant(vehicle.status)}>
                      {vehicle.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{vehicle.licensePlate}</TableCell>
                  <TableCell className="hidden md:table-cell">{vehicle.year}</TableCell>
                   <TableCell className="hidden md:table-cell">{vehicle.mileage.toLocaleString()} km</TableCell>
                  <TableCell>
                    <VehicleActions vehicle={vehicle} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="flex items-center justify-end space-x-2 py-4">
            <Button
                variant="outline"
                size="sm"
                onClick={handlePrevPage}
                disabled={page === 1}
            >
                Previous
            </Button>
            <Button
                variant="outline"
                size="sm"
                onClick={handleNextPage}
                disabled={vehicles.length < 10} // Simple check if there's a next page
            >
                Next
            </Button>
        </div>
    </div>
  );
}
