import { z } from "zod";
import { DocumentType } from "./types/api";

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one lowercase letter, one uppercase letter, and one number"
    ),
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .optional(),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .optional(),
  phoneNumber: z.string().optional(),
});

// KYC schema
export const kycSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  nationality: z.string().min(2, "Nationality is required"),
  documentType: z.enum(["PASSPORT", "DRIVERS_LICENSE", "NATIONAL_ID"], {
    required_error: "Document type is required",
  }),
  documentNumber: z.string().min(5, "Document number is required"),
  documentUrls: z
    .object({
      front: z.string().url().optional(),
      back: z.string().url().optional(),
      selfie: z.string().url().optional(),
    })
    .optional(),
});

// Transfer schema
export const transferSchema = z.object({
  recipientAddress: z
    .string()
    .min(32, "Invalid Solana address")
    .max(44, "Invalid Solana address")
    .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Invalid Solana address format"),
  amount: z
    .number()
    .positive("Amount must be greater than 0")
    .max(1000000, "Amount too large"),
  reference: z.string().optional(),
  memo: z.string().optional(),
});

// Wallet schema
export const walletSchema = z.object({
  publicKey: z
    .string()
    .min(32, "Invalid wallet address")
    .max(44, "Invalid wallet address")
    .regex(/^[1-9A-HJ-NP-Za-km-z]{32,44}$/, "Invalid wallet address format"),
  label: z.string().max(50, "Label too long").optional(),
});

// Profile schema
export const profileSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .optional(),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .optional(),
  phoneNumber: z.string().optional(),
});

// Admin schemas
export const adminUpdateUserSchema = z.object({
  firstName: z
    .string()
    .min(2, "First name must be at least 2 characters")
    .optional(),
  lastName: z
    .string()
    .min(2, "Last name must be at least 2 characters")
    .optional(),
  phoneNumber: z.string().optional(),
  status: z.enum(["ACTIVE", "SUSPENDED"]).optional(),
});

export const reviewKycSchema = z.object({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]),
  notes: z.string().optional(),
});

// Pagination schema
export const paginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
});

// Transfer filters schema
export const transferFiltersSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(20),
  status: z
    .enum(["PENDING", "SUBMITTED", "CONFIRMED", "FAILED", "CANCELLED"])
    .optional(),
  senderUserId: z.string().uuid().optional(),
  recipientUserId: z.string().uuid().optional(),
  from: z.string().datetime().optional(),
  to: z.string().datetime().optional(),
});

export type LoginData = z.infer<typeof loginSchema>;
export type RegisterData = z.infer<typeof registerSchema>;
export type KycData = z.infer<typeof kycSchema>;
export type TransferData = z.infer<typeof transferSchema>;
export type WalletData = z.infer<typeof walletSchema>;
export type ProfileData = z.infer<typeof profileSchema>;
export type AdminUpdateUserData = z.infer<typeof adminUpdateUserSchema>;
export type ReviewKycData = z.infer<typeof reviewKycSchema>;
export type PaginationData = z.infer<typeof paginationSchema>;
export type TransferFiltersData = z.infer<typeof transferFiltersSchema>;
