import { createBrowserRouter, Navigate, useRouteError } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ProtectedRoute } from '@/components/auth/ProtectedRoute'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { UploadPage } from '@/pages/UploadPage'
import { FilesListPage } from '@/pages/FilesListPage'
import { FileDetailPage } from '@/pages/FileDetailPage'
import { DocumentsListPage } from '@/pages/DocumentsListPage'
import { DocumentDetailPage } from '@/pages/DocumentDetailPage'
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

function RouteErrorPage() {
  const error = useRouteError() as { status?: number }
  const is404 = error?.status === 404
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center gap-4">
      <AlertTriangle className="w-12 h-12 text-muted-foreground" />
      <h1 className="text-xl font-semibold">{is404 ? 'Страница не найдена' : 'Что-то пошло не так'}</h1>
      <p className="text-sm text-muted-foreground">
        {is404 ? 'Запрошенная страница не существует.' : 'Произошла ошибка. Попробуйте ещё раз.'}
      </p>
      <Button onClick={() => (window.location.href = '/')}>На главную</Button>
    </div>
  )
}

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
    errorElement: <RouteErrorPage />,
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
  {
    path: '*',
    element: <RouteErrorPage />,
  },
])
