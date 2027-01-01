import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Header } from './components/layout/Header'
import { TaskProgress } from './components/tasks/TaskProgress'
import { TaskFilters } from './components/tasks/TaskFilters'
import { TaskList } from './components/tasks/TaskList'
import { TaskForm } from './components/tasks/TaskForm'
import { useTasks } from './hooks/useTasks'
import { useTheme } from './hooks/useTheme'
import type { Filter, Task } from './types/task'
import { ElasticButton } from "@/components/ui/button"
import { DotMatrixBackground } from "@/components/ui/dot-matrix-background"

export default function App() {
  const theme = useTheme()
  const { tasks, saved, put, remove } = useTasks()
  const [filter, setFilter] = useState<Filter>('All')
  const [form, setForm] = useState<{ task: Task | null } | null>(null)
  const done = tasks.filter(t => t.completed).length
  const visible = tasks.filter(t => filter === 'All' || t.completed === (filter === 'Completed'))

 return (
  <DotMatrixBackground
    className={`min-h-screen text-ink ${theme.dark ? "dark" : ""}`}
    dotSize={2}
    spacing={12}
    backgroundColor={theme.dark ? "#181918" : "#faf9f6"}
    glowColors={[
      "rgba(249, 115, 22, 0.4)",
      "rgba(251, 146, 60, 0.3)",
      "rgba(234, 88, 12, 0.3)",
    ]}
    animationSpeed={15}
  >
    <Header {...theme}/>
    <main className="wrap grid gap-6 py-8 sm:py-11">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My tasks</h1>
       <ElasticButton onClick={() => setForm({ task: null })}>
  <Plus size={19} />
  Add task
</ElasticButton>
      </div>
      <TaskProgress done={done} total={tasks.length} />
      {!saved && <p role="alert">Browser storage unavailable. Changes will be lost on reload.</p>}
      <section aria-label="Tasks" className="min-w-0 rounded-2xl border border-line bg-panel shadow-xs">
        <TaskFilters filter={filter} change={setFilter} total={tasks.length} done={done}/>
        <TaskList tasks={visible} filter={filter} put={put} remove={remove} edit={task => setForm({ task })}/>
      </section>
    </main>
    {form && <TaskForm task={form.task} close={() => setForm(null)} submit={task => {
      put(task)
      if (!form.task && filter === 'Completed') setFilter('All')
      setForm(null)
    }}/>}
   </DotMatrixBackground>
  )
}
