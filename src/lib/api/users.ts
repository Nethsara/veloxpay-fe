import { apiClient } from "../api-client";
import {
  User,
  UpdateUserDto,
  AdminUpdateUserDto,
  PaginationParams,
  PaginatedResponse,
} from "../types/api";

export const usersApi = {
  // Get current user profile
  getProfile: async (): Promise<User> => {
    const response = await apiClient.get("/users/me");
    return response.data;
  },

  // Update current user profile
  updateProfile: async (data: UpdateUserDto): Promise<User> => {
    const response = await apiClient.patch("/users/me", data);
    return response.data;
  },

  // Admin: Get all users
  getAllUsers: async (
    params?: PaginationParams
  ): Promise<PaginatedResponse<User>> => {
    const response = await apiClient.get("/users/admin/users", { params });
    return response.data;
  },

  // Admin: Update user
  updateUser: async (id: string, data: AdminUpdateUserDto): Promise<User> => {
    const response = await apiClient.patch(`/users/admin/users/${id}`, data);
    return response.data;
  },
};
