import { cn } from '@/lib/utils'
import type { LabAnalysisData, LabIndicator } from '@/types/documents'

function parseRange(range: string): { min: number; max: number } | null {
  const match = range.match(/^(\d+[.,]?\d*)\s*[-–]\s*(\d+[.,]?\d*)$/)
  if (!match) return null
  return {
    min: parseFloat(match[1].replace(',', '.')),
    max: parseFloat(match[2].replace(',', '.')),
  }
}

function isOutOfRange(indicator: LabIndicator): boolean {
  const { value, referenceRange } = indicator
  if (!referenceRange) return false
  const num = parseFloat(value.replace(',', '.'))
  if (isNaN(num)) return false

  const range = parseRange(referenceRange)
  if (range) return num < range.min || num > range.max

  const ltMatch = referenceRange.match(/^[<≤]\s*(\d+[.,]?\d*)/)
  if (ltMatch) return num >= parseFloat(ltMatch[1].replace(',', '.'))

  const gtMatch = referenceRange.match(/^[>≥]\s*(\d+[.,]?\d*)/)
  if (gtMatch) return num <= parseFloat(gtMatch[1].replace(',', '.'))

  return false
}

export function LabAnalysisTable({ data }: { data: LabAnalysisData }) {
  return (
    <div className="overflow-x-auto -mx-4 px-4">
      <table className="w-full min-w-[480px] text-sm border-collapse">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-2 pr-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Показатель
            </th>
            <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Значение
            </th>
            <th className="text-right py-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Ед. изм.
            </th>
            <th className="text-right py-2 pl-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Норма
            </th>
          </tr>
        </thead>
        <tbody>
          {data.indicators.map((ind, i) => {
            const bad = isOutOfRange(ind)
            return (
              <tr
                key={i}
                className={cn(
                  'border-b border-border/60 last:border-0',
                  bad ? 'bg-red-50' : undefined,
                )}
              >
                <td className={cn('py-2.5 pr-3 font-medium leading-snug', bad && 'text-red-700')}>
                  {ind.name}
                  {ind.code && (
                    <span className="block text-xs text-muted-foreground font-normal">{ind.code}</span>
                  )}
                </td>
                <td className={cn('py-2.5 px-3 text-right font-mono font-semibold', bad && 'text-red-600')}>
                  {ind.value}
                </td>
                <td className="py-2.5 px-3 text-right text-muted-foreground">{ind.unit ?? '—'}</td>
                <td className="py-2.5 pl-3 text-right text-muted-foreground">{ind.referenceRange ?? '—'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
