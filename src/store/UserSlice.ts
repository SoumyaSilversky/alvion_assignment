import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { InitialState, RootState } from "./store.types";
// import { LoginPayload } from '../types/apiResponseTypes';
const initialState: any = [];

const UserSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      state.push(action.payload);
    },
    updateUserData: (state, action) => {
      const { id, updates } = action.payload;

      const index = state.findIndex((emp) => emp.id === id);
      if (index === -1) return;

      state[index] = {
        ...state[index],
        ...updates,
      };
    },
    onLogout: (state) => {
      state.user = null;
    },
    deleteEmployee: (state, action) => {
      const updated = state.filter((emp) => emp.id !== action.payload);
      // persist(updated);
      return updated;
    },

    // HYDRATE (on app start)
    setEmployees: (_state, action) => {
      return action.payload;
    },
  },
});
export const {
  setUserData,
  updateUserData,
  deleteEmployee,
  setEmployees,
  onLogout,
} = UserSlice.actions;
export const UserState = (state: RootState) => state.user;
export default UserSlice.reducer;
