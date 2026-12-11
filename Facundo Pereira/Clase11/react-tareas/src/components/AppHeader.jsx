import { useTasksContext } from "../context/TasksContext";
import "./AppHeader.css";

export default function AppHeader() {
    const { tasks, loading } = useTasksContext();

    const pending = tasks.filter((task) => !task.completed).length;

    return (
        <header className="app-header">
            {loading ? (
                <p>Cargando...</p>
            ) : (
                <p>{pending} pendientes</p>
            )}
        </header>
    );
}