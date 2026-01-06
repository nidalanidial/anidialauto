

import { z } from 'zod';

export type Vehicle = {
  id: string;
  make: string;
  model: string;
  year: number;
  vin: string;
  licensePlate: string;
  status: 'available' | 'reserved' | 'rented' | 'maintenance' | 'out_of_service';
  imageUrl: string;
  imageHint: string;
  mileage: number;
  companyId: string;
  branchId: string;
  vehicleTypeId?: string;
  createdAt?: string; // ISO String
};

export type Reservation = {
  id: string;
  customerId: string;
  customerName?: string; // Optional: denormalized for display
  vehicleId: string;
  vehicle?: string; // Optional: denormalized for display
  startDate: string; // ISO String
  endDate: string; // ISO String
  status: 'Confirmed' | 'Active' | 'Completed' | 'Cancelled';
  companyId: string;
  branchId: string;
  rentalAgreementId?: string;
};

export type Customer = {
  id: string;
  companyId: string;
  fullname: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  idType: string;
  idNumber: string;
  driverLicenseNumber: string;
  driverLicenseExpiry: string; // Stored as ISO string
  driverLicenseIssueDate: string; // Stored as ISO string
  blacklistStatus: 'none' | 'blocked';
  blacklistReason: string;
  rating: number;
  notes: string;
};


export type DashboardCard = {
  title: string;
  value: string;
  change: string;
  icon: React.ElementType;
};

export type Rental = {
  name: string;
  month: string;
  value: number;
};

export type RentalAgreement = {
  id: string;
  companyId: string;
  branchId: string;
  customerId: string;
  vehicleId: string;
  startDate: string;
  endDate: string;
  agreementDate: string;
  termsAndConditions: string;
  totalAmount: number;
  discountAmount?: number;
  taxAmount?: number;
  checkoutAt?: string;
  checkoutOdometerKm: number;
  checkoutFuelLevel: number;
  checkinActualAt?: string;
  checkinOdometerKm?: number;
  checkinFuelLevel?: number;
};

export type AgreementPricing = {
  id: string;
  rentalAgreementId: string;
  rateName: string;
  rateAmount: number;
  quantity: number;
  totalAmount: number;
  dailyRate?: number;
  extraKmRate?: number;
  includedKmPerDay?: number;
  depositAmount?: number;
  insuranceAmount?: number;
};

export type Invoice = {
  id: string;
  companyId: string;
  branchId: string;
  customerId: string;
  invoiceDate: string; // ISO String
  dueDate: string; // ISO String
  totalAmount: number;
  status: 'Draft' | 'Sent' | 'Paid' | 'Overdue' | 'Void';
  rentalAgreementId: string;
  customerName?: string; // Denormalized
  customerEmail?: string; // Denormalized
};

export type InvoiceItem = {
  id: string;
  invoiceId: string;
  description: string;
  amount: number;
  quantity: number;
  total: number;
};

export type Payment = {
  id: string;
  invoiceId: string;
  customerId: string;
  paymentDate: string; // ISO String
  paymentMethod: 'Credit Card' | 'Bank Transfer' | 'Cash' | 'Other';
  amount: number;
  reference?: string;
};

export type MaintenancePlan = {
    id: string;
    name: string;
    description: string;
    vehicleTypeId: string;
};

export type MaintenanceTask = {
    id: string;
    maintenancePlanId: string;
    name: string;
    description: string;
    intervalKm?: number;
    intervalDays?: number;
};

export type ServiceReminder = {
    id: string;
    vehicleId: string;
    maintenanceTaskId: string;
    dueDate?: string; // ISO Date
    dueKm?: number;
    status: 'pending' | 'completed' | 'overdue';
};

export type WorkOrder = {
    id: string;
    vehicleId: string;
    branchId: string;
    vendorId?: string;
    status: 'open' | 'in_progress' | 'completed' | 'cancelled';
    issueDate: string; // ISO Date
    completionDate?: string; // ISO Date
    totalCost: number;
};

export type WorkOrderItem = {
    id: string;
    workOrderId: string;
    maintenanceTaskId?: string;
    partId?: string;
    description: string;
    quantity: number;
    unitCost: number;
    totalCost: number;
};

export type PartInventory = {
    id: string;
    branchId: string;
    partNumber: string;
    name: string;
    description: string;
    quantity: number;
    unitCost: number;
    vendorId?: string;
};

export type Vendor = {
    id: string;
    companyId: string;
    name: string;
    contactPerson?: string;
    phone?: string;
    email?: string;
    address?: string;
    serviceType: string;
};

export type AuditLog = {
    id: string;
    companyId: string;
    userId: string;
    userDisplayName: string;
    action: string;
    entity: string;
    entityId: string;
    timestamp: string; // ISO String
    details?: Record<string, any>;
};

export type Notification = {
    id: string;
    companyId: string;
    userId?: string; // Can be for a specific user or company-wide
    title: string;
    message: string;
    type: 'reminder' | 'alert' | 'info';
    entity?: string;
    entityId?: string;
    isRead: boolean;
    createdAt: string; // ISO String
};

export const VehicleSchema = z.object({
  make: z.string().min(2, { message: 'Make must be at least 2 characters.' }),
  model: z.string().min(1, { message: 'Model is required.' }),
  year: z.coerce.number().min(1900, 'Invalid year.').max(new Date().getFullYear() + 1, 'Invalid year.'),
  vin: z.string().length(17, { message: 'VIN must be 17 characters.' }),
  licensePlate: z.string().min(1, { message: 'License plate is required.' }),
  status: z.enum(['available', 'reserved', 'rented', 'maintenance', 'out_of_service']),
  mileage: z.coerce.number().min(0, 'Mileage must be a positive number.'),
  vehicleTypeId: z.string().optional(),
});

export type VehicleFormState = {
  errors?: {
    make?: string[];
    model?: string[];
    year?: string[];
    vin?: string[];
    licensePlate?: string[];
    status?: string[];
    mileage?: string[];
    _form?: string[];
  };
  message?: string;
};
    
