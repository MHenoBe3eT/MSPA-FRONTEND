import { useRef, useState, useCallback } from 'react'
import { Upload, FileWarning } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ACCEPTED_TYPES, MAX_FILE_SIZE_BYTES } from '@/lib/constants'

interface FileUploadZoneProps {
  onFileSelected: (file: File) => void
  isUploading: boolean
  uploadProgress: number
  error?: string
}

export function FileUploadZone({ onFileSelected, isUploading, uploadProgress, error }: FileUploadZoneProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [validationError, setValidationError] = useState<string>()

  const validateAndSelect = useCallback(
    (file: File) => {
      setValidationError(undefined)
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setValidationError('Поддерживаются только PDF, JPG и PNG')
        return
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setValidationError('Файл слишком большой. Максимум 10 МБ')
        return
      }
      onFileSelected(file)
    },
    [onFileSelected],
  )

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) validateAndSelect(file)
    },
    [validateAndSelect],
  )

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) validateAndSelect(file)
    e.target.value = ''
  }

  const displayError = error ?? validationError

  return (
    <div className="w-full">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={onInputChange}
        disabled={isUploading}
      />

      {/* Desktop drag-and-drop zone */}
      <div
        className={`hidden md:flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 transition-colors ${
          isDragging ? 'border-primary bg-primary/5' : 'border-muted-foreground/30 bg-muted/30'
        } ${isUploading ? 'opacity-50 pointer-events-none' : 'cursor-pointer hover:border-primary hover:bg-primary/5'}`}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <Upload className="w-12 h-12 text-muted-foreground mb-4" />
        <p className="text-lg font-medium">Перетащите файл сюда</p>
        <p className="text-sm text-muted-foreground mt-1">или нажмите для выбора</p>
        <p className="text-xs text-muted-foreground mt-3">PDF, JPG, PNG · до 10 МБ</p>
      </div>

      {/* Mobile upload button */}
      <div className="md:hidden flex flex-col gap-3">
        <Button
          size="lg"
          className="w-full h-14 text-base"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
        >
          <Upload className="w-5 h-5 mr-2" />
          Загрузить документ
        </Button>
        <p className="text-xs text-center text-muted-foreground">PDF, JPG, PNG · до 10 МБ</p>
      </div>

      {/* Progress bar */}
      {isUploading && (
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-muted-foreground">Загрузка...</span>
            <span className="font-medium">{uploadProgress}%</span>
          </div>
          <Progress value={uploadProgress} />
        </div>
      )}

      {/* Validation / server error */}
      {displayError && !isUploading && (
        <div className="mt-3 flex items-center gap-2 text-sm text-destructive">
          <FileWarning className="w-4 h-4 shrink-0" />
          <span>{displayError}</span>
        </div>
      )}
    </div>
  )
}
