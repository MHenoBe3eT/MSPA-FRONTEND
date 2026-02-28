import type { DocumentType, MedicalDocumentDetail, MedicalDocumentSummary, PagedResponse } from '@/types/documents'
import apiClient from './client'

interface DocumentsParams {
  type?: DocumentType
  startDate?: string  // YYYY-MM-DD
  endDate?: string    // YYYY-MM-DD
  page?: number
  size?: number
}

export const getDocuments = (params?: DocumentsParams): Promise<PagedResponse<MedicalDocumentSummary>> =>
  apiClient.get<PagedResponse<MedicalDocumentSummary>>('/documents', { params }).then((r) => r.data)

export const getDocument = (id: string): Promise<MedicalDocumentDetail> =>
  apiClient.get<MedicalDocumentDetail>(`/documents/${id}`).then((r) => r.data)

export const updateDocumentType = (id: string, type: DocumentType): Promise<MedicalDocumentSummary> =>
  apiClient.patch<MedicalDocumentSummary>(`/documents/${id}`, { documentType: type }).then((r) => r.data)

export const deleteDocument = (id: string): Promise<void> =>
  apiClient.delete(`/documents/${id}`).then(() => undefined)
