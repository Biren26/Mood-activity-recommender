import { api } from "@/lib/axios";
import type { UserCreate, UserOut, UserLogin } from "@/types/user";

// API calls for authentication
export const registerUser = async (data: UserCreate): Promise<UserOut> => {
  const response = await api.post<UserOut>("/auth/register", data);
  return response.data;
};

export const loginUser = async (data: UserLogin) => {
  const response = await api.post("/auth/login", data);
  return response.data;
};

//API for google OAuthorization 
export const loginWithGoogle = async (credential: string) => {
  const response = await api.post("/auth/google", { credential });
  return response.data;
};

//for response
export const getCurrentUser = async (): Promise<UserOut> => {
  const response = await api.get<UserOut>("/users/me");
  return response.data;
};

//for login out
export const logoutUser = async (): Promise<void> => {
  await api.post("/auth/logout");
};