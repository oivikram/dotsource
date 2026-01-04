import React from 'react'

export default class PreviewErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, info) {
    console.error('Preview crashed:', error, info)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="rounded-xl border border-white/10 bg-black/20 p-4">
          <div className="text-sm font-semibold">Preview failed to render</div>
          <div className="mt-1 text-sm text-white/70">This item has a runtime error. Try another item.</div>
        </div>
      )
    }

    return this.props.children
  }
}
