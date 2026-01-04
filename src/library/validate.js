const isRecord = (value) => Boolean(value) && typeof value === 'object'

export function validateLibrary(list) {
  const seenIds = new Set()

  for (const [index, item] of list.entries()) {
    const at = `library[${index}]`

    if (!isRecord(item)) {
      throw new Error(`${at} must be an object`)
    }

    const requiredNonEmpty = ['id', 'title', 'category']
    for (const field of requiredNonEmpty) {
      if (typeof item[field] !== 'string' || item[field].trim().length === 0) {
        throw new Error(`${at}.${field} must be a non-empty string`)
      }
    }

    const requiredStrings = ['description', 'reactCode', 'htmlCode']
    for (const field of requiredStrings) {
      if (typeof item[field] !== 'string') {
        throw new Error(`${at}.${field} must be a string`)
      }
    }

    const hasSomeCode = item.reactCode.trim().length > 0 || item.htmlCode.trim().length > 0
    if (!hasSomeCode) {
      throw new Error(`${at} must include reactCode or htmlCode`)
    }

    if (typeof item.preview !== 'function') {
      throw new Error(`${at}.preview must be a function that returns a ReactNode`) 
    }

    if (seenIds.has(item.id)) {
      throw new Error(`${at}.id is duplicated: ${item.id}`)
    }
    seenIds.add(item.id)
  }

  return true
}
