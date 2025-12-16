import React from "react";
import { Provider } from "react-redux";
import Root from "./src/routes/Root";
import store from "./src/store";
import AppPopUp, { AppPopUpRef } from "./src/components/AppPopUp";
import Loader, { LoaderRef } from "./src/components/Loader";
export const appPopUpRef = React.createRef<AppPopUpRef>();
export const appLoaderRef = React.createRef<LoaderRef>();

const App = () => {
  return (
    <Provider store={store}>
      <Root />
      <AppPopUp ref={appPopUpRef} />
      <Loader ref={appLoaderRef} />
    </Provider>
  );
};

export default App;
