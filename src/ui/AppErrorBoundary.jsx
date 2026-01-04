import React from 'react'

export default class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('App crashed:', error, info)
  }

  render() {
    if (this.state.error) {
      const message = this.state.error?.message || String(this.state.error)
      return (
        <div className="min-h-screen bg-zinc-950 text-white">
          <div className="mx-auto w-full max-w-3xl px-4 py-10">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-semibold">Something went wrong</div>
              <div className="mt-2 text-sm text-white/70">The app hit a runtime error instead of rendering.</div>
              <pre className="no-scrollbar mt-4 overflow-auto whitespace-pre-wrap wrap-break-word rounded-xl border border-white/10 bg-black/30 p-4 text-xs leading-relaxed text-white/80">
                {message}
              </pre>
              <div className="mt-4 text-xs text-white/50">
                Open DevTools Console for the full stack trace.
              </div>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
