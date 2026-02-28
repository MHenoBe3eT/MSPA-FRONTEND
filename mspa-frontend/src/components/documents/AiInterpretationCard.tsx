import { useState } from 'react'
import { ChevronDown, ChevronUp, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { RiskMarkersList } from './RiskMarkersList'
import type { AiInterpretation } from '@/types/documents'

export function AiInterpretationCard({ interpretation }: { interpretation: AiInterpretation }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 overflow-hidden">
      <Button
        variant="ghost"
        className="w-full flex items-center justify-between p-4 h-auto rounded-none hover:bg-amber-100/60"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="flex items-center gap-2 font-medium text-amber-800">
          <TriangleAlert className="w-4 h-4 shrink-0" />
          AI-интерпретация
        </span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-amber-600 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-amber-600 shrink-0" />
        )}
      </Button>

      {open && (
        <div className="px-4 pb-4 space-y-3">
          {interpretation.riskMarkers.length > 0 && (
            <RiskMarkersList markers={interpretation.riskMarkers} />
          )}
          <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
            {interpretation.interpretationText}
          </p>
          <p className="text-xs text-muted-foreground italic border-t border-amber-200 pt-3">
            {interpretation.disclaimer}
          </p>
        </div>
      )}
    </div>
  )
}
