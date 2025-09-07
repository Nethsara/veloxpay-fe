import { apiClient } from "../api-client";

export const healthApi = {
  // Health check endpoint
  check: async (): Promise<{ status: string; timestamp: string }> => {
    const response = await apiClient.get("/health");
    return response.data;
  },
};
