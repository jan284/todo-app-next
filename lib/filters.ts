import type { FilterState, Task } from '@/types'

export function applyFilters(tasks: Task[], f: FilterState): Task[] {
  const now = new Date()
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
  const endOfWeek = new Date(startOfToday)
  endOfWeek.setDate(endOfWeek.getDate() + (7 - startOfToday.getDay()))

  return tasks.filter(t => {
    if (f.q && !t.title.toLowerCase().includes(f.q.toLowerCase()) && !(t.notes ?? '').toLowerCase().includes(f.q.toLowerCase())) return false
    if (f.category !== 'all' && (t.category_id ?? 'none') !== f.category) return false
    if (f.priority !== 'all' && t.priority !== f.priority) return false
    if (f.status !== 'all' && t.status !== f.status) return false
    if (f.due !== 'all') {
      const due = t.due_date ? new Date(t.due_date) : null
      if (!due) return false
      if (f.due === 'overdue' && !(due < startOfToday)) return false
      if (f.due === 'today' && !(due >= startOfToday && due < endOfToday)) return false
      if (f.due === 'this_week' && !(due >= startOfToday && due <= endOfWeek)) return false
    }
    return true
  })
}
