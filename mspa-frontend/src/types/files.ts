export type FileStatus = 'UPLOADED' | 'PROCESSING' | 'PROCESSED' | 'ERROR'

export interface UploadedFile {
  id: string
  userId: string
  originalFileName: string
  contentType: string
  sizeBytes: number
  status: FileStatus
  uploadedAt: string
}
