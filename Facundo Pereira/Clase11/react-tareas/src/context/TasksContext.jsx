import { createContext, useContext } from "react";
import useTasks from "../hooks/useTask.js";

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
    const tasksData = useTasks();

    return (
        <TasksContext.Provider value={tasksData}>
            {children}
        </TasksContext.Provider>
    );
}

export function useTasksContext() {
    const context = useContext(TasksContext);

    if (!context) {
        throw new Error(
            "useTasksContext debe utilizarse dentro de TasksProvider"
        );
    }

    return context;
}