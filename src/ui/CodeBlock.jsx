import { useEffect, useMemo, useState } from 'react'

const cx = (...parts) => parts.filter(Boolean).join(' ')

export default function CodeBlock({ code, language }) {
  const [SyntaxHighlighter, setSyntaxHighlighter] = useState(null)
  const [style, setStyle] = useState(null)

  useEffect(() => {
    let cancelled = false

    Promise.all([
      import('react-syntax-highlighter'),
      import('react-syntax-highlighter/dist/esm/styles/prism'),
    ])
      .then(([highlighterModule, stylesModule]) => {
        if (cancelled) return
        setSyntaxHighlighter(() => highlighterModule.Prism)
        setStyle(stylesModule.vscDarkPlus)
      })
      .catch(() => {})

    return () => {
      cancelled = true
    }
  }, [])

  const value = useMemo(() => (typeof code === 'string' ? code : String(code ?? '')), [code])

  if (!SyntaxHighlighter || !style) {
    return (
      <pre
        className={cx(
          'no-scrollbar overflow-auto whitespace-pre-wrap wrap-break-word',
          'rounded-xl border border-white/10 bg-black/30 p-4',
          'text-xs leading-relaxed text-white/80',
        )}
      >
        <code>{value}</code>
      </pre>
    )
  }

  return (
    <div className="no-scrollbar overflow-auto rounded-xl border border-white/10 bg-black/30 p-4">
      <SyntaxHighlighter
        language={language}
        style={style}
        wrapLongLines
        customStyle={{
          margin: 0,
          background: 'transparent',
          padding: 0,
          fontSize: '0.75rem',
          lineHeight: 1.6,
        }}
        codeTagProps={{
          style: {
            fontFamily:
              'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          },
        }}
      >
        {value}
      </SyntaxHighlighter>
    </div>
  )
}
