"use client"
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import type { Category, FilterState, Priority, Status } from '@/types'
import { Button } from '@/components/ui/button'

const priorities: Priority[] = ['none','low','medium','high']
const statuses: Status[] = ['open','completed']

export function Filters({ value, onChange, categories }: {
  value: FilterState
  onChange: (next: FilterState) => void
  categories: Category[]
}) {
  return (
    <div className="space-y-3">
      <div>
        <div className="text-sm font-semibold">Filters</div>
        <div className="text-xs text-muted-foreground">Search and filter tasks</div>
      </div>
      <div>
        <label className="text-sm">Search</label>
        <Input placeholder="Search tasks" value={value.q} onChange={(e) => onChange({ ...value, q: e.target.value })} />
      </div>
      <div>
        <label className="text-sm">Category</label>
        <Select value={value.category} onChange={(e) => onChange({ ...value, category: e.target.value as any })}>
          <option value="all">All</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </Select>
      </div>
      <div>
        <label className="text-sm">Priority</label>
        <Select value={value.priority} onChange={(e) => onChange({ ...value, priority: e.target.value as any })}>
          <option value="all">All</option>
          {priorities.map(p => <option key={p} value={p}>{p[0].toUpperCase() + p.slice(1)}</option>)}
        </Select>
      </div>
      <div>
        <label className="text-sm">Status</label>
        <Select value={value.status} onChange={(e) => onChange({ ...value, status: e.target.value as any })}>
          <option value="all">All</option>
          {statuses.map(s => <option key={s} value={s}>{s[0].toUpperCase() + s.slice(1)}</option>)}
        </Select>
      </div>
      <Button variant="secondary" onClick={() => onChange({ q: '', category: 'all', priority: 'all', status: 'all', due: 'all' })}>Clear Filters</Button>
    </div>
  )
}
