import { apiClient } from "../api-client";
import {
  SubmitKycDto,
  ReviewKycDto,
  KycProfile,
  PaginationParams,
  PaginatedResponse,
} from "../types/api";

export const kycApi = {
  // Submit KYC information
  submitKyc: async (data: SubmitKycDto): Promise<void> => {
    await apiClient.post("/kyc", data);
  },

  // Get current user KYC status
  getKycStatus: async (): Promise<KycProfile> => {
    const response = await apiClient.get("/kyc/me");
    return response.data;
  },

  // Admin: Get pending KYC profiles
  getPendingKycProfiles: async (
    params?: PaginationParams
  ): Promise<PaginatedResponse<KycProfile>> => {
    const response = await apiClient.get("/kyc/admin/queue", { params });
    return response.data;
  },

  // Admin: Approve KYC
  approveKyc: async (userId: string, data: ReviewKycDto): Promise<void> => {
    await apiClient.post(`/kyc/admin/${userId}/approve`, data);
  },

  // Admin: Reject KYC
  rejectKyc: async (userId: string, data: ReviewKycDto): Promise<void> => {
    await apiClient.post(`/kyc/admin/${userId}/reject`, data);
  },
};
