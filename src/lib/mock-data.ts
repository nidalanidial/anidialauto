import type { Vehicle, Reservation, DashboardCard, Rental } from './types';
import { PlaceHolderImages } from './placeholder-images';
import { Car, CalendarDays, Wrench, Users } from 'lucide-react';

export const vehicles: Vehicle[] = [
  {
    id: 'V-001',
    make: 'Toyota',
    model: 'Camry',
    year: 2023,
    vin: '1ABCDE2FGHIJ3KLMN',
    licensePlate: 'ABC-123',
    status: 'Available',
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
  },
  {
    id: 'V-002',
    make: 'Honda',
    model: 'CR-V',
    year: 2022,
    vin: '2BCDE3FGHIJ4KLMNO',
    licensePlate: 'XYZ-789',
    status: 'Rented',
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
  },
  {
    id: 'V-003',
    make: 'Ford',
    model: 'Mustang',
    year: 2023,
    vin: '3CDEF4GHIJ5KLMNOP',
    licensePlate: 'FMC-555',
    status: 'In Maintenance',
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
  },
  {
    id: 'V-004',
    make: 'Chrysler',
    model: 'Pacifica',
    year: 2021,
    vin: '4DEFG5HIJ6KLMNOPQ',
    licensePlate: 'VAN-4LIFE',
    status: 'Available',
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
  },
  {
    id: 'V-005',
    make: 'Ford',
    model: 'F-150',
    year: 2024,
    vin: '5EFGH6IJK7LMNOPQR',
    licensePlate: 'TRK-001',
    status: 'Available',
    imageUrl: PlaceHolderImages[4].imageUrl,
    imageHint: PlaceHolderImages[4].imageHint,
  },
  {
    id: 'V-006',
    make: 'BMW',
    model: '4 Series',
    year: 2023,
    vin: '6FGHI7JKL8MNOPQRS',
    licensePlate: 'SPEED-DEMON',
    status: 'Rented',
    imageUrl: PlaceHolderImages[5].imageUrl,
    imageHint: PlaceHolderImages[5].imageHint,
  },
];

export const reservations: Reservation[] = [
  {
    id: 'R-001',
    customerName: 'John Doe',
    vehicle: 'Honda CR-V (XYZ-789)',
    startDate: new Date('2024-07-20'),
    endDate: new Date('2024-07-25'),
    status: 'Active',
  },
  {
    id: 'R-002',
    customerName: 'Jane Smith',
    vehicle: 'BMW 4 Series (SPEED-DEMON)',
    startDate: new Date('2024-07-22'),
    endDate: new Date('2024-07-28'),
    status: 'Active',
  },
  {
    id: 'R-003',
    customerName: 'Alice Johnson',
    vehicle: 'Toyota Camry (ABC-123)',
    startDate: new Date('2024-08-01'),
    endDate: new Date('2024-08-05'),
    status: 'Confirmed',
  },
  {
    id: 'R-004',
    customerName: 'Robert Brown',
    vehicle: 'Ford F-150 (TRK-001)',
    startDate: new Date('2024-08-10'),
    endDate: new Date('2024-08-15'),
    status: 'Confirmed',
  },
    {
    id: 'R-005',
    customerName: 'Emily Davis',
    vehicle: 'Chrysler Pacifica (VAN-4LIFE)',
    startDate: new Date('2024-06-15'),
    endDate: new Date('2024-06-20'),
    status: 'Completed',
  },
];

export const dashboardCards: DashboardCard[] = [
  {
    title: 'Total Vehicles',
    value: '150',
    change: '+2 from last month',
    icon: Car,
  },
  {
    title: 'Active Rentals',
    value: '42',
    change: '-5 from last month',
    icon: CalendarDays,
  },
  {
    title: 'Maintenance Due',
    value: '8',
    change: '+3 from yesterday',
    icon: Wrench,
  },
  {
    title: 'New Customers',
    value: '12',
    change: '+15% this month',
    icon: Users,
  },
];


export const monthlyRentals: Rental[] = [
  { name: 'Jan', month: 'January', value: 186 },
  { name: 'Feb', month: 'February', value: 305 },
  { name: 'Mar', month: 'March', value: 237 },
  { name: 'Apr', month: 'April', value: 273 },
  { name: 'May', month: 'May', value: 209 },
  { name: 'Jun', month: 'June', value: 214 },
];
