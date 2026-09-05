import { api } from "@/lib/axios";
import type { UserCreate, UserOut, UserLogin } from "@/types/user";

// Register a new user account
export const registerUser = async (data: UserCreate): Promise<UserOut> => {
  const response = await api.post<UserOut>("/auth/register", data);
  return response.data;
};

// Authenticate existing user with email and password
export const loginUser = async (data: UserLogin) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

// Authenticate user with Google OAuth credentials
export const loginWithGoogle = async (credential: string) => {
  const response = await api.post("/auth/google", { credential });
  return response.data;
};

// Fetch the currently authenticated user profile
export const getCurrentUser = async (): Promise<UserOut> => {
  const response = await api.get<UserOut>("/users/me");
  return response.data;
};

// Log out current user and clear server session
export const logoutUser = async (): Promise<void> => {
  await api.post("/auth/logout");
};