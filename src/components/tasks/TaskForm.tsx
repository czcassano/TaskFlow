import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { priorities, type Task } from '../../types/task'

type Props = { task: Task | null; close: () => void; submit: (task: Task) => void }

export function TaskForm({ task, close, submit }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const [title, setTitle] = useState(task?.title ?? '')
  const action = task ? 'Edit task' : 'Add task'
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} onCancel={close} aria-labelledby="form-title"
    className="m-auto w-[min(92%,420px)] rounded-2xl bg-panel p-6 text-ink shadow-xl backdrop:bg-black/40">
    <form className="grid gap-5" onSubmit={e => {
      e.preventDefault()
      const value = new FormData(e.currentTarget).get('priority')
      const priority = priorities.find(p => p === value) ?? 'Medium'
      if (title.trim()) submit({
        id: task?.id ?? crypto.randomUUID(), title: title.trim(), priority, completed: task?.completed ?? false,
      })
    }}>
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold" id="form-title">{action}</h2>
        <button type="button" className="icon" aria-label="Close" onClick={close}><X size={18}/></button>
      </div>
      <label>Task title
        <input autoFocus required maxLength={200} placeholder="What needs doing?" value={title}
          onChange={e => setTitle(e.target.value)}/>
      </label>
      <label>Priority
        <select name="priority" defaultValue={task?.priority ?? 'Medium'}>
          {priorities.map(p => <option key={p}>{p}</option>)}
        </select>
      </label>
      <div className="flex justify-end gap-4">
        <button type="button" onClick={close}>Cancel</button>
        <button className="primary" disabled={!title.trim()}>{task ? 'Save changes' : action}</button>
      </div>
    </form>
  </dialog>
}
