import Image from 'next/image';
import { MoreHorizontal } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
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

export default function VehiclesPage() {
  return (
    <div>
      <PageHeader
        title="Vehicles"
        description="Manage your fleet of vehicles."
      >
        <Button>Add Vehicle</Button>
      </PageHeader>
      <Card>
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
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={`${vehicle.make} ${vehicle.model}`}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={vehicle.imageUrl}
                      width="64"
                      data-ai-hint={vehicle.imageHint}
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    <div className="font-medium">{`${vehicle.make} ${vehicle.model}`}</div>
                    <div className="text-sm text-muted-foreground md:hidden">{vehicle.licensePlate}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      vehicle.status === 'Available' ? 'secondary' :
                      vehicle.status === 'Rented' ? 'outline' : 'default'
                    }
                    className={
                        vehicle.status === 'Available' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                        vehicle.status === 'Rented' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/50 dark:text-orange-300' :
                        'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
                    }
                    >{vehicle.status}</Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{vehicle.licensePlate}</TableCell>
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
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
