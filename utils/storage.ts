import AsyncStorage from "@react-native-async-storage/async-storage"
import { Task } from "../types"

const KEY = "@tasks"

export const loadTasks = async (): Promise<Task[]> => {
  const raw = await AsyncStorage.getItem(KEY)
  return raw ? JSON.parse(raw) : []
}

export const saveTasks = async (tasks: Task[]): Promise<void> => {
  await AsyncStorage.setItem(KEY, JSON.stringify(tasks))
}
