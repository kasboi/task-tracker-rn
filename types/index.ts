export interface Task {
  id: string
  title: string
  completed: boolean
  createdAt: number
}

export type FilterMode = "all" | "active" | "completed"
