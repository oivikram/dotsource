import { useEffect, useMemo, useState } from 'react'
import { filterLibrary, resolveSelected } from './library/selectors.js'
import { useLibrary } from './library/useLibrary.js'
import CopyButton from './ui/CopyButton.jsx'
import AdminPanel from './ui/AdminPanel.jsx'
import Navbar from './ui/Navbar.jsx'
import { fetchAdminSession, getSession, login, logout } from './auth/session.js'
import CodeBlock from './ui/CodeBlock.jsx'
import PreviewErrorBoundary from './ui/PreviewErrorBoundary.jsx'

const cx = (...parts) => parts.filter(Boolean).join(' ')

const App = () => {
  const { items: library, categories: CATEGORIES } = useLibrary()

  const [isAdminOpen, setIsAdminOpen] = useState(false)
  const [session, setSession] = useState(() => getSession())

  useEffect(() => {
    let alive = true
    const refresh = async () => {
      const admin = await fetchAdminSession()
      if (!alive) return
      if (admin) setSession(admin)
    }
    refresh()
    return () => {
      alive = false
    }
  }, [])

  const [category, setCategory] = useState('Components')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(undefined)
  const [format, setFormat] = useState('React')

  const activeCategory = CATEGORIES.includes(category) ? category : (CATEGORIES[0] ?? category)
  const activeSelectedId = selectedId ?? library[0]?.id

  const filtered = useMemo(() => {
    return filterLibrary(library, { category: activeCategory, query })
  }, [library, activeCategory, query])

  const selected = useMemo(() => {
    return resolveSelected(library, { category: activeCategory, filtered, selectedId: activeSelectedId })
  }, [library, activeCategory, filtered, activeSelectedId])

  const code = format === 'HTML' ? selected?.htmlCode : selected?.reactCode

  const isAdmin = session?.role === 'admin'

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <div className="mx-auto w-full max-w-7xl px-4 py-6">
        <div className="flex flex-col gap-6">
          <Navbar
            session={session}
            isAdminOpen={isAdminOpen}
            onToggleAdmin={() => setIsAdminOpen((v) => !v)}
            searchValue={query}
            onSearchChange={setQuery}
            searchPlaceholder={`Search ${activeCategory.toLowerCase()}...`}
            onLogin={async (creds) => {
              const next = await login(creds)
              setSession(next)
              if (next.role !== 'admin') setIsAdminOpen(false)
            }}
            onLogout={async () => {
              await logout()
              setSession(null)
              setIsAdminOpen(false)
            }}
          />

          {isAdmin ? <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} /> : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setCategory(c)
                    setFormat('React')
                  }}
                  className={cx(
                    'h-9 rounded-md px-3 text-sm font-medium',
                    c === activeCategory ? 'bg-white text-zinc-900' : 'bg-white/10 text-white hover:bg-white/15',
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Library</div>
                <div className="text-xs text-white/60">{filtered.length}</div>
              </div>
              <div className="mt-3 grid gap-2">
                {filtered.map((item) => {
                  const active = item.id === selected?.id
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedId(item.id)}
                      className={cx(
                        'rounded-xl border px-3 py-3 text-left transition',
                        active
                          ? 'border-white/20 bg-white/10'
                          : 'border-white/10 bg-black/10 hover:border-white/15 hover:bg-white/5',
                      )}
                    >
                      <div className="text-sm font-semibold">{item.title}</div>
                      <div className="mt-1 text-xs text-white/60">{item.description}</div>
                    </button>
                  )
                })}
                {filtered.length === 0 ? (
                  <div className="rounded-xl border border-white/10 bg-black/10 p-4 text-sm text-white/70">
                    No results.
                  </div>
                ) : null}
              </div>
            </div>

            <div className="min-w-0 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <div className="text-sm font-semibold">{selected?.title}</div>
                  <div className="mt-1 text-sm text-white/70">{selected?.description}</div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center rounded-md border border-white/10 bg-black/20 p-1">
                    {['React', 'HTML'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setFormat(f)}
                        className={cx(
                          'h-8 rounded px-3 text-sm font-medium',
                          format === f ? 'bg-white text-zinc-900' : 'text-white/70 hover:text-white',
                        )}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  <CopyButton getText={() => code ?? ''} />
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs font-medium tracking-wide text-white/60">Preview</div>
                <div className="mt-4">
                  <PreviewErrorBoundary>{selected?.preview?.()}</PreviewErrorBoundary>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs font-medium tracking-wide text-white/60">Code</div>
                <div className="mt-3 max-h-[60vh]">
                  <CodeBlock code={code ?? ''} language={format === 'HTML' ? 'html' : 'jsx'} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
