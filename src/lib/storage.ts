import { priorities, type Task } from '../types/task'

const examples: Task[] = [
  { id: '1', title: 'Review the homepage designs', priority: 'High', completed: false },
  { id: '2', title: 'Schedule a team check-in', priority: 'Medium', completed: false },
  { id: '3', title: 'Pick up groceries', priority: 'Low', completed: false },
  { id: '4', title: 'Send weekly project update', priority: 'High', completed: true },
  { id: '5', title: 'Plan the weekend hike', priority: 'Medium', completed: true },
]

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem('taskflow.tasks')
    if (raw === null) return examples
    const list = JSON.parse(raw)
    if (Array.isArray(list) && list.every(t => t && typeof t.id === 'string' &&
      typeof t.title === 'string' && typeof t.completed === 'boolean' &&
      priorities.includes(t.priority))) return list
  } catch { /* Storage may be disabled. */ }
  return []
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
    return true
  } catch {
    return false
  }
}
