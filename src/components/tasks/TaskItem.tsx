import { Check, Pencil, Trash2, Flag } from 'lucide-react'
import type { Task } from '../../types/task'
import { Badge } from "@/components/ui/badge"

export type Actions = { edit: (task: Task) => void; put: (task: Task) => void; remove: (id: string) => void }

export function TaskItem({ task, edit, put, remove }: Actions & { task: Task }) {
  return <li className="grid grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 px-3 py-4 sm:grid-cols-[auto_1fr_auto_auto] sm:gap-x-5 sm:px-6">
    <button role="checkbox" aria-checked={task.completed} aria-label={task.title}
      className="check" onClick={() => put({ ...task, completed: !task.completed })}>
      {task.completed && <Check size={15} strokeWidth={3}/>}
    </button>
    <span className={'[overflow-wrap:anywhere] font-medium ' + (task.completed ? 'text-muted line-through' : '')}>
      {task.title}
    </span>
   <Badge
  variant={
    task.priority === "High"
      ? "destructive"
      : task.priority === "Medium"
      ? "warning"
      : "success"
  }
  className={`badge col-start-2 sm:col-auto ${task.priority}`}
>
  <Flag size={12} fill="currentColor" />
  {task.priority}
</Badge>
    <div className="col-start-3 row-start-1 flex sm:col-auto sm:row-auto">
      <button className="icon" title="Edit task" aria-label={'Edit ' + task.title} onClick={() => edit(task)}><Pencil size={16}/></button>
      <button className="icon" title="Delete task" aria-label={'Delete ' + task.title}
        onClick={() => { if (window.confirm('Delete “' + task.title + '”?')) remove(task.id) }}>
        <Trash2 size={17}/>
      </button>
    </div>
  </li>
}
