import TaskPage from "./components/TaskPage";
import AppHeader from "./components/AppHeader";
import { usePreferencesStore } from "./stores/preferences";

export default function App({ titulo = "Mis tareas", conAyuda = true }) {
  const theme = usePreferencesStore((state) => state.theme);

  return (
    <div className="app" data-theme={theme}>
      <AppHeader />
      <TaskPage titulo={titulo} conAyuda={conAyuda} />
    </div>
  );
}