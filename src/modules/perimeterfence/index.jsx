// index.jsx
import React from "react";
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import App from "./src/App";
import { store, persistor } from "./src/store/store";

const Perimeterfence = () => (
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <App />
    </PersistGate>
  </Provider>
);

export default Perimeterfence;