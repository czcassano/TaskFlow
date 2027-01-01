import { useState } from 'react'
import { loadTasks, save } from '../lib/storage'
import type { Task } from '../types/task'

export function useTasks() {
  const [tasks, setTasks] = useState(loadTasks)
  const [saved, setSaved] = useState(true)

  function update(next: Task[]) {
    setTasks(next)
    setSaved(save('taskflow.tasks', JSON.stringify(next)))
  }

  function put(task: Task) {
    update(tasks.some(t => t.id === task.id)
      ? tasks.map(t => t.id === task.id ? task : t)
      : [task, ...tasks])
  }

  return { tasks, saved, put, remove: (id: string) => update(tasks.filter(t => t.id !== id)) }
}
