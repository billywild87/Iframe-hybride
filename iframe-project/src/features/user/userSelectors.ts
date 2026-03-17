import { createSelector } from "@reduxjs/toolkit";
import { selectUsers, selectUserById } from "./userSlice";
import type { RootState } from "../../app/store";

export const selectCurrentUser = (state: RootState) =>
  selectUserById(state, state.user.currentUserId);

export const selectFilteredUsers = createSelector(
  [selectUsers, (_: RootState, searchTerm: string) => searchTerm.toLowerCase()],
  (users, searchTerm) => {
    if (!searchTerm) return users;
    else
      return users.filter((user) =>
        user.name.toLowerCase().includes(searchTerm),
      );
  },
);

export const selectUserRoles = createSelector(
  (state: RootState) => selectUsers(state),
  (users) => [...new Set(users.map((user) => user.role))],
);
