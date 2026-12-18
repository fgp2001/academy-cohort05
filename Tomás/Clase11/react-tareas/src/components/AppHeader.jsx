import { useTasksStore } from "../stores/tasks";

export default function AppHeader() {
  const pending = useTasksStore((s) => s.tasks.filter((t) => !t.completed).length);
  const loading = useTasksStore((s) => s.loading);

  return (
    <header className="app-header">
      <strong>Mis tareas</strong>
      <span aria-live="polite">{loading ? "Cargando…" : ` ${pending} pendientes`}</span>
    </header>
  );
}