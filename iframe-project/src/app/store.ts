import { configureStore } from "@reduxjs/toolkit";

import { createBroadcastMiddleware } from "./broadcoastMiddleware";

import { syncableReducer } from "./rootReducer";
const { middleware: broadcastMiddleware, cleanup: cleanupBroadcastMiddleware } =
  createBroadcastMiddleware();

export const store = configureStore({
  reducer: syncableReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(broadcastMiddleware),
});

export { cleanupBroadcastMiddleware };

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
