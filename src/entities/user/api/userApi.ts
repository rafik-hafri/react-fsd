import { axiosInstance } from "@/shared/api";
import { type User } from "../model";

export const loginUser = async (
  email: string,
  password: string
): Promise<User> => {
  const res = await axiosInstance.get<User[]>("/users", {
    params: { email, password },
  });
  const user = res.data[0];
  if (!user) {
    throw new Error("wrong email or password");
  }
  return user;
};
