import { Component, type ErrorInfo, type ReactNode } from 'react'

interface State {
  hasError: boolean
}

export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children

    return (
      <div role="alert" className="p-10 text-center">
        <p className="mb-4">Something went wrong.</p>
        <button onClick={() => this.setState({ hasError: false })} className="border rounded px-3 py-1">
          Try again
        </button>
      </div>
    )
  }
}