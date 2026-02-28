import { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error, info.componentStack)
  }

  reset = () => this.setState({ hasError: false })

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center gap-4">
          <AlertTriangle className="w-12 h-12 text-destructive" />
          <h1 className="text-xl font-semibold">Что-то пошло не так</h1>
          <p className="text-sm text-muted-foreground max-w-xs">
            Произошла непредвиденная ошибка. Попробуйте обновить страницу.
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={this.reset}>
              Попробовать снова
            </Button>
            <Button onClick={() => (window.location.href = '/')}>На главную</Button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
