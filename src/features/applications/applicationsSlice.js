import { createSlice } from "@reduxjs/toolkit";

const loadApplications = () => {
  try {
    return JSON.parse(localStorage.getItem("portal-applications") || "[]");
  } catch {
    return [];
  }
};

const applicationsSlice = createSlice({
  name: "applications",
  initialState: { items: loadApplications() },
  reducers: {
    addApplication: (state, action) => {
      state.items.unshift(action.payload);
      localStorage.setItem("portal-applications", JSON.stringify(state.items));
    },
  },
});

export const { addApplication } = applicationsSlice.actions;
export default applicationsSlice.reducer;