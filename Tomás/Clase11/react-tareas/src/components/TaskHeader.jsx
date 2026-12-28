import "./TaskHeader.css";
import { useDispatch, useSelector } from "react-redux";
import { toggleCompact, toggleTheme } from "../store/preferencesSlice.js";

//let renders = 0;

export default function TaskHeader({ title, subtitle }) {
  let renders = 0;
  renders++;

  const theme = useSelector((state) => state.preferences.theme);
  const compact = useSelector((state) => state.preferences.compact);
  const dispatch = useDispatch();
  
  return (
    <header className="task-header">
      <div>
        <h1 className="task-header__title">{title} (#{renders})</h1>
        <h2 className="task-header__subtitle">{subtitle} (#{renders + 1})</h2>
      </div>
      <div className="task-header__actions">
        <button
          type="button"
          className="task-header__button"
          aria-pressed={theme === "dark"}
          onClick={() => dispatch(toggleTheme())}
        >
          Modo oscuro
        </button>

        <button
          type="button"
          className="task-header__button"
          aria-pressed={compact}
          onClick={() => dispatch(toggleCompact())}
        >
          Modo compacto
        </button>
      </div>
    </header>
  );
}

// Veo el número 2, no 1: StrictMode hace que React ejecute el componente dos veces, y como "renders" está fuera de la función no se reinicia, así que suma 1 en cada ejecución.

//Para solucionarlo, se debe poner la variable adentro de la función.

// Con React DevTools ("Highlight updates when components render") se ve que TaskHeader se marca en cada mostrar(), aunque el título no cambie. Que un componente se ejecute no significa que React cambie el DOM.