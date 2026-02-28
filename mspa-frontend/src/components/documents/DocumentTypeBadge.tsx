import { Badge } from '@/components/ui/badge'
import { DOCUMENT_TYPE_LABELS } from '@/lib/constants'
import type { DocumentType } from '@/types/documents'

const classMap: Record<DocumentType, string> = {
  LAB_ANALYSIS: 'bg-purple-100 text-purple-700 hover:bg-purple-100',
  VISIT_PROTOCOL: 'bg-amber-100 text-amber-700 hover:bg-amber-100',
  INSTRUMENTAL_STUDY: 'bg-cyan-100 text-cyan-700 hover:bg-cyan-100',
}

export function DocumentTypeBadge({ type }: { type: DocumentType }) {
  return (
    <Badge variant="secondary" className={classMap[type]}>
      {DOCUMENT_TYPE_LABELS[type]}
    </Badge>
  )
}
