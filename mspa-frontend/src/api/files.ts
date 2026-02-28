import type { UploadedFile } from '@/types/files'
import apiClient from './client'

export const uploadFile = (file: File, onProgress?: (pct: number) => void): Promise<UploadedFile> =>
  apiClient
    .post<UploadedFile>(
      '/uploaded-files',
      { file },
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          if (onProgress && e.total) {
            onProgress(Math.round((e.loaded * 100) / e.total))
          }
        },
      },
    )
    .then((r) => r.data)

export const getFile = (id: string): Promise<UploadedFile> =>
  apiClient.get<UploadedFile>(`/uploaded-files/${id}`).then((r) => r.data)

export const getFileDownloadUrl = (id: string): string =>
  `${import.meta.env.VITE_API_BASE_URL ?? '/api'}/uploaded-files/${id}/download`
