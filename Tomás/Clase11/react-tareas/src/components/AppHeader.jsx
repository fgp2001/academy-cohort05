import "./AppHeader.css";
import { useTasksContext } from "../context/TasksContext";

export default function AppHeader() {
  const { tasks, loading } = useTasksContext();

  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <header className="app-header">
      <span className="app-header__brand">Mis tareas</span>
      <span className="app-header__count" aria-live="polite">
        {loading ? "Cargando…" : `${pending} ${pending === 1 ? "pendiente" : "pendientes"}`}
      </span>
    </header>
  );
}