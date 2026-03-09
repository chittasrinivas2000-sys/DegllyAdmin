
import { combineReducers, configureStore } from "@reduxjs/toolkit"
import { persistReducer, persistStore } from "redux-persist"
import storage from "redux-persist/lib/storage"

import { apiSlice } from "./api"
import authReducer from "./auth/slice"
import themeReducer from "./theme/slice"
import employeeReducer from "./employee/employeeSlice"

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "theme", "employee"],
}

const rootReducer = combineReducers({
  auth: authReducer,
  theme: themeReducer,
  employee: employeeReducer,
})

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: {
    persistedReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(apiSlice.middleware),
})

export const persistor = persistStore(store)

export type State = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch