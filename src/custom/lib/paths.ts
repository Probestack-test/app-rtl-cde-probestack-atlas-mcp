import type { DocPage } from './types.js'

/**
 * Turns whatever a person pastes (a full address, a documentation address, a platform route with ids in it) into
 * the path and query ForgeSphere's documentation uses. The host is dropped: Atlas never needs or repeats it.
 */
export function normalizePath(input: string): { pathname: string; params: URLSearchParams } {
  let text = input.trim()
  text = text.replace(/^[a-z][a-z0-9+.-]*:\/\/[^/]+/i, '')
  const hashAt = text.indexOf('#')
  if (hashAt >= 0) text = text.slice(0, hashAt)
  const [rawPath = '/', query = ''] = text.split('?')
  let pathname = `/${rawPath}`.replace(/\/{2,}/g, '/')
  pathname = pathname.replace(/^\/docs(?=\/|$)/, '').replace(/\/$/, '') || '/'
  // Older addresses that ForgeSphere still accepts.
  pathname = pathname
    .replace(/^\/management\/cicd-automation(?=\/|$)/, '/management/cicd')
    .replace(/^\/management\/cicd\/connections(?=\/|$)/, '/management/connectors')
  const params = new URLSearchParams(query)
  const store = pathname.match(/^\/management\/cicd\/(secret-stores|secret-manager)(\/new)?$/)
  if (store) {
    pathname = `/management/connectors${store[2] ?? ''}`
    params.set('kind', 'secret-manager')
  }
  return { pathname, params }
}

/** A route pattern such as /resources/mcp/:id/requirements, matched whole. `*` matches the rest. */
export function matchPattern(pattern: string, pathname: string): boolean {
  const p = pattern.replace(/\/$/, '').split('/')
  const s = pathname.replace(/\/$/, '').split('/')
  for (let i = 0; i < p.length; i++) {
    const part = p[i]!
    if (part === '*') return true
    if (i >= s.length) return part.endsWith('?')
    if (part.startsWith(':')) {
      if (!s[i]) return false
      continue
    }
    if (part !== s[i]) return false
  }
  return p.length === s.length
}

/** The documentation page for a ForgeSphere address, resolved the way ForgeSphere's own documentation does. */
export function resolvePage(pages: DocPage[], input: string): DocPage | undefined {
  const { pathname, params } = normalizePath(input)
  const byQuery = pages.find((page) => {
    const [base, selector] = page.path.split('?')
    return (
      base === pathname &&
      !!selector &&
      [...new URLSearchParams(selector)].every(([key, value]) => params.get(key) === value)
    )
  })
  if (byQuery) return byQuery
  const exact = pages.find((page) => page.path === pathname)
  if (exact) return exact
  return pages.find((page) => page.patterns.some((pattern) => matchPattern(pattern, pathname)))
}

/** The documentation address shown to people for a page path. */
export function docsAddress(path: string): string {
  return `/docs${path === '/' ? '' : path}`
}

/** True when a path is one ForgeSphere knows: a documentation page, its platform route, or a route pattern. */
export function knownPath(routes: string[], input: string): boolean {
  const { pathname, params } = normalizePath(input)
  const query = params.toString()
  const full = query ? `${pathname}?${query}` : pathname
  return routes.some((route) => route === full || route === pathname || (route.includes(':') && matchPattern(route, pathname)))
}
