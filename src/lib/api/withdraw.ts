import { apiClient } from '@/lib/api-client';
import { WithdrawData } from '@/lib/validators';

export interface WithdrawSessionResponse {
  sessionId: string;
  providerUrl: string;
  amount: number;
  method: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface WithdrawStatus {
  id: string;
  amount: number;
  method: 'card' | 'bank';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  completedAt?: string;
  providerTransactionId?: string;
}

export const withdrawApi = {
  createSession: async (data: WithdrawData): Promise<WithdrawSessionResponse> => {
    const response = await apiClient.post('/offramp/session', data);
    return response.data;
  },

  getStatus: async (sessionId: string): Promise<WithdrawStatus> => {
    const response = await apiClient.get(`/offramp/session/${sessionId}`);
    return response.data;
  },

  getHistory: async (page = 1, limit = 20) => {
    const response = await apiClient.get('/offramp/history', {
      params: { page, limit }
    });
    return response.data;
  }
};