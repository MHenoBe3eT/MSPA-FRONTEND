export type DocumentType = 'LAB_ANALYSIS' | 'VISIT_PROTOCOL' | 'INSTRUMENTAL_STUDY'
export type DocumentStatus = 'PROCESSING' | 'PROCESSED' | 'ERROR'

export interface MedicalDocumentSummary {
  id: string
  uploadedFileId: string
  userId: string
  documentType: DocumentType
  status: DocumentStatus
  title: string
  documentDate: string
  createdAt: string
}

export interface LabIndicator {
  name: string
  code?: string | null
  value: string
  unit?: string | null
  referenceRange?: string | null
}

export interface LabAnalysisData {
  indicators: LabIndicator[]
}

export interface VisitProtocolData {
  narrativeText: string
  complaints?: string | null
  anamnesis?: string | null
  diagnosis?: string | null
  treatmentPlan?: string | null
}

export interface InstrumentalStudyData {
  description: string
  findings?: Record<string, string> | null
}

export interface AiInterpretation {
  interpretationText: string
  riskMarkers: string[]
  disclaimer: string
  modelVersion: string
}

// Matches backend DocumentDetailsResponse
export interface MedicalDocumentDetail extends MedicalDocumentSummary {
  interpretation: AiInterpretation | null
  labData: LabAnalysisData | null
  visitProtocolData: VisitProtocolData | null
  instrumentalStudyData: InstrumentalStudyData | null
}

export interface PagedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  page: number
  size: number
}
