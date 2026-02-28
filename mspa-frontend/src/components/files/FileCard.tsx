import { formatDistanceToNow } from 'date-fns'
import { ru } from 'date-fns/locale'
import { FileText, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent } from '@/components/ui/card'
import { FileStatusBadge } from './FileStatusBadge'
import { formatSize } from '@/lib/utils'
import type { UploadedFile } from '@/types/files'

export function FileCard({ file }: { file: UploadedFile }) {
  const navigate = useNavigate()

  return (
    <Card
      className="cursor-pointer active:opacity-70 transition-opacity"
      onClick={() => navigate(`/files/${file.id}`)}
    >
      <CardContent className="p-4 flex items-center gap-3">
        <div className="shrink-0 w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
          <FileText className="w-5 h-5 text-muted-foreground" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">{file.originalFileName}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {formatSize(file.sizeBytes)} ·{' '}
            {formatDistanceToNow(new Date(file.uploadedAt), { locale: ru, addSuffix: true })}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <FileStatusBadge status={file.status} />
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </CardContent>
    </Card>
  )
}
