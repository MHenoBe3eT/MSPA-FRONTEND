import { useQuery } from '@tanstack/react-query'
import { FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { FileCard } from '@/components/files/FileCard'
import { getFile } from '@/api/files'
import { useFilesStore } from '@/store/files'

export function FilesListPage() {
  const { fileIds } = useFilesStore()
  const navigate = useNavigate()

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Мои файлы</h1>

      {fileIds.length === 0 ? (
        <EmptyState onUpload={() => navigate('/upload')} />
      ) : (
        <div className="flex flex-col gap-2">
          {fileIds.map((id) => (
            <FileItem key={id} id={id} />
          ))}
        </div>
      )}
    </div>
  )
}

function FileItem({ id }: { id: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['file', id],
    queryFn: () => getFile(id),
  })

  if (isLoading) return <Skeleton className="h-16 rounded-lg" />
  if (!data) return null
  return <FileCard file={data} />
}

function EmptyState({ onUpload }: { onUpload: () => void }) {
  return (
    <div className="text-center py-16">
      <FileText className="w-14 h-14 mx-auto mb-4 text-muted-foreground opacity-40" />
      <p className="font-medium text-lg">Нет загруженных файлов</p>
      <p className="text-sm text-muted-foreground mt-1 mb-6">Загрузите первый документ</p>
      <Button onClick={onUpload}>Загрузить документ</Button>
    </div>
  )
}
