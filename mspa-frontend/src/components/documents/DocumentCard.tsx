import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { DocumentStatus, MedicalDocumentSummary } from '@/types/documents'
import { DocumentTypeBadge } from './DocumentTypeBadge'

const statusClassMap: Record<DocumentStatus, string> = {
  PROCESSING: 'bg-blue-100 text-blue-700 animate-pulse',
  PROCESSED: 'bg-green-100 text-green-700',
  ERROR: '',
}

const statusLabelMap: Record<DocumentStatus, string> = {
  PROCESSING: 'Обрабатывается...',
  PROCESSED: 'Готово',
  ERROR: 'Ошибка',
}

export function DocumentCard({ doc }: { doc: MedicalDocumentSummary }) {
  const navigate = useNavigate()

  return (
    <Card
      className="cursor-pointer active:opacity-70 transition-opacity"
      onClick={() => navigate(`/documents/${doc.id}`)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm leading-snug">{doc.title}</p>
            {doc.documentDate && (
              <p className="text-xs text-muted-foreground mt-0.5">
                {format(new Date(doc.documentDate), 'd MMMM yyyy', { locale: ru })}
              </p>
            )}
          </div>
          <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
        </div>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <DocumentTypeBadge type={doc.documentType} />
          <Badge
            variant={doc.status === 'ERROR' ? 'destructive' : 'secondary'}
            className={statusClassMap[doc.status]}
          >
            {statusLabelMap[doc.status]}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}
