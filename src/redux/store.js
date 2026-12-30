
import { configureStore } from "@reduxjs/toolkit";
import tripReducer from "./tripSlice";
import trips from "../data/trips";

// Load saved trips from localStorage
function loadTrips() {
  try {
    const savedTrips = localStorage.getItem("trips");

    return savedTrips ? JSON.parse(savedTrips) : trips;
  } catch (error) {
    console.error("Unable to load saved trips:", error);
    return trips;
  }
}

const store = configureStore({
  reducer: {
    trips: tripReducer
  },

  preloadedState: {
    trips: loadTrips()
  }
});

// Save trips whenever Redux state changes
store.subscribe(() => {
  try {
    const currentTrips = store.getState().trips;

    localStorage.setItem("trips", JSON.stringify(currentTrips));
  } catch (error) {
    console.error("Unable to save trips:", error);
  }
});

export default store;
