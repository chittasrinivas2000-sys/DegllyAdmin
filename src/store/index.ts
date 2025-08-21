import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { apiSlice } from "./api";
import authReducer from "./auth/slice";
import { AuthState } from "./auth/type";
import themeReducer from "./theme/slice";
import { ThemeState } from "./theme/type";

const persistConfig = {
  key: "root",
  storage,
};
const rootreducer = combineReducers({
  auth: authReducer,
  theme: themeReducer,
});

const persistedReducer = persistReducer(persistConfig, rootreducer);

export const store = configureStore({
  reducer: {
    persistedReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(apiSlice.middleware),
});

export const persistor = persistStore(store);

export type State = {
  persistedReducer: PresistedState;
};

export type PresistedState = {
  [x: string]: any;
  auth: AuthState;
  theme: ThemeState;
  // waitlist: WaitlistState;
};
