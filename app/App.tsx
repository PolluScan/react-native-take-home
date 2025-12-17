import React from "react";

import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";

import AppView from "@components/AppView";
import AddUserScreen from "@screens/users/AddUserScreen";
import store from "@redux/index";

export default function App() {
  return (
    <Provider store={store}>
      <AppView>
        <StatusBar style="auto" />
        <AddUserScreen />
      </AppView>
    </Provider>
  );
}
