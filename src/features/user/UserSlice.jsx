import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
const API = `https://jsonplaceholder.typicode.com/todos`;
export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
  const response = await axios.get(API);
  return response.data;
});

export const postUser = createAsyncThunk(
  "postUser",

  async (newUser) => {
    const request = await axios.post(API, newUser);
    return request.data;
  },
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    data: [],
    isLoading: false,
    isError: null,
    addLoading: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // Get
    builder
      .addCase(fetchUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.data = action.payload;
        state.isError = null;
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.error.message;
        state.data = [];
      });

    //Post

    builder.addCase(postUser.fulfilled, (state, action) => {
      state?.data.unshift(action?.payload);
    });
  },
});

export default userSlice.reducer;
