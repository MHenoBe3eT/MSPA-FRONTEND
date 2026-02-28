import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { FileText, AlertCircle, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { DocumentCard } from '@/components/documents/DocumentCard'
import { getDocuments } from '@/api/documents'
import { DOCUMENT_TYPE_LABELS } from '@/lib/constants'
import type { DocumentType } from '@/types/documents'

const TYPE_OPTIONS: Array<{ value: DocumentType | ''; label: string }> = [
  { value: '', label: 'Все' },
  { value: 'LAB_ANALYSIS', label: DOCUMENT_TYPE_LABELS.LAB_ANALYSIS },
  { value: 'VISIT_PROTOCOL', label: DOCUMENT_TYPE_LABELS.VISIT_PROTOCOL },
  { value: 'INSTRUMENTAL_STUDY', label: DOCUMENT_TYPE_LABELS.INSTRUMENTAL_STUDY },
]

const PAGE_SIZE = 20

export function DocumentsListPage() {
  const navigate = useNavigate()
  const [type, setType] = useState<DocumentType | ''>('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [page, setPage] = useState(0)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['documents', { type, startDate, endDate, page }],
    queryFn: () =>
      getDocuments({
        type: type || undefined,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
        page,
        size: PAGE_SIZE,
      }),
  })

  const handleTypeChange = (v: DocumentType | '') => {
    setType(v)
    setPage(0)
  }

  const handleDateChange = (field: 'start' | 'end', value: string) => {
    if (field === 'start') setStartDate(value)
    else setEndDate(value)
    setPage(0)
  }

  return (
    <div className="p-4 max-w-lg mx-auto space-y-4">
      <h1 className="text-2xl font-semibold">Документы</h1>

      {/* Type filter */}
      <div className="flex gap-2 flex-wrap">
        {TYPE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleTypeChange(opt.value as DocumentType | '')}
            className={`px-4 py-2.5 min-h-[44px] rounded-full text-sm font-medium border transition-colors ${
              type === opt.value
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-background text-foreground border-border hover:bg-muted'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Date filters */}
      <div className="flex gap-2 items-center">
        <input
          type="date"
          value={startDate}
          onChange={(e) => handleDateChange('start', e.target.value)}
          className="flex-1 h-11 rounded-md border border-input bg-background px-3 text-sm text-foreground"
        />
        <span className="text-muted-foreground text-sm shrink-0">—</span>
        <input
          type="date"
          value={endDate}
          onChange={(e) => handleDateChange('end', e.target.value)}
          className="flex-1 h-11 rounded-md border border-input bg-background px-3 text-sm text-foreground"
        />
        {(startDate || endDate) && (
          <button
            onClick={() => { setStartDate(''); setEndDate(''); setPage(0) }}
            className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground"
            aria-label="Сбросить даты"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* List */}
      {isLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
        </div>
      ) : isError ? (
        <div className="flex flex-col items-center gap-3 py-12 text-muted-foreground">
          <AlertCircle className="w-10 h-10" />
          <p className="text-sm">Не удалось загрузить документы</p>
        </div>
      ) : !data || data.content.length === 0 ? (
        <EmptyState onUpload={() => navigate('/upload')} />
      ) : (
        <>
          <div className="space-y-2">
            {data.content.map((doc) => (
              <DocumentCard key={doc.id} doc={doc} />
            ))}
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <div className="flex items-center justify-between pt-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
              >
                Назад
              </Button>
              <span className="text-xs text-muted-foreground">
                {page + 1} / {data.totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={page + 1 >= data.totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                Далее
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function EmptyState({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="text-center py-16">
      <FileText className="w-14 h-14 mx-auto mb-4 text-muted-foreground opacity-40" />
      <p className="font-medium text-lg">Нет документов</p>
      <p className="text-sm text-muted-foreground mt-1 mb-6">Загрузите медицинский документ</p>
      <Button onClick={onUpload}>Загрузить</Button>
    </div>
  )
}
