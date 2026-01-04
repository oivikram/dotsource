import { apiFetch } from '../api/client.js'

export const LIBRARY_CHANGED_EVENT = 'dotsource:library-changed'

const KIND_BY_CATEGORY = {
  Components: 'component',
  Blocks: 'block',
  Sections: 'section',
  Templates: 'template',
}

const CATEGORY_BY_KIND = {
  component: 'Components',
  block: 'Blocks',
  section: 'Sections',
  template: 'Templates',
}

function kindFromCategory(category) {
  return KIND_BY_CATEGORY[category] || 'component'
}

function categoryFromKind(kind) {
  return CATEGORY_BY_KIND[kind] || 'Components'
}

export function notifyLibraryChanged() {
  window.dispatchEvent(new Event(LIBRARY_CHANGED_EVENT))
}

export async function fetchCustomItems() {
  const data = await apiFetch('/api/items')
  const items = Array.isArray(data?.items) ? data.items : []

  return items
    .filter((x) => x && typeof x === 'object')
    .map((x) => ({
      id: String(x.id ?? ''),
      title: String(x.title ?? ''),
      category: categoryFromKind(String(x.kind ?? 'component')),
      description: String(x.description ?? ''),
      reactCode: String(x.reactCode ?? ''),
      htmlCode: String(x.html ?? ''),
    }))
    .filter((x) => x.id && x.title && x.category)
}

export async function upsertCustomItemApi(item) {
  const kind = kindFromCategory(item.category)

  const data = await apiFetch('/api/items', {
    method: 'POST',
    json: {
      kind,
      id: item.id,
      title: item.title,
      description: item.description,
      html: item.htmlCode,
      reactCode: item.reactCode,
    },
  })

  notifyLibraryChanged()
  return data
}

export async function deleteCustomItemApi({ category, id }) {
  const kind = kindFromCategory(category)
  await apiFetch(`/api/items/${encodeURIComponent(kind)}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  notifyLibraryChanged()
}
