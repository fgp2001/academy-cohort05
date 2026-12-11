import { createContext, useContext } from "react";
import { useTasks } from "../hooks/useTasks";

export const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const tasks = useTasks();
  return <TasksContext value={tasks}>{children}</TasksContext>;
}

export function useTasksContext() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error("useTasksContext va dentro de <TasksProvider>");
  return ctx;
}