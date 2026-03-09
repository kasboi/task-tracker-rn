import { useState, useEffect, useCallback } from "react"
import { Task, FilterMode } from "../types"
import { loadTasks, saveTasks } from "../utils/storage"

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState<FilterMode>("all")
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadTasks()
      .then(setTasks)
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks)
    }
  }, [tasks, isLoading])

  const addTask = useCallback((title: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      completed: false,
      createdAt: Date.now(),
    }
    setTasks((prev) => [newTask, ...prev])
  }, [])

  const toggleTask = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }, [])

  const filteredTasks =
    filter === "all"
      ? tasks
      : filter === "active"
        ? tasks.filter((t) => !t.completed)
        : tasks.filter((t) => t.completed)

  return {
    tasks: filteredTasks,
    filter,
    setFilter,
    addTask,
    toggleTask,
    isLoading,
  }
}
