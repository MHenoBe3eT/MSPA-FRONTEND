import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { UploadPage } from '@/pages/UploadPage'
import { FilesListPage } from '@/pages/FilesListPage'
import { FileDetailPage } from '@/pages/FileDetailPage'
import { DocumentsListPage } from '@/pages/DocumentsListPage'
import { DocumentDetailPage } from '@/pages/DocumentDetailPage'

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/upload" replace />,
      },
      {
        path: 'upload',
        element: <UploadPage />,
      },
      {
        path: 'files',
        element: <FilesListPage />,
      },
      {
        path: 'files/:id',
        element: <FileDetailPage />,
      },
      {
        path: 'documents',
        element: <DocumentsListPage />,
      },
      {
        path: 'documents/:id',
        element: <DocumentDetailPage />,
      },
    ],
  },
])
