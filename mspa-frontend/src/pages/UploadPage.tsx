import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { FileUploadZone } from '@/components/files/FileUploadZone'
import { FileCard } from '@/components/files/FileCard'
import { Skeleton } from '@/components/ui/skeleton'
import { uploadFile, getFile } from '@/api/files'
import { useFilesStore } from '@/store/files'

export function UploadPage() {
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)
  const { fileIds, addFileId } = useFilesStore()
  const recentIds = fileIds.slice(0, 3)

  const mutation = useMutation({
    mutationFn: (file: File) => uploadFile(file, setProgress),
    onSuccess: (data) => {
      addFileId(data.id)
      toast.success('Файл загружен, идёт обработка...')
      navigate(`/files/${data.id}`)
    },
    onError: () => {
      toast.error('Ошибка загрузки файла. Попробуйте ещё раз.')
      setProgress(0)
    },
  })

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Загрузить документ</h1>

      <FileUploadZone
        onFileSelected={(file) => {
          setProgress(0)
          mutation.mutate(file)
        }}
        isUploading={mutation.isPending}
        uploadProgress={progress}
        error={mutation.isError ? 'Ошибка загрузки. Попробуйте ещё раз.' : undefined}
      />

      {recentIds.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Недавние
          </h2>
          <div className="flex flex-col gap-2">
            {recentIds.map((id) => (
              <RecentFileCard key={id} id={id} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function RecentFileCard({ id }: { id: string }) {
  const { data, isLoading } = useQuery({
    queryKey: ['file', id],
    queryFn: () => getFile(id),
  })

  if (isLoading) return <Skeleton className="h-16 rounded-lg" />
  if (!data) return null
  return <FileCard file={data} />
}
