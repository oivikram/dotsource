import { components } from './components.jsx'
import { blocks } from './blocks.jsx'
import { sections } from './sections.jsx'
import { templates } from './templates.jsx'
import { validateLibrary } from './validate.js'

export const CATEGORY_ORDER = ['Components', 'Blocks', 'Sections', 'Templates']

export const library = [...components, ...blocks, ...sections, ...templates]

const deriveCategories = (items) => {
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

export const CATEGORIES = deriveCategories(library)

if (import.meta.env.DEV) {
  validateLibrary(library)
}
