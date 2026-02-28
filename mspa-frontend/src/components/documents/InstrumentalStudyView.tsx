import { Separator } from '@/components/ui/separator'
import type { InstrumentalStudyData } from '@/types/documents'

export function InstrumentalStudyView({ data }: { data: InstrumentalStudyData }) {
  const findings = data.findings ? Object.entries(data.findings) : []

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Описание</p>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{data.description}</p>
      </div>

      {findings.length > 0 && (
        <>
          <Separator />
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Результаты</p>
            <div className="divide-y divide-border rounded-lg border overflow-hidden">
              {findings.map(([key, value]) => (
                <div key={key} className="flex gap-3 px-3 py-2 text-sm">
                  <span className="text-muted-foreground shrink-0 w-2/5 truncate">{key}</span>
                  <span className="flex-1">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
