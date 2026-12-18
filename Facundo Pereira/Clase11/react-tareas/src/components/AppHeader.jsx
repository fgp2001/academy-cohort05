import { useTasksStore } from "../stores/tasks";

export default function AppHeader() {
    const loading = useTasksStore((state) => state.loading);

    const pending = useTasksStore((state) =>
        state.tasks.filter((task) => !task.completed).length
    );

    return (
        <header>
            {loading ? (
                <p>Cargando...</p>
            ) : (
                <p>{pending} pendientes</p>
            )}
        </header>
    );
}