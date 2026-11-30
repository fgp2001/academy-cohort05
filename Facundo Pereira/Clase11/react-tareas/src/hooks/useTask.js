import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask as updateTaskApi, deleteTask as deleteTaskApi } from "../api.js";

export default function useTasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function loadTasks() {
            setLoading(true);
            setError(null);

            try {
                const data = await getTasks(controller.signal);
                setTasks(data);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadTasks();

        return () => controller.abort();
    }, [reloadKey]);

    const toggleTask = async (id) => {
        const task = tasks.find((task) => task.id === id);

        if (!task) return;

        const updatedTask = await updateTaskApi(id, {
            completed: !task.completed
        });

        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id
                    ? { ...task, ...updatedTask }
                    : task
            )
        );
    };

    const reload = () => {
        setReloadKey((prev) => prev + 1);
    };

    const addTask = async (draft) => {
        const newTask = await createTask(draft);

        setTasks((prevTasks) => [...prevTasks, newTask]);

        return newTask;
    };

    const updateTask = async (id, changes) => {
        const updatedTask = await updateTaskApi(id, changes);

        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id
                    ? { ...task, ...updatedTask }
                    : task
            )
        );

        return updatedTask;
    };

    const removeTask = async (id) => {
        await deleteTaskApi(id);

        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== id)
        );
    };

    return {
        tasks,
        loading,
        error,
        toggleTask,
        reload,
        addTask,
        updateTask,
        removeTask,
    };
}
