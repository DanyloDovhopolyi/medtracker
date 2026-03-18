import { configureStore } from "@reduxjs/toolkit";
import medicationsReducer from "./medicationsSlice.ts";
import themeReducer from "./themeSlice.ts";

export const store = configureStore({
  reducer: {
    medications: medicationsReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
