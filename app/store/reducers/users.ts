import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { AxiosError } from "axios";

import { ApiServiceStatus } from "@models/ApiServiceStatus";
import { User } from "@models/User";
import { getUsersAPI, addUserAPI } from "@services/UserAPI";

export interface UserState {
  users: User[];
  usersWsStatus: ApiServiceStatus;
  error?: string;
}

const initialState: UserState = {
  users: [],
  usersWsStatus: ApiServiceStatus.idle,
};

export const getUsers = createAsyncThunk("getUsers", async (_, thunkApi) => {
  try {
    return await getUsersAPI();
  } catch (e) {
    const err = e as AxiosError<{ message: string }>;
    const message = err.response?.data.message;
    return thunkApi.rejectWithValue(message);
  }
});

export const addUser = createAsyncThunk(
  "addUser",
  async (item: { name: string; email: string }, thunkApi) => {
    try {
      return await addUserAPI(item.name, item.email);
    } catch (e) {
      const err = e as AxiosError<{ message: string }>;
      const message = err.response?.data.message;
      return thunkApi.rejectWithValue(message);
    }
  }
);

export const ordersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearData: (state) => {
      state.users = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.fulfilled, (state, { payload }) => {
        const data = payload as User[];
        state.users = data;
        state.usersWsStatus = ApiServiceStatus.success;
      })
      .addCase(getUsers.rejected, (state, { payload }) => {
        state.usersWsStatus = ApiServiceStatus.error;
        state.error = payload as string;
      })
      .addCase(getUsers.pending, (state) => {
        state.usersWsStatus = ApiServiceStatus.loading;
      })
      .addCase(addUser.fulfilled, (state, { payload }) => {
        const data = payload as User;
        state.users = [...state.users, data];
        state.usersWsStatus = ApiServiceStatus.success;
      })
      .addCase(addUser.rejected, (state, { payload }) => {
        state.usersWsStatus = ApiServiceStatus.error;
        state.error = payload as string;
      })
      .addCase(addUser.pending, (state) => {
        state.usersWsStatus = ApiServiceStatus.loading;
      });
  },
});

export default ordersSlice.reducer;

export const { clearData } = ordersSlice.actions;
