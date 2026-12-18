
import { create } from "zustand";
import { getTasks,createTask, updateTask, deleteTask } from "../api.js";

export const useTasksStore = create((set, get) => ({
    tasks: [],
    loading: true,
    error: null,

    loadTasks: async (signal) => {
        set({ loading: true, error: null });

        try {
            const data = await getTasks(signal);

            if (!signal?.aborted) {
                set({ tasks: data });
            }
        } catch (err) {
            if (err.name !== "AbortError") {
                set({ error: err });
            }
        } finally {
            if (!signal?.aborted) {
                set({ loading: false });
            }
        }
    },

    reload: () => get().loadTasks(),

    toggleTask: async (id) => {
        const task = get().tasks.find((task) => task.id === id);

        if (!task) return;

        const updatedTask = await updateTask(id, {
            completed: !task.completed
        });

        set((state) => ({
            tasks: state.tasks.map((task) =>
                task.id === id
                    ? { ...task, ...updatedTask }
                    : task
            )
        }));
    },

    addTask: async (draft) => {
        const created = await createTask(draft);

        set((state) => ({
            tasks: [...state.tasks, created]
        }));

        return created;
    },


    updateTask: async (id, changes) => {
        const updated = await updateTask(id, changes);

        set((state) => ({
            tasks: state.tasks.map((task) =>
                task.id === id
                    ? { ...task, ...updated }
                    : task
            )
        }));

        return updated;
    },

    removeTask: async (id) => {
        await deleteTask(id);

        set((state) => ({
            tasks: state.tasks.filter((task) => task.id !== id)
        }));
    }
}));
