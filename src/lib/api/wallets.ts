import { apiClient } from "../api-client";
import {
  CreateWalletDto,
  Wallet,
  WalletBalance,
  PaginationParams,
  PaginatedResponse,
} from "../types/api";

export const walletsApi = {
  // Create or link a Solana wallet
  createWallet: async (data: CreateWalletDto): Promise<Wallet> => {
    const response = await apiClient.post("/wallets", data);
    return response.data;
  },

  // Get current user wallets
  getUserWallets: async (): Promise<Wallet[]> => {
    const response = await apiClient.get("/wallets/me");
    return response.data;
  },

  // Get wallet by ID
  getWallet: async (id: string): Promise<Wallet> => {
    const response = await apiClient.get(`/wallets/${id}`);
    return response.data;
  },

  // Deactivate wallet
  deactivateWallet: async (id: string): Promise<void> => {
    await apiClient.delete(`/wallets/${id}`);
  },

  // Get wallet balances (SOL and USDC)
  getWalletBalances: async (id: string): Promise<WalletBalance> => {
    const response = await apiClient.get(`/wallets/${id}/balances`);
    return response.data;
  },

  // Admin: Get user wallets
  getUserWalletsAdmin: async (userId: string): Promise<Wallet[]> => {
    const response = await apiClient.get(`/wallets/admin/users/${userId}`);
    return response.data;
  },
};
