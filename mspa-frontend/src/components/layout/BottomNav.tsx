import { NavLink } from 'react-router-dom'
import { Upload, Files, FileText } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/upload', label: 'Загрузить', icon: Upload },
  { to: '/files', label: 'Файлы', icon: Files },
  { to: '/documents', label: 'Документы', icon: FileText },
]

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border h-16">
      <div className="flex h-full max-w-lg mx-auto">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center justify-center gap-1 text-xs transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground',
              )
            }
          >
            <Icon className="size-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
