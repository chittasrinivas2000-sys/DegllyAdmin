import { createSlice } from "@reduxjs/toolkit";
import { State } from "..";
import { AuthState } from "./type";

const initialState: AuthState = {
  user: null,
  tokens: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, tokens } = action.payload;
      state.user = user;
      state.tokens = tokens;
    },
    logOut: (state, _action) => {
      state.user = null;
      state.tokens = null;
    },
    setAuthUser: (state, action) => {
      const { user } = action.payload;
      state.user = user;
    },
  },
});

export const { setCredentials, setAuthUser, logOut } = authSlice.actions;

export default authSlice.reducer;

export const selectAuthUser = (state: State) =>
  state.persistedReducer.auth.user;
export const selectAuthToken = (state: State) =>
  state.persistedReducer.auth.tokens?.access;
