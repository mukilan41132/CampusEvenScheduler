import { createAsyncThunk } from "@reduxjs/toolkit";
import HttpAxios from "../../utils/axiosInstance";

export interface login {
  username: string;
  password: string;
}

export const loginAuth = createAsyncThunk(
  "auth/login",
  async (auth: login, { rejectWithValue }) => {
    try {
      const response = await HttpAxios.axios().post("auth/login", auth);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const logoutAuth = createAsyncThunk("auth/logout",async(_, {rejectWithValue})=>{
     try {
      const response = await HttpAxios.axios().post("auth/logout");
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
}) 
