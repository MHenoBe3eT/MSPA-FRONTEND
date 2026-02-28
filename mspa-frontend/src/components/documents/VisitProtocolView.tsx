import { Separator } from '@/components/ui/separator'
import type { VisitProtocolData } from '@/types/documents'

function Section({ label, text }: { label: string; text: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{label}</p>
      <p className="text-sm leading-relaxed whitespace-pre-wrap">{text}</p>
    </div>
  )
}

export function VisitProtocolView({ data }: { data: VisitProtocolData }) {
  const sections = [
    { label: 'Жалобы', text: data.complaints },
    { label: 'Анамнез', text: data.anamnesis },
    { label: 'Диагноз', text: data.diagnosis },
    { label: 'План лечения', text: data.treatmentPlan },
  ].filter((s): s is { label: string; text: string } => !!s.text)

  return (
    <div className="space-y-4">
      {data.narrativeText && (
        <>
          <Section label="Текст протокола" text={data.narrativeText} />
          {sections.length > 0 && <Separator />}
        </>
      )}
      {sections.map((s, i) => (
        <Section key={i} label={s.label} text={s.text} />
      ))}
    </div>
  )
}
