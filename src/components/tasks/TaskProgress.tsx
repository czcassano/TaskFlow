
import { Progress } from "@/components/ui/progress"

export function TaskProgress({ done, total }: { done: number; total: number }) {
  const percent = total ? Math.round(done / total * 100) : 0
  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{done} of {total} tasks completed</span>
        <span className="text-muted">{percent}%</span>
      </div>
      <Progress value={percent} showValue={false} aria-label="Task completion"
        className="h-2 bg-line" indicatorClassName="bg-accent" />
    </div>
  )
}
