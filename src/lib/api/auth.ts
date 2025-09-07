import { apiClient } from "../api-client";
import {
  RegisterDto,
  LoginDto,
  RefreshTokenDto,
  AuthResponseDto,
  User,
} from "../types/api";

export const authApi = {
  // Register a new user
  register: async (data: RegisterDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post("/auth/register", data);
    return response.data;
  },

  // Login user
  login: async (data: LoginDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post("/auth/login", data);
    return response.data;
  },

  // Refresh access token
  refreshToken: async (data: RefreshTokenDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post("/auth/refresh", data);
    return response.data;
  },

  // Logout user
  logout: async (): Promise<void> => {
    await apiClient.post("/auth/logout");
  },

  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await apiClient.get("/auth/me");
    return response.data;
  },
};
