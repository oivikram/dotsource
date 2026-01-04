import { useEffect, useMemo, useState } from 'react'
import { getRuntimeLibrary, deriveCategories } from './runtimeCatalog.jsx'
import { fetchCustomItems, LIBRARY_CHANGED_EVENT } from './customItemsApi.js'

export function useLibrary() {
  const [customItems, setCustomItems] = useState([])

  useEffect(() => {
    let alive = true

    const refresh = async () => {
      try {
        const next = await fetchCustomItems()
        if (!alive) return
        setCustomItems(next)
      } catch {
        if (!alive) return
        setCustomItems([])
      }
    }

    refresh()

    const onChange = () => refresh()
    window.addEventListener(LIBRARY_CHANGED_EVENT, onChange)
    return () => {
      alive = false
      window.removeEventListener(LIBRARY_CHANGED_EVENT, onChange)
    }
  }, [])

  const items = useMemo(() => getRuntimeLibrary(customItems), [customItems])

  const categories = useMemo(() => deriveCategories(items), [items])

  return { items, categories }
}
