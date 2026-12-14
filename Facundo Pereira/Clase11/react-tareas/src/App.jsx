import TaskPage from "./components/TaskPage"
import { usePreferencesStore } from "./stores/preferences";


export default function App({ titulo = 'Mis tareas', conAyuda = true }) {
  const theme = usePreferencesStore((state) => state.theme);
  return (
    <div className="app" data-theme={theme}>
      <TaskPage titulo={titulo} conAyuda={conAyuda} />
    </div>
  );
};
