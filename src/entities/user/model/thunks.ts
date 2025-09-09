import { createAsyncThunk } from "@reduxjs/toolkit";
import { loginUser } from "../api";
import {
  getUserFromLocalStorage,
  removeUserFromLocalStorage,
  saveUserTolocalStorage,
} from "../lib";
import { toast } from "sonner";

export const login = createAsyncThunk(
  "auth/login",
  async (payload: { email: string; password: string }, thunkAPI) => {
    try {
      const user = await loginUser(payload.email, payload.password);
      saveUserTolocalStorage(user);
      return user;
    } catch (error) {
      toast.error((error as Error).message);
      return thunkAPI.rejectWithValue((error as Error).message);
    }
  }
);

export const logout = createAsyncThunk("auth/logout", async () => {
  removeUserFromLocalStorage();
});
export const checkAuth = createAsyncThunk(
  "auth/checkAuth",
  async (_, thunkAPI) => {
    try {
      const user = getUserFromLocalStorage();
      if (!user) throw new Error("Not authenticated");
      return user;
    } catch (error) {
      return thunkAPI.rejectWithValue((error as Error).message);
    }
  }
);
