export const priorities = ['High', 'Medium', 'Low'] as const
export type Priority = typeof priorities[number]
export type Task = { id: string; title: string; priority: Priority; completed: boolean }
export type Filter = 'All' | 'Pending' | 'Completed'
