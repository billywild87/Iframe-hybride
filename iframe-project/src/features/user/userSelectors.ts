import { createSelector } from "@reduxjs/toolkit";
import { selectUsers, selectUserById } from "./userSlice";
import type { RootState } from "../../app/store";

export const selectCurrentUser = (state: RootState) =>
  selectUserById(state, state.user.currentUserId);

export const selectActiveFilters = (state: RootState) => state.user.filters;

export const selectFilteredUsers = createSelector(
  [selectUsers, selectActiveFilters],
  (users, filters) => {
    const search = filters.search.toLowerCase();
    return users.filter((user) => {
      if (search && !user.name.toLowerCase().includes(search)) return false;
      if (filters.roles.length > 0 && !filters.roles.includes(user.role))
        return false;
      if (
        filters.statuses.length > 0 &&
        !filters.statuses.map((s) => s.toLowerCase()).includes(user.status)
      )
        return false;
      return true;
    });
  },
);

export const selectUserRoles = createSelector(
  (state: RootState) => selectUsers(state),
  (users) => [...new Set(users.map((user) => user.role))],
);
