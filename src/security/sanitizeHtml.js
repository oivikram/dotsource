import DOMPurify from 'dompurify'

export function sanitizeHtml(html) {
  const input = typeof html === 'string' ? html : String(html ?? '')

  try {
    return DOMPurify.sanitize(input, {
      USE_PROFILES: { html: true },
      FORBID_TAGS: ['script', 'noscript', 'iframe', 'object', 'embed', 'link', 'meta', 'base'],
      FORBID_ATTR: ['style'],
      ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|[^a-z]|[a-z+.-]+(?:[^a-z+.-:]|$))/i,
      ADD_ATTR: ['class'],
      KEEP_CONTENT: false,
    })
  } catch {
    return input
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;')
  }
}
