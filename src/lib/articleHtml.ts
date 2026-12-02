const ALLOWED_TAGS = new Set([
  'a',
  'b',
  'blockquote',
  'br',
  'code',
  'div',
  'em',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'hr',
  'i',
  'img',
  'li',
  'ol',
  'p',
  'pre',
  'span',
  'strong',
  'table',
  'tbody',
  'td',
  'th',
  'thead',
  'tr',
  'u',
  'ul',
])

const DROP_WITH_CHILDREN = new Set([
  'button',
  'embed',
  'form',
  'iframe',
  'input',
  'link',
  'math',
  'meta',
  'object',
  'script',
  'style',
  'svg',
  'template',
])

function isSafeUrl(value: string): boolean {
  const url = value.trim()
  if (url.startsWith('/') && !url.startsWith('//')) return true
  try {
    return new URL(url).protocol === 'https:'
  } catch {
    return false
  }
}

/** Keep article formatting while removing executable markup from CMS content. */
export function sanitizeArticleHtml(html: string): string {
  if (typeof document === 'undefined' || typeof DOMParser === 'undefined') return ''

  const parsed = new DOMParser().parseFromString(html, 'text/html')
  const output = document.createElement('div')

  const appendSafe = (node: Node, parent: Node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      parent.appendChild(document.createTextNode(node.textContent || ''))
      return
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return

    const source = node as Element
    const tag = source.tagName.toLowerCase()
    if (DROP_WITH_CHILDREN.has(tag)) return
    if (!ALLOWED_TAGS.has(tag)) {
      source.childNodes.forEach((child) => appendSafe(child, parent))
      return
    }

    const clean = document.createElement(tag)
    if (tag === 'a') {
      const href = source.getAttribute('href') || ''
      if (isSafeUrl(href)) {
        clean.setAttribute('href', href)
        if (href.startsWith('https://')) {
          clean.setAttribute('target', '_blank')
          clean.setAttribute('rel', 'noopener noreferrer')
        }
      }
    }
    if (tag === 'img') {
      const src = source.getAttribute('src') || ''
      if (!isSafeUrl(src)) return
      clean.setAttribute('src', src)
      clean.setAttribute('alt', source.getAttribute('alt') || '')
      clean.setAttribute('loading', 'lazy')
    }
    source.childNodes.forEach((child) => appendSafe(child, clean))
    parent.appendChild(clean)
  }

  parsed.body.childNodes.forEach((node) => appendSafe(node, output))
  return output.innerHTML
}
