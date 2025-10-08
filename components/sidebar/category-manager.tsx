"use client"
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import type { Category } from '@/types'
import { createCategory, deleteCategory, renameCategory } from '@/lib/repo/categories'
import { Pencil, Trash2, Check } from 'lucide-react'

export function CategoryManager({ categories, onMutate }: {
  categories: Category[]
  onMutate: () => void
}) {
  const [name, setName] = useState('')
  const [editing, setEditing] = useState<string | null>(null)
  const [editName, setEditName] = useState('')

  async function add() {
    if (!name.trim()) return
    await createCategory(name.trim())
    setName('')
    onMutate()
  }

  async function rename(id: string) {
    if (!editName.trim()) return setEditing(null)
    await renameCategory(id, editName.trim())
    setEditing(null)
    onMutate()
  }

  return (
    <div className="space-y-3">
      <div>
        <div className="text-sm font-semibold">Categories</div>
        <div className="text-xs text-muted-foreground">Create and manage categories</div>
      </div>
      <div className="space-y-2">
        {categories.map(c => (
          <div key={c.id} className="flex items-center justify-between gap-2">
            {editing === c.id ? (
              <div className="flex-1 flex gap-2">
                <Input value={editName} onChange={(e) => setEditName(e.target.value)} />
                <Button size="icon" variant="secondary" onClick={() => rename(c.id)} aria-label="Save"><Check className="h-4 w-4" /></Button>
              </div>
            ) : (
              <div className="flex-1 truncate">{c.name}</div>
            )}
            {editing !== c.id && (
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" aria-label="Rename" onClick={() => { setEditing(c.id); setEditName(c.name) }}><Pencil className="h-4 w-4" /></Button>
                <Button size="icon" variant="ghost" aria-label="Delete" onClick={async () => { await deleteCategory(c.id); onMutate() }}><Trash2 className="h-4 w-4" /></Button>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <div className="text-sm">New Category</div>
        <Input placeholder="Category name" value={name} onChange={(e) => setName(e.target.value)} />
        <Button onClick={add}>Add Category</Button>
      </div>
    </div>
  )
}
