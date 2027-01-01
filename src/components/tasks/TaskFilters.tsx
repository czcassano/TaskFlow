import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Filter } from "../../types/task"

type Props = {
  filter: Filter
  change: (filter: Filter) => void
  total: number
  done: number
}

export function TaskFilters({ filter, change, total, done }: Props) {
  return (
    <Tabs
      value={filter}
      onValueChange={(value) => change(value as Filter)}
      className="p-4"
    >
      <TabsList className="bg-page text-muted">
        <TabsTrigger
          value="All"
          className="aria-selected:bg-panel aria-selected:text-ink"
        >
          All ({total})
        </TabsTrigger>

        <TabsTrigger
          value="Pending"
          className="aria-selected:bg-panel aria-selected:text-ink"
        >
          Pending ({total - done})
        </TabsTrigger>

        <TabsTrigger
          value="Completed"
          className="aria-selected:bg-panel aria-selected:text-ink"
        >
          Completed ({done})
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}
