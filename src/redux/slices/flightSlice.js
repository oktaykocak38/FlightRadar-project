import { createSlice } from "@reduxjs/toolkit";
import { getFligts } from "../actions";

const flightSlice = createSlice({
  name: "flight",
  initialState: { loading: true, error: null, flights: [], searchTerm: "" },
  reducers: {
    setText:(state,action) => {
      state.searchTerm = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(getFligts.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(getFligts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    });
    builder.addCase(getFligts.fulfilled, (state, action) => {
      state.loading = false;
      state.error = null;
      state.flights = action.payload;
    });
  },
});

export const {setText} = flightSlice.actions
export default flightSlice.reducer;
