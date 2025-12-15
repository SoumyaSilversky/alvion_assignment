import React from "react";
import { Provider } from "react-redux";
import Root from "./src/routes/Root";
import store from "./src/store";
import AppPopUp, { AppPopUpRef } from "./src/components/AppPopUp";
export const appPopUpRef = React.createRef<AppPopUpRef>();

const App = () => {
  return (
    <Provider store={store}>
      <Root />
      <AppPopUp ref={appPopUpRef} />
    </Provider>
  );
};

export default App;
