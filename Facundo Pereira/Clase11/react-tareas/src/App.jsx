import TaskPage from "./components/TaskPage"
import AppHeader from "./components/AppHeader"


export default function App({ titulo = 'Mis tareas', conAyuda = true }) {
  return (
    <>
      <AppHeader />
      <TaskPage titulo={titulo} conAyuda={conAyuda} />
    </>
  );
};
