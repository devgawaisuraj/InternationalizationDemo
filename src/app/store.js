import { configureStore } from "@reduxjs/toolkit";
import languageReducer from "../features/language/languageSlice";
import applicationsReducer from "../features/applications/applicationsSlice";

export const store = configureStore({
  reducer: {
    language: languageReducer,
    applications: applicationsReducer,
  },
});