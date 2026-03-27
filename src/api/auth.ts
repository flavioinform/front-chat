// src/api/auth.ts
import apiClient from "./client";

export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
}

export interface RegisterPayload {
  username: string;
  password: string;
  email: string;
  admin: boolean;
}

export const login = async (payload: LoginPayload): Promise<LoginResponse> => {
  const response = await apiClient.post<LoginResponse>("/users/login", payload);
  return response.data;
};

export const register = async (payload: RegisterPayload): Promise<void> => {
  await apiClient.post("/users", payload);
};