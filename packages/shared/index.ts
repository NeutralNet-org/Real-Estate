import { z } from 'zod';

// ==========================================
// 1. Core Domain Enums
// ==========================================

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  AGENCY_ADMIN = 'AGENCY_ADMIN',
  AGENT = 'AGENT',
  CLIENT = 'CLIENT',
}

export enum ClientType {
  BUYER = 'BUYER',
  SELLER = 'SELLER',
  LANDLORD = 'LANDLORD',
  TENANT = 'TENANT',
  INVESTOR = 'INVESTOR',
}

export enum PropertyType {
  RESIDENTIAL = 'RESIDENTIAL',
  COMMERCIAL = 'COMMERCIAL',
  LAND = 'LAND',
  APARTMENT = 'APARTMENT',
  VILLA = 'VILLA',
  OFFICE = 'OFFICE',
  RETAIL = 'RETAIL',
  WAREHOUSE = 'WAREHOUSE',
  HOTEL = 'HOTEL',
  STUDENT_HOUSING = 'STUDENT_HOUSING',
  SHORT_STAY = 'SHORT_STAY',
}

export enum PropertyStatus {
  AVAILABLE = 'AVAILABLE',
  UNDER_OFFER = 'UNDER_OFFER',
  SOLD = 'SOLD',
  RENTED = 'RENTED',
  MAINTENANCE = 'MAINTENANCE',
}

export enum ListingStatus {
  DRAFT = 'DRAFT',
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export enum ViewingStatus {
  SCHEDULED = 'SCHEDULED',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum MaintenancePriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  EMERGENCY = 'EMERGENCY',
}

export enum MaintenanceStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum LeaseStatus {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  TERMINATED = 'TERMINATED',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
}

// ==========================================
// 2. Data Validation Schemas (Zod)
// ==========================================

// Auth & User Validation
export const RegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  role: z.nativeEnum(UserRole).default(UserRole.CLIENT),
  clientType: z.nativeEnum(ClientType).optional(),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;

export const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export type LoginInput = z.infer<typeof LoginSchema>;

// Property Validation
export const PropertyCreateSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  propertyType: z.nativeEnum(PropertyType),
  status: z.nativeEnum(PropertyStatus).default(PropertyStatus.AVAILABLE),
  price: z.number().positive(),
  bedrooms: z.number().int().nonnegative().optional(),
  bathrooms: z.number().nonnegative().optional(),
  sizeSqft: z.number().positive().optional(),
  address: z.string().min(5, 'Address is required'),
  branchId: z.string().uuid(),
  ownerId: z.string().uuid().optional(),
  assignedAgentId: z.string().uuid().optional(),
});

export type PropertyCreateInput = z.infer<typeof PropertyCreateSchema>;

// Listing Validation
export const ListingCreateSchema = z.object({
  propertyId: z.string().uuid(),
  listingType: z.enum(['Sale', 'Rent']),
  price: z.number().positive(),
  deposit: z.number().nonnegative().optional(),
  rentPeriod: z.enum(['Monthly', 'Weekly', 'Daily']).optional(),
  status: z.nativeEnum(ListingStatus).default(ListingStatus.DRAFT),
});

export type ListingCreateInput = z.infer<typeof ListingCreateSchema>;

// Viewing Booking Validation
export const ViewingCreateSchema = z.object({
  listingId: z.string().uuid(),
  viewingDate: z.string().datetime(),
  agentId: z.string().uuid(),
  clientId: z.string().uuid(),
});

export type ViewingCreateInput = z.infer<typeof ViewingCreateSchema>;

// Maintenance Request Validation
export const MaintenanceCreateSchema = z.object({
  propertyId: z.string().uuid(),
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be detailed'),
  priority: z.nativeEnum(MaintenancePriority).default(MaintenancePriority.MEDIUM),
});

export type MaintenanceCreateInput = z.infer<typeof MaintenanceCreateSchema>;
