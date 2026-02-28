import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FilesStore {
  fileIds: string[]
  addFileId: (id: string) => void
}

export const useFilesStore = create<FilesStore>()(
  persist(
    (set) => ({
      fileIds: [],
      addFileId: (id) =>
        set((s) => ({ fileIds: [id, ...s.fileIds.filter((f) => f !== id)] })),
    }),
    { name: 'mspa-files' },
  ),
)
