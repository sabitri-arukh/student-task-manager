import { createContext, useContext, useEffect, useMemo, useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import * as api from "../services/mockApi";

const TasksContext = createContext(null);
export const useTasks = () => useContext(TasksContext);

const CATEGORIES = ["Work", "Study", "Personal"];

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useLocalStorage("stm_tasks", []);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(false);

  // Bootstrap with mock API if empty
  useEffect(() => {
    let cancelled = false;
    if (tasks.length === 0) {
      setLoading(true);
      api
        .getTasks()
        .then((data) => {
          if (!cancelled) setTasks(data);
        })
        .finally(() => !cancelled && setLoading(false));
    }
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line

  const addTask = (payload) => {
    const newTask = {
      id: crypto.randomUUID(),
      title: payload.title.trim(),
      description: payload.description?.trim() || "",
      category: payload.category,
      dueDate: payload.dueDate || null,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTask = (id, updates) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return tasks.filter((t) => {
      const matchesQuery =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      const matchesCat = category === "All" || t.category === category;
      return matchesQuery && matchesCat;
    });
  }, [tasks, query, category]);

  const value = {
    tasks,
    loading,
    CATEGORIES,
    filtered,
    query,
    setQuery,
    category,
    setCategory,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  };

  return (
    <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
  );
}
