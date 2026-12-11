import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { PreferencesProvider } from './context/PreferencesContext.jsx'
import { TasksProvider } from './context/TasksContext.jsx';
import * as api from "./api.js"

const root = createRoot(document.getElementById('root'));

function mostrar(props = {}) {
  root.render(
    <StrictMode>
      <PreferencesProvider>
        <TasksProvider>
          <App {...props} />
        </TasksProvider>
      </PreferencesProvider>
    </StrictMode>
  );
}

mostrar();
window.mostrar = mostrar;
window.api = api;
