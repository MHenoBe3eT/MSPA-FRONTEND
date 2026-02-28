import { Badge } from '@/components/ui/badge'
import { FILE_STATUS_LABELS } from '@/lib/constants'
import type { FileStatus } from '@/types/files'

const classMap: Record<FileStatus, string> = {
  UPLOADED: 'bg-gray-100 text-gray-700 hover:bg-gray-100',
  PROCESSING: 'bg-blue-100 text-blue-700 hover:bg-blue-100 animate-pulse',
  PROCESSED: 'bg-green-100 text-green-700 hover:bg-green-100',
  ERROR: '',
}

export function FileStatusBadge({ status }: { status: FileStatus }) {
  return (
    <Badge variant={status === 'ERROR' ? 'destructive' : 'secondary'} className={classMap[status]}>
      {FILE_STATUS_LABELS[status]}
    </Badge>
  )
}
