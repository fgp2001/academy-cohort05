import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import * as api from "./api.js"

const root = createRoot(document.getElementById('root'));

function mostrar(props = {}) {
  root.render(
    <StrictMode>
      <App {...props} />
    </StrictMode>
  );
}

mostrar();
window.mostrar = mostrar;
window.api = api;
