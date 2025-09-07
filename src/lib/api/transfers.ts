import { apiClient } from "../api-client";
import {
  CreateTransferDto,
  Transfer,
  TransferFilters,
  PaginatedResponse,
} from "../types/api";

export const transfersApi = {
  // Create a new transfer
  createTransfer: async (
    data: CreateTransferDto,
    idempotencyKey?: string
  ): Promise<Transfer> => {
    const headers = idempotencyKey ? { "idempotency-key": idempotencyKey } : {};
    const response = await apiClient.post("/transfers", data, { headers });
    return response.data;
  },

  // Get user transfers
  getUserTransfers: async (
    filters?: TransferFilters
  ): Promise<PaginatedResponse<Transfer>> => {
    const response = await apiClient.get("/transfers", { params: filters });
    return response.data;
  },

  // Get transfer by ID
  getTransfer: async (id: string): Promise<Transfer> => {
    const response = await apiClient.get(`/transfers/${id}`);
    return response.data;
  },

  // Cancel a pending transfer
  cancelTransfer: async (id: string): Promise<void> => {
    await apiClient.post(`/transfers/${id}/cancel`);
  },

  // Admin: Get all transfers
  getAllTransfers: async (
    filters?: TransferFilters
  ): Promise<PaginatedResponse<Transfer>> => {
    const response = await apiClient.get("/transfers/admin/all", {
      params: filters,
    });
    return response.data;
  },
};
