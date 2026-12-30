
import { createSlice } from "@reduxjs/toolkit";
import trips from "../data/trips";

const tripSlice = createSlice({
  name: "trips",

  initialState: trips,

  reducers: {
    addTrip: (state, action) => {
      state.push(action.payload);
    },

    updateTrip: (state, action) => {
      const index = state.findIndex(
        (trip) => trip.id === action.payload.id
      );

      if (index !== -1) {
        state[index] = action.payload;
      }
    },

    deleteTrip: (state, action) => {
      return state.filter(
        (trip) => trip.id !== action.payload
      );
    }
  }
});

export const { addTrip, updateTrip, deleteTrip } =
  tripSlice.actions;

export default tripSlice.reducer;
