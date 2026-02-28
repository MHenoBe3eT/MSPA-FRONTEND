import { Badge } from '@/components/ui/badge'

export function RiskMarkersList({ markers }: { markers: string[] }) {
  if (markers.length === 0) return null
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Риск-маркеры</p>
      <div className="flex flex-wrap gap-2">
        {markers.map((m, i) => (
          <Badge key={i} variant="destructive" className="text-xs">
            {m}
          </Badge>
        ))}
      </div>
    </div>
  )
}
