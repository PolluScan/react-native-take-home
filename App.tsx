import React from "react";
import { Provider } from "react-redux";
import MainApp from "./src/screens/MainApp/MainApp";
import { store } from "./src/store/store";

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}
