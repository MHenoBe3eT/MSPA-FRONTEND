import type { FileStatus } from '@/types/files'
import type { DocumentType } from '@/types/documents'

export const FILE_STATUS_LABELS: Record<FileStatus, string> = {
  UPLOADED: 'Загружен',
  PROCESSING: 'Обрабатывается...',
  PROCESSED: 'Готово',
  ERROR: 'Ошибка',
}

export const DOCUMENT_TYPE_LABELS: Record<DocumentType, string> = {
  LAB_ANALYSIS: 'Анализ',
  VISIT_PROTOCOL: 'Протокол осмотра',
  INSTRUMENTAL_STUDY: 'Инструментальное исследование',
}

export const AI_DISCLAIMER =
  'Данная интерпретация предоставлена AI-системой в информационных целях и не является медицинской рекомендацией. Проконсультируйтесь с врачом.'

export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024 // 10 MB
export const ACCEPTED_TYPES = ['application/pdf', 'image/jpeg', 'image/png']
