import { useSelector } from "react-redux";
import TaskPage from "./components/TaskPage";

export default function App({ titulo = "Mis tareas", conAyuda = true }) {
  const theme = useSelector((state) => state.preferences.theme);

  return (
    <div className="app" data-theme={theme}>
      <TaskPage titulo={titulo} conAyuda={conAyuda} />
    </div>
  );
}