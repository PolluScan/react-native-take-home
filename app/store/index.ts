import { combineReducers, configureStore } from "@reduxjs/toolkit";

import users from "@redux/reducers/users";

enum Reducers {
  users = "users",
}

const rootReducer = combineReducers({
  [Reducers.users]: users,
});

const store = configureStore({
  reducer: rootReducer,

  devTools: true,
});

export default store;
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof rootReducer>;
