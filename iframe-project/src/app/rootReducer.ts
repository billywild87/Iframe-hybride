import { combineReducers } from "@reduxjs/toolkit";
import userReducer from "../features/user/userSlice";
import { SYNC_ACTION_TYPE } from "./syncPolicy";

export const rootReducer = combineReducers({
  user: userReducer,
});

export type AppState = ReturnType<typeof rootReducer>;

export function syncableReducer(
  state: AppState | undefined,
  action: any,
): AppState {
  if (action.type === SYNC_ACTION_TYPE) {
    const current = rootReducer(state, { type: "@@INIT" });
    return { ...current, ...action.payload };
  }
  return rootReducer(state, action);
}
