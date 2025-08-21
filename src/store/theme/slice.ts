import { createSlice } from "@reduxjs/toolkit";
import { State } from "..";
import { ThemeState } from "./type";

const initialState: ThemeState = {
  sidebar: true,
  reload: new Date().getTime(),
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleSidebar: (state, _action) => {
      state.sidebar = !state.sidebar;
    },
    reloadState: (state, _action) => {
      state.reload = new Date().getTime();
    },
  },
});

export const { toggleSidebar, reloadState } = themeSlice.actions;

export default themeSlice.reducer;

export const selectSidebar = (state: State) =>
  state.persistedReducer.theme.sidebar;
export const selectReload = (state: State) =>
  state.persistedReducer.theme.reload;
