import { ListChecks } from 'lucide-react'
import type { Task, Filter } from '../../types/task'
import { TaskItem, type Actions } from './TaskItem'

export function TaskList({ tasks, filter, ...actions }: Actions & { tasks: Task[]; filter: Filter }) {
  if (!tasks.length) return <div className="grid justify-items-center gap-3 p-10 text-muted">
    <ListChecks size={32}/>
    {filter === 'All' ? 'Add your first task to get started.' : 'No ' + filter.toLowerCase() + ' tasks.'}
  </div>
  return <ul className="divide-y divide-line">
    {tasks.map(task => <TaskItem key={task.id} task={task} {...actions}/>)}
  </ul>
}
