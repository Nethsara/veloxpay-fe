import { apiClient } from "../api-client";
import {
  AdminStatsDto,
  DailyStats,
  AuditLog,
  Transfer,
  KycProfile,
  PaginationParams,
  PaginatedResponse,
} from "../types/api";

export const adminApi = {
  // Get overview statistics
  getOverviewStats: async (): Promise<AdminStatsDto> => {
    const response = await apiClient.get("/admin/stats/overview");
    return response.data;
  },

  // Get daily statistics
  getDailyStats: async (days: number): Promise<DailyStats[]> => {
    const response = await apiClient.get("/admin/stats/daily", {
      params: { days },
    });
    return response.data;
  },

  // Get KYC queue
  getKycQueue: async (
    params?: PaginationParams
  ): Promise<PaginatedResponse<KycProfile>> => {
    const response = await apiClient.get("/admin/kyc/queue", { params });
    return response.data;
  },

  // Get recent transfers
  getRecentTransfers: async (
    params?: PaginationParams
  ): Promise<PaginatedResponse<Transfer>> => {
    const response = await apiClient.get("/admin/transfers/recent", { params });
    return response.data;
  },

  // Get failed transfers
  getFailedTransfers: async (
    params?: PaginationParams
  ): Promise<PaginatedResponse<Transfer>> => {
    const response = await apiClient.get("/admin/transfers/failed", { params });
    return response.data;
  },

  // Get audit logs
  getAuditLogs: async (
    params?: PaginationParams
  ): Promise<PaginatedResponse<AuditLog>> => {
    const response = await apiClient.get("/admin/audit-logs", { params });
    return response.data;
  },
};
