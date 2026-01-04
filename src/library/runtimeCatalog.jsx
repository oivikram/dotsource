import { library as staticLibrary } from './catalog.js'
import { validateLibrary } from './validate.js'
import { sanitizeHtml } from '../security/sanitizeHtml.js'

const CATEGORY_ORDER = ['Components', 'Blocks', 'Sections', 'Templates']

export const deriveCategories = (items) => {
  const unique = []
  const seen = new Set()

  for (const item of items) {
    if (!item?.category || typeof item.category !== 'string') continue
    if (seen.has(item.category)) continue
    seen.add(item.category)
    unique.push(item.category)
  }

  const inOrder = CATEGORY_ORDER.filter((c) => seen.has(c))
  const extras = unique.filter((c) => !CATEGORY_ORDER.includes(c))
  return [...inOrder, ...extras]
}

const hydrateCustomItem = (raw) => ({
  ...raw,
  preview: () => (
    <div
      className="rounded-xl border border-white/10 bg-white/5 p-4"
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(raw.htmlCode) }}
    />
  ),
})

export function getRuntimeLibrary(customItems = []) {
  const custom = (Array.isArray(customItems) ? customItems : []).map(hydrateCustomItem)
  const combined = [...custom, ...staticLibrary]

  if (import.meta.env.DEV) {
    validateLibrary(combined)
  }

  return combined
}
