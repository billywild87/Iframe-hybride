import { createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { users } from "./userData";
import type { User, UserForm } from "./types";
import type { RootState } from "../../app/store";

const usersAdapter = createEntityAdapter<User>();

type Filters = { roles: string[]; statuses: string[]; search: string };

const initialState = usersAdapter.getInitialState(
  { currentUserId: 1, filters: { roles: [], statuses: [], search: "" } as Filters },
  users,
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: (create) => ({
    removeUser: usersAdapter.removeOne,
    updateUser: usersAdapter.updateOne,

    setFilters: create.reducer<Filters>((state, action) => {
      state.filters = action.payload;
    }),

    addUser: create.preparedReducer(
      (user: UserForm) => {
        const { firstName, lastName, ...restUser } = user;
        const payload: Omit<User, "id" | "status"> = {
          ...restUser,
          name: `${lastName} ${firstName}`,
          avatar: `${lastName?.[0] ?? ""}${firstName?.[0] ?? ""}`,
        };

        return { payload };
      },
      (state, action) => {
        const nextId =
          state.ids.length > 0
            ? Math.max(...state.ids.map((id) => Number(id))) + 1
            : 1;

        const newUser: User = {
          id: nextId,
          status: "inactif",
          ...action.payload,
        };

        usersAdapter.addOne(state, newUser);
      },
    ),
  }),
});

export default userSlice.reducer;

export const { removeUser, addUser, updateUser, setFilters } = userSlice.actions;

export const {
  selectAll: selectUsers,
  selectById: selectUserById,
  selectIds: selectUserIds,
  selectEntities: selectUserEntities,
  selectTotal: selectUserTotal,
} = usersAdapter.getSelectors((state: RootState) => state.user);
