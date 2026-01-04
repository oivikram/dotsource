import { useEffect, useState } from 'react'
import { deleteCustomItemApi, fetchCustomItems, LIBRARY_CHANGED_EVENT, upsertCustomItemApi } from '../library/customItemsApi.js'
import { sanitizeHtml } from '../security/sanitizeHtml.js'

const cx = (...parts) => parts.filter(Boolean).join(' ')

const emptyDraft = {
  id: '',
  title: '',
  category: 'Components',
  description: '',
  reactCode: '',
  htmlCode: '',
}

const CATEGORY_OPTIONS = ['Components', 'Blocks', 'Sections', 'Templates']

export default function AdminPanel({ isOpen, onClose }) {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const [draft, setDraft] = useState(emptyDraft)

  const [items, setItems] = useState([])

  useEffect(() => {
    let alive = true

    const refresh = async () => {
      try {
        setLoading(true)
        const next = await fetchCustomItems()
        if (!alive) return
        setItems(next)
      } catch {
        if (!alive) return
        setItems([])
      }

      if (!alive) return
      setLoading(false)
    }

    refresh()

    const onChange = () => refresh()
    window.addEventListener(LIBRARY_CHANGED_EVENT, onChange)
    return () => {
      alive = false
      window.removeEventListener(LIBRARY_CHANGED_EVENT, onChange)
    }
  }, [])

  const onClosePanel = () => {
    setDraft(emptyDraft)
    setError('')
    onClose?.()
  }

  const onSave = async (e) => {
    e.preventDefault()
    setError('')

    const id = draft.id.trim()
    const title = draft.title.trim()
    const category = draft.category.trim()

    if (!id || !title || !category) {
      setError('id, title, and category are required')
      return
    }

    const htmlCode = draft.htmlCode
    if (htmlCode.trim().length === 0) {
      setError('HTML code is required')
      return
    }

    const sanitizedHtml = sanitizeHtml(htmlCode)

    try {
      await upsertCustomItemApi({
        id,
        title,
        category,
        description: draft.description.trim(),
        reactCode: String(draft.reactCode ?? ''),
        htmlCode: sanitizedHtml,
      })
      setDraft(emptyDraft)
    } catch (err) {
      setError(err?.message || 'Save failed')
    }
  }

  if (!isOpen) return null

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Admin</div>
          <div className="mt-1 text-sm text-white/70">Add custom items (stored in this browser).</div>
        </div>
        <button
          onClick={onClosePanel}
          className="h-9 rounded-md border border-white/15 bg-transparent px-3 text-sm font-medium text-white hover:bg-white/10"
        >
          Close
        </button>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">Your items</div>
              <div className="text-xs text-white/60">{items.length}</div>
            </div>
            <div className="mt-3 grid gap-2">
              {loading ? (
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">Loading…</div>
              ) : null}
              {items.map((item) => (
                <div key={item.id} className="rounded-xl border border-white/10 bg-black/20 px-3 py-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">{item.title}</div>
                      <div className="mt-1 text-xs text-white/60">{item.category}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        className="h-8 rounded-md bg-white px-3 text-xs font-medium text-zinc-900 hover:bg-zinc-100"
                        onClick={() => {
                          setDraft(item)
                          setError('')
                        }}
                        type="button"
                      >
                        Edit
                      </button>
                      <button
                        className="h-8 rounded-md border border-white/15 bg-transparent px-3 text-xs font-medium text-white hover:bg-white/10"
                        onClick={async () => {
                          try {
                            await deleteCustomItemApi({ category: item.category, id: item.id })
                          } catch (err) {
                            setError(err?.message || 'Delete failed')
                          }
                        }}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  {item.description ? <div className="mt-2 text-xs text-white/60">{item.description}</div> : null}
                </div>
              ))}

              {items.length === 0 ? (
                <div className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-white/70">No custom items yet.</div>
              ) : null}
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-white/10 bg-black/10 p-4">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold">{draft.id ? 'Edit item' : 'Add item'}</div>
              {draft.id ? (
                <button
                  className="text-sm text-white/70 hover:text-white"
                  onClick={() => {
                    setDraft(emptyDraft)
                    setError('')
                  }}
                  type="button"
                >
                  New
                </button>
              ) : null}
            </div>

            <form className="mt-4 grid gap-4" onSubmit={onSave}>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="grid gap-1">
                  <span className="text-sm text-white/70">id *</span>
                  <input
                    value={draft.id}
                    onChange={(e) => setDraft((d) => ({ ...d, id: e.target.value }))}
                    className="h-10 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                    placeholder="unique-id"
                  />
                </label>
                <label className="grid gap-1">
                  <span className="text-sm text-white/70">category *</span>
                  <div className="relative">
                    <select
                      value={draft.category}
                      onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value }))}
                      style={{ colorScheme: 'dark' }}
                      className="h-10 w-full cursor-pointer appearance-none rounded-md border border-white/10 bg-zinc-950 px-3 pr-10 text-sm text-white/90 outline-none transition hover:bg-zinc-900 focus:ring-2 focus:ring-white/30"
                    >
                      {[
                        ...CATEGORY_OPTIONS,
                        ...(draft.category && !CATEGORY_OPTIONS.includes(draft.category) ? [draft.category] : []),
                      ].map((c) => (
                        <option key={c} value={c} className="bg-zinc-950 text-white">
                          {c}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white/60">
                      ▾
                    </div>
                  </div>
                </label>
              </div>

              <label className="grid gap-1">
                <span className="text-sm text-white/70">title *</span>
                <input
                  value={draft.title}
                  onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
                  className="h-10 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                  placeholder="My new component"
                />
              </label>

              <label className="grid gap-1">
                <span className="text-sm text-white/70">description</span>
                <input
                  value={draft.description}
                  onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
                  className="h-10 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                  placeholder="Short summary shown in the list"
                />
              </label>

              <label className="grid gap-1">
                <span className="text-sm text-white/70">HTML code *</span>
                <textarea
                  value={draft.htmlCode}
                  onChange={(e) => setDraft((d) => ({ ...d, htmlCode: e.target.value }))}
                  className="min-h-28 w-full rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                  placeholder="<div class='...'>..."
                />
              </label>

              <label className="grid gap-1">
                <span className="text-sm text-white/70">React code (optional)</span>
                <textarea
                  value={draft.reactCode}
                  onChange={(e) => setDraft((d) => ({ ...d, reactCode: e.target.value }))}
                  className="min-h-28 w-full rounded-md border border-white/10 bg-black/20 px-3 py-2 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                  placeholder="export function MyComponent() { ... }"
                />
                <div className="text-xs text-white/50">Preview uses HTML. React code is stored for copying.</div>
              </label>

              {error ? <div className="text-sm text-red-300">{error}</div> : null}

              <div className="flex items-center gap-3">
                <button type="submit" className="h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100">
                  Save item
                </button>
                <div className="text-xs text-white/50">Saved items appear instantly in your library list.</div>
              </div>
            </form>

            {draft.htmlCode ? (
              <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs font-medium tracking-wide text-white/60">Preview</div>
                <div
                  className={cx('mt-4 rounded-xl border border-white/10 bg-white/5 p-4')}
                  dangerouslySetInnerHTML={{ __html: sanitizeHtml(draft.htmlCode) }}
                />
              </div>
            ) : null}
          </div>
        </div>
    </div>
  )
}
