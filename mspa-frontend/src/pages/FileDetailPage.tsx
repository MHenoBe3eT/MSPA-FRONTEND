import { useQuery } from '@tanstack/react-query'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download, AlertCircle, Loader2, FileText } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { FileStatusBadge } from '@/components/files/FileStatusBadge'
import { DocumentCard } from '@/components/documents/DocumentCard'
import { getFile, downloadFile } from '@/api/files'
import { getDocuments } from '@/api/documents'
import { formatSize } from '@/lib/utils'

export function FileDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const { data: file, isLoading: fileLoading, isError: fileError } = useQuery({
    queryKey: ['file', id],
    queryFn: () => getFile(id!),
    refetchInterval: (query) => {
      const status = query.state.data?.status
      return status === 'PROCESSING' || status === 'UPLOADED' ? 3000 : false
    },
    enabled: !!id,
  })

  const { data: documents } = useQuery({
    queryKey: ['documents', 'byFile', id],
    queryFn: () => getDocuments({ size: 100 }),
    select: (data) => data.content.filter((d) => d.uploadedFileId === id),
    enabled: file?.status === 'PROCESSED',
  })

  const handleDownload = async () => {
    if (!file) return
    try {
      await downloadFile(file.id, file.originalFileName)
    } catch {
      toast.error('Не удалось скачать файл')
    }
  }

  if (fileLoading) {
    return (
      <div className="p-4 space-y-4">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-20 w-full" />
      </div>
    )
  }

  if (fileError || !file) {
    return (
      <div className="p-4 flex flex-col items-center justify-center min-h-40 gap-3 text-muted-foreground">
        <AlertCircle className="w-8 h-8" />
        <p>{fileError ? 'Не удалось загрузить файл' : 'Файл не найден'}</p>
        <Button variant="outline" size="sm" onClick={() => navigate('/files')}>
          К списку файлов
        </Button>
      </div>
    )
  }

  return (
    <div className="p-4 pb-6 space-y-4 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="-ml-2" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <div className="flex-1 min-w-0">
          <h1 className="font-semibold text-base truncate">{file.originalFileName}</h1>
          <p className="text-xs text-muted-foreground">
            {formatSize(file.sizeBytes)} ·{' '}
            {format(new Date(file.uploadedAt), 'd MMMM yyyy, HH:mm', { locale: ru })}
          </p>
        </div>
      </div>

      {/* Status badge */}
      <div className="flex items-center gap-3">
        <FileStatusBadge status={file.status} />
        <Button variant="outline" size="sm" onClick={handleDownload} className="gap-1.5">
          <Download className="w-4 h-4" />
          Скачать
        </Button>
      </div>

      {/* Status-specific content */}
      {(file.status === 'UPLOADED' || file.status === 'PROCESSING') && (
        <div className="rounded-xl border bg-muted/40 p-6 flex flex-col items-center gap-3 text-center">
          <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
          <div>
            <p className="font-medium text-sm">Идёт обработка</p>
            <p className="text-xs text-muted-foreground mt-1">
              AI анализирует документ. Это может занять несколько минут.
            </p>
          </div>
        </div>
      )}

      {file.status === 'ERROR' && (
        <div className="rounded-xl border border-destructive/50 bg-destructive/5 p-4 flex gap-3">
          <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-sm text-destructive">Ошибка обработки</p>
            <p className="text-xs text-muted-foreground mt-1">
              Не удалось обработать файл. Удалите его и загрузите повторно.
            </p>
          </div>
        </div>
      )}

      {file.status === 'PROCESSED' && (
        <div className="space-y-3">
          <h2 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            Документы
          </h2>

          {!documents ? (
            <div className="space-y-2">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : documents.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-8 text-muted-foreground">
              <FileText className="w-8 h-8" />
              <p className="text-sm">Документы не найдены</p>
            </div>
          ) : (
            <div className="space-y-2">
              {documents.map((doc) => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
