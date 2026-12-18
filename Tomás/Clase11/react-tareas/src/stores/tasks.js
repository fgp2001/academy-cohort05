import { create } from "zustand";
import { getTasks, createTask, updateTask, deleteTask } from "../api";

export const useTasksStore = create((set, get) => ({
  tasks: [],
  loading: true,
  error: null,

  load: async () => {
    set({ loading: true, error: null });
    try {
      set({ tasks: await getTasks(), loading: false });
    } catch (err) {
      set({ error: err, loading: false });
    }
  },

  addTask: async (draft) => {
    const created = await createTask(draft);
    set((s) => ({ tasks: [...s.tasks, created] }));
  },

  toggleTask: async (id) => {
    const task = get().tasks.find((t) => t.id === id);
    const updated = await updateTask(id, { completed: !task.completed });
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updated } : t)) }));
  },

  editTask: async (id, { title, description }) => {
    const updated = await updateTask(id, { title, description: description || undefined });
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...updated } : t)) }));
  },

  removeTask: async (id) => {
    await deleteTask(id);
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }));
  },
}));