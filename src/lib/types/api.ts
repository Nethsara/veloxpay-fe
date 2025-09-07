// API Types for VeloxPay
// Generated from OpenAPI specification

// ===== AUTH TYPES =====
export interface RegisterDto {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  status: "ACTIVE" | "SUSPENDED";
  kycStatus: "PENDING" | "APPROVED" | "REJECTED" | "NOT_STARTED";
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// ===== USER TYPES =====
export interface UpdateUserDto {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
}

export interface AdminUpdateUserDto {
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;
  status?: "ACTIVE" | "SUSPENDED";
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ===== KYC TYPES =====
export interface SubmitKycDto {
  firstName: string;
  lastName: string;
  dateOfBirth: string; // ISO date string
  nationality: string;
  documentType: "PASSPORT" | "DRIVERS_LICENSE" | "NATIONAL_ID";
  documentNumber: string;
  documentUrls?: {
    front?: string;
    back?: string;
    selfie?: string;
  };
}

export interface ReviewKycDto {
  status: "PENDING" | "APPROVED" | "REJECTED";
  notes?: string;
}

export interface KycProfile {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  nationality: string;
  documentType: string;
  documentNumber: string;
  documentUrls: {
    front?: string;
    back?: string;
    selfie?: string;
  };
  status: "PENDING" | "APPROVED" | "REJECTED";
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  reviewNotes?: string;
}

// ===== WALLET TYPES =====
export interface CreateWalletDto {
  publicKey: string;
  label?: string;
}

export interface Wallet {
  id: string;
  userId: string;
  publicKey: string;
  label?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WalletBalance {
  walletId: string;
  sol: number;
  usdc: number;
  lastUpdated: string;
}

// ===== TRANSFER TYPES =====
export interface CreateTransferDto {
  recipientAddress: string;
  amount: number;
  reference?: string;
  memo?: string;
}

export interface Transfer {
  id: string;
  senderUserId: string;
  recipientAddress: string;
  amount: number;
  reference?: string;
  memo?: string;
  status: "PENDING" | "SUBMITTED" | "CONFIRMED" | "FAILED" | "CANCELLED";
  transactionHash?: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface TransferFilters {
  page?: number;
  limit?: number;
  status?: "PENDING" | "SUBMITTED" | "CONFIRMED" | "FAILED" | "CANCELLED";
  senderUserId?: string;
  recipientUserId?: string;
  from?: string; // ISO date string
  to?: string; // ISO date string
}

// ===== ADMIN TYPES =====
export interface AdminStatsDto {
  totalUsers: number;
  activeUsers: number;
  totalTransfers: number;
  totalVolume: number;
  totalFees: number;
  pendingKyc: number;
  failedTransfers: number;
  dailyVolume: number;
  dailyTransfers: number;
}

export interface DailyStats {
  date: string;
  volume: number;
  transfers: number;
  users: number;
}

export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  resource: string;
  resourceId?: string;
  details: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  createdAt: string;
}

// ===== WEBHOOK TYPES =====
export interface TransferUpdateWebhook {
  transferId: string;
  status: "PENDING" | "SUBMITTED" | "CONFIRMED" | "FAILED" | "CANCELLED";
  transactionHash?: string;
  timestamp: string;
}

// ===== API RESPONSE TYPES =====
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ApiError {
  message: string;
  status: number;
  code?: string;
  details?: Record<string, any>;
}

// ===== COMMON TYPES =====
export type TransferStatus =
  | "PENDING"
  | "SUBMITTED"
  | "CONFIRMED"
  | "FAILED"
  | "CANCELLED";
export type KycStatus = "PENDING" | "APPROVED" | "REJECTED" | "NOT_STARTED";
export type UserStatus = "ACTIVE" | "SUSPENDED";
export type DocumentType = "PASSPORT" | "DRIVERS_LICENSE" | "NATIONAL_ID";
