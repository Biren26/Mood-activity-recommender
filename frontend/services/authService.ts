import { api } from "@/lib/axios";
import { CreateUser, UserOut } from "@/types/user";

export const registerUser = async (data: CreateUser): Promise<UserOut> => {
  const response = await api.post<UserOut>("/auth/register", data);
  return response.data;
};