import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User, UsersState } from "./types";

const initialState: UsersState = {
  users: [],
  count: 0,
  isLoading: false,
};


export const fetchData = createAsyncThunk<User>("users/fetchData", async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return { id: Math.random(), name: "User " + Math.random() };
});


const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      state.users.push(action.payload);
      state.count = state.users.length;
    },
    clearUsers: (state) => {
      state.users = [];
      state.count = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.users.push(action.payload);
        state.isLoading = false;
        state.count = state.users.length;
      });
  },
});

export const { addUser, clearUsers } = usersSlice.actions;
export default usersSlice.reducer;
