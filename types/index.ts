export type Priority = 'none' | 'low' | 'medium' | 'high'
export type Status = 'open' | 'completed'

export interface Category {
  id: string
  name: string
  created_at?: string
}

export interface Task {
  id: string
  title: string
  notes?: string | null
  due_date?: string | null
  priority: Priority
  status: Status
  category_id?: string | null
  created_at?: string
}
