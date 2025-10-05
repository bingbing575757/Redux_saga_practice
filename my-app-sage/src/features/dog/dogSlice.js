import { createSlice } from "@reduxjs/toolkit";

const dogSlice = createSlice({
  name: "dog",
  initialState: {
    imageUrl: null,
    loading: false,
    error: null,
  },
  reducers: {
    fetchDog: () => {}, // 仅用于 saga 监听
    setLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchDogSuccess: (state, action) => {
      state.imageUrl = action.payload;
      state.loading = false;
      state.error = null;
    },
    fetchDogFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { fetchDog, setLoading, fetchDogSuccess, fetchDogFailure } =
  dogSlice.actions;

export default dogSlice.reducer;
