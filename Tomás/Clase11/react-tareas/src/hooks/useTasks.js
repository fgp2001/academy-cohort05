import { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api";

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getTasks(controller.signal)
      .then((tasks) => setTasks(tasks))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  function reload() {
    setLoading(true);
    setError(null);
    setAttempt((a) => a + 1);
  }

  // async function addTask(draft) {
  //   const created = await createTask(draft);
  //   setTasks((prev) => [...prev, created]);
  // }

  async function addTask(draft) {
    const tempId = `temp-${Date.now()}`;
    const optimisticTask = { ...draft, id: tempId, completed: false, pending: true }; 

    // 1. Cambia la pantalla antes de que responda la API
    setTasks((prev) => [...prev, optimisticTask]);  

    try {
      // 2. Espera la respuesta
      const created = await createTask(draft);

      // 3. Reemplaza la tarea temporal por la que devolvió la API
      setTasks((prev) => prev.map((t) => (t.id === tempId ? created : t)));
    } 
    catch (err) {

      // 4. Si falló, deshace: saca la tarea temporal
      setTasks((prev) => prev.filter((t) => t.id !== tempId));
      throw err;
    }
  }
  
  async function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    const updated = await updateTask(id, { completed: !task.completed });
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  }

  async function editTask(id, { title, description }) {
    const updated = await updateTask(id, { title, description: description || undefined });
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)));
  }

  async function removeTask(id) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return { tasks, loading, error, reload, toggleTask, addTask, editTask, removeTask };
}