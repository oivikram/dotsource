import { useEffect, useRef, useState } from 'react'

export default function Navbar({
  session,
  onLogin,
  onLogout,
  onToggleAdmin,
  isAdminOpen,
  searchValue,
  onSearchChange,
  searchPlaceholder,
}) {
  const [open, setOpen] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const searchRef = useRef(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      const isK = e.key?.toLowerCase?.() === 'k'
      const isMeta = e.metaKey || e.ctrlKey
      if (!isMeta || !isK) return
      e.preventDefault()
      searchRef.current?.focus?.()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await onLogin({ username, password })
      setUsername('')
      setPassword('')
      setOpen(false)
    } catch (err) {
      setError(err?.message || 'Login failed')
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5">
      <div className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-white/10 text-sm font-semibold">DS</div>
            <div className="text-sm font-semibold">DotSource</div>
          </div>

          <nav className="hidden items-center gap-5 text-sm text-white/70 md:flex">
            <a className="hover:text-white" href="#">
              Products
            </a>
            <a className="hover:text-white" href="#">
              Docs
            </a>
            <a className="hover:text-white" href="#">
              Pricing
            </a>
            <a className="hover:text-white" href="#">
              About us
            </a>
            <a className="hover:text-white" href="#">
              Blog
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-end">
          <div className="relative w-full md:w-80">
            <input
              ref={searchRef}
              value={searchValue}
              onChange={(e) => onSearchChange?.(e.target.value)}
              placeholder={searchPlaceholder || 'Search...'}
              className="h-10 w-full rounded-full border border-white/10 bg-black/20 pl-4 pr-20 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
            />
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-md border border-white/10 bg-black/20 px-2 py-1 text-[11px] text-white/60">
              Ctrl+K
            </div>
          </div>

          <div className="flex items-center gap-2">
            {session?.role === 'admin' ? (
              <button
                type="button"
                onClick={onToggleAdmin}
                className="h-9 rounded-md border border-white/15 bg-transparent px-3 text-sm font-medium text-white hover:bg-white/10"
                aria-pressed={isAdminOpen}
              >
                Admin
              </button>
            ) : null}

            {session ? (
              <div className="flex items-center gap-3">
                <div className="hidden text-sm text-white/70 sm:block">
                  {session.username}
                  {session.role === 'admin' ? <span className="text-white/50"> (admin)</span> : null}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onLogout()
                  }}
                  className="h-9 rounded-md bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(true)
                    setError('')
                  }}
                  className="h-9 rounded-md bg-white px-3 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
                  aria-expanded={open}
                >
                  Admin log in
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {!session && open ? (
        <div className="border-t border-white/10 bg-black/10 p-4">
          <form className="grid gap-3" onSubmit={submit}>
            <div className="text-sm font-semibold">
              Admin log in
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <label className="grid gap-1">
                <span className="text-sm text-white/70">Username</span>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="h-10 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                  placeholder="admin username"
                  autoComplete="username"
                />
              </label>
              <label className="grid gap-1">
                <span className="text-sm text-white/70">Password</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-10 w-full rounded-md border border-white/10 bg-black/20 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-white/30"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
              </label>
            </div>

            {error ? <div className="text-sm text-red-300">{error}</div> : null}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="h-10 rounded-md bg-white px-4 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
              >
                Sign in
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  setError('')
                }}
                className="h-10 rounded-md border border-white/15 bg-transparent px-4 text-sm font-medium text-white hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  )
}
