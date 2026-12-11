import "./TaskHeader.css";
import { usePreferences } from "../context/PreferencesContext";

//let renders = 0;

export default function TaskHeader({ title, subtitle }) {
  const { theme, compact, toggleTheme, toggleCompact } = usePreferences();
  let renders = 0;
  renders++;

  return (
    <header className="task-header">
      <div>
        <h1 className="task-header__title">{title}</h1>
        <h2 className="task-header__subtitle">{subtitle}</h2>
      </div>
      <div className="task-header__toggles">
        <button type="button" aria-pressed={theme === "dark"} onClick={toggleTheme}>
          Modo oscuro
        </button>
        <button type="button" aria-pressed={compact} onClick={toggleCompact}>
          Modo compacto
        </button>
      </div>
    </header>
  );
}

// Veo el número 2, no 1: StrictMode hace que React ejecute el componente dos veces, y como "renders" está fuera de la función no se reinicia, así que suma 1 en cada ejecución.

//Para solucionarlo, se debe poner la variable adentro de la función.

// Con React DevTools ("Highlight updates when components render") se ve que TaskHeader se marca en cada mostrar(), aunque el título no cambie. Que un componente se ejecute no significa que React cambie el DOM.