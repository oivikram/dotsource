export function filterLibrary(items, { category, query }) {
  const q = query.trim().toLowerCase()

  return items
    .filter((x) => x.category === category)
    .filter((x) => {
      if (!q) return true
      return (x.title + ' ' + x.description).toLowerCase().includes(q)
    })
}

export function resolveSelected(items, { category, filtered, selectedId }) {
  const byId = items.find((x) => x.id === selectedId)
  if (byId && byId.category === category) return byId
  return filtered[0] ?? items.find((x) => x.category === category) ?? items[0]
}
