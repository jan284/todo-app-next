"use client"
import { ThemeToggle } from '@/components/theme-toggle'

export function Sidebar({ children }: { children?: React.ReactNode }) {
  return (
    <aside className="w-80 shrink-0 border-r bg-card/50 backdrop-blur p-4 space-y-6">
      <div>
        <div className="text-xs uppercase text-muted-foreground">Workspace</div>
        <div className="text-lg font-semibold">My ToDo</div>
      </div>
      <div className="space-y-2">
        <div className="text-sm font-medium">Filters</div>
        {children}
      </div>
      <div className="mt-auto">
        <ThemeToggle />
      </div>
    </aside>
  )
}
