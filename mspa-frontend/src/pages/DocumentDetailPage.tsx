import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Loader2, AlertCircle, Pencil, Trash2 } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { DocumentTypeBadge } from '@/components/documents/DocumentTypeBadge'
import { LabAnalysisTable } from '@/components/documents/LabAnalysisTable'
import { VisitProtocolView } from '@/components/documents/VisitProtocolView'
import { InstrumentalStudyView } from '@/components/documents/InstrumentalStudyView'
import { AiInterpretationCard } from '@/components/documents/AiInterpretationCard'
import { getDocument, updateDocumentType, deleteDocument } from '@/api/documents'
import { DOCUMENT_TYPE_LABELS } from '@/lib/constants'
import type { DocumentType } from '@/types/documents'

const DOC_TYPES: DocumentType[] = ['LAB_ANALYSIS', 'VISIT_PROTOCOL', 'INSTRUMENTAL_STUDY']

export function DocumentDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [changeTypeOpen, setChangeTypeOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedType, setSelectedType] = useState<DocumentType | null>(null)

  const { data: doc, isLoading, isError } = useQuery({
    queryKey: ['document', id],
    queryFn: () => getDocument(id!),
    enabled: !!id,
  })

  const changeTypeMutation = useMutation({
    mutationFn: (type: DocumentType) => updateDocumentType(id!, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['document', id] })
      queryClient.invalidateQueries({ queryKey: ['documents'] })
      setChangeTypeOpen(false)
      toast.success('Тип документа изменён')
    },
    onError: () => toast.error('Не удалось изменить тип'),
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteDocument(id!),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
      toast.success('Документ удалён')
      navigate('/documents')
    },
    onError: () => toast.error('Не удалось удалить документ'),
  })

  if (isLoading) {
    return (
      <div className="p-4 pb-8 max-w-lg mx-auto space-y-5">
        <div className="flex items-start gap-2">
          <Skeleton className="w-9 h-9 rounded-md shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-3 w-28" />
          </div>
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-28 rounded-md" />
        </div>
        <Skeleton className="h-48 w-full rounded-xl" />
        <Skeleton className="h-24 w-full rounded-xl" />
      </div>
    )
  }

  if (isError || !doc) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-40 gap-3 text-muted-foreground">
        <AlertCircle className="w-8 h-8" />
        <p>{isError ? 'Не удалось загрузить документ' : 'Документ не найден'}</p>
        <Button variant="outline" size="sm" onClick={() => navigate('/documents')}>
          К документам
        </Button>
      </div>
    )
  }

  return (
    <div className="p-4 pb-8 max-w-lg mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-start gap-2">
        <Button variant="ghost" size="icon" className="-ml-2 shrink-0" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="font-semibold text-base leading-snug">{doc.title}</h1>
          {doc.documentDate && (
            <p className="text-xs text-muted-foreground mt-0.5">
              {format(new Date(doc.documentDate), 'd MMMM yyyy', { locale: ru })}
            </p>
          )}
        </div>
      </div>

      {/* Badges + change type */}
      <div className="flex items-center gap-2 flex-wrap">
        <DocumentTypeBadge type={doc.documentType} />
        {doc.status === 'PROCESSED' && (
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5 h-7 text-xs"
            onClick={() => {
              setSelectedType(doc.documentType)
              setChangeTypeOpen(true)
            }}
          >
            <Pencil className="w-3 h-3" />
            Сменить тип
          </Button>
        )}
      </div>

      {/* PROCESSING state */}
      {doc.status === 'PROCESSING' && (
        <div className="rounded-xl border bg-muted/40 p-6 flex flex-col items-center gap-3 text-center">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          <p className="font-medium text-sm">Обрабатывается...</p>
        </div>
      )}

      {/* ERROR state */}
      {doc.status === 'ERROR' && (
        <div className="rounded-xl border border-destructive/50 bg-destructive/5 p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">Ошибка обработки документа</p>
        </div>
      )}

      {/* Structured data */}
      {doc.status === 'PROCESSED' && (
        <>
          {doc.labData && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Показатели
              </h2>
              <LabAnalysisTable data={doc.labData} />
            </section>
          )}

          {doc.visitProtocolData && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Протокол
              </h2>
              <VisitProtocolView data={doc.visitProtocolData} />
            </section>
          )}

          {doc.instrumentalStudyData && (
            <section className="space-y-3">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Исследование
              </h2>
              <InstrumentalStudyView data={doc.instrumentalStudyData} />
            </section>
          )}

          {/* AI interpretation */}
          {doc.interpretation && (
            <>
              <Separator />
              <AiInterpretationCard interpretation={doc.interpretation} />
            </>
          )}
        </>
      )}

      {/* Delete */}
      <Separator />
      <Button
        variant="destructive"
        className="w-full"
        onClick={() => setDeleteOpen(true)}
      >
        <Trash2 className="w-4 h-4 mr-2" />
        Удалить документ
      </Button>

      {/* Change type dialog */}
      <Dialog open={changeTypeOpen} onOpenChange={setChangeTypeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Сменить тип документа</DialogTitle>
            <DialogDescription className="sr-only">Выберите новый тип</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2 py-2">
            {DOC_TYPES.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors ${
                  selectedType === t
                    ? 'border-primary bg-primary/5 font-medium'
                    : 'border-border hover:bg-muted'
                }`}
              >
                {DOCUMENT_TYPE_LABELS[t]}
              </button>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setChangeTypeOpen(false)}>
              Отмена
            </Button>
            <Button
              disabled={!selectedType || selectedType === doc.documentType || changeTypeMutation.isPending}
              onClick={() => selectedType && changeTypeMutation.mutate(selectedType)}
            >
              {changeTypeMutation.isPending ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete dialog */}
      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Удалить документ?</DialogTitle>
            <DialogDescription className="sr-only">Подтверждение удаления</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Это действие необратимо. Документ и все связанные данные будут удалены.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Отмена
            </Button>
            <Button
              variant="destructive"
              disabled={deleteMutation.isPending}
              onClick={() => deleteMutation.mutate()}
            >
              {deleteMutation.isPending ? 'Удаление...' : 'Удалить'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
