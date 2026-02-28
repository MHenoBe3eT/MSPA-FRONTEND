import type { UploadedFile } from '@/types/files'
import apiClient from './client'

export const uploadFile = (file: File, onProgress?: (pct: number) => void): Promise<UploadedFile> => {
  const formData = new FormData()
  formData.append('file', file)
  return apiClient
    .post<UploadedFile>('/uploaded-files', formData, {
      onUploadProgress: (e) => {
        if (onProgress && e.total) {
          onProgress(Math.round((e.loaded * 100) / e.total))
        }
      },
    })
    .then((r) => r.data)
}

export const getFile = (id: string): Promise<UploadedFile> =>
  apiClient.get<UploadedFile>(`/uploaded-files/${id}`).then((r) => r.data)

export const downloadFile = async (id: string, fileName: string): Promise<void> => {
  const response = await apiClient.get(`/uploaded-files/${id}/download`, { responseType: 'blob' })
  const url = URL.createObjectURL(response.data)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.click()
  URL.revokeObjectURL(url)
}
