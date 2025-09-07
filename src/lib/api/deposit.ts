import { apiClient } from '@/lib/api-client';
import { DepositData } from '@/lib/validators';

export interface DepositSessionResponse {
  sessionId: string;
  providerUrl: string;
  amount: number;
  method: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface DepositStatus {
  id: string;
  amount: number;
  method: 'card' | 'bank';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
  providerTransactionId?: string;
}

export const depositApi = {
  createSession: async (data: DepositData): Promise<DepositSessionResponse> => {
    const response = await apiClient.post('/onramp/session', data);
    return response.data;
  },

  getStatus: async (sessionId: string): Promise<DepositStatus> => {
    const response = await apiClient.get(`/onramp/session/${sessionId}`);
    return response.data;
  },

  getHistory: async (page = 1, limit = 20) => {
    const response = await apiClient.get('/onramp/history', {
      params: { page, limit }
    });
    return response.data;
  }
};