import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import * as api from "./api.js"
import { Provider } from "react-redux";
import { store } from "./store";

const root = createRoot(document.getElementById('root'));

function mostrar(props = {}) {
  root.render(
    <StrictMode>
      <Provider store={store}>
        <App {...props} />
      </Provider>
    </StrictMode>
  );
}

mostrar();
window.mostrar = mostrar;
window.api = api;
