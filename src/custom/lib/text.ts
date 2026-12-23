/** Small text helpers shared by search, lookups and rendering. No dependencies. */

const STOP = new Set(
  'a an and are as at be by can do does for from how i in into is it its me my of on or our should so that the their them then there these this to use used using was we what when where which who why will with you your'.split(
    ' ',
  ),
)

/** Words people use for the same thing; each maps to the form found in the content. */
const SYNONYMS: Record<string, string> = {
  spec: 'specification',
  specs: 'specification',
  oas: 'openapi',
  swagger: 'openapi',
  api: 'api',
  apis: 'api',
  proxies: 'proxy',
  lint: 'linting',
  linter: 'linting',
  pipeline: 'cicd',
  pipelines: 'cicd',
  ci: 'cicd',
  cd: 'cicd',
  'ci/cd': 'cicd',
  repo: 'repository',
  repos: 'repository',
  git: 'repository',
  pr: 'merge',
  mr: 'merge',
  approve: 'approval',
  approver: 'approval',
  approvals: 'approval',
  login: 'sign-in',
  signin: 'sign-in',
  logon: 'sign-in',
  sso: 'sign-in',
  oauth: 'sign-in',
  permissions: 'access',
  permission: 'access',
  grant: 'grants',
  key: 'keys',
  token: 'keys',
  tokens: 'keys',
  quota: 'limits',
  quotas: 'limits',
  'rate-limit': 'limits',
  limit: 'limits',
  audit: 'audit',
  logs: 'audit',
  mocking: 'mock',
  mocks: 'mock',
  template: 'templates',
  deploy: 'deployment',
  deploying: 'deployment',
  release: 'deployment',
  migrate: 'migration',
  migrating: 'migration',
  connector: 'connectors',
  connection: 'connectors',
  connections: 'connectors',
  agent: 'agents',
  llm: 'agents',
  ai: 'ai',
  server: 'server',
  servers: 'server',
  tool: 'tools',
  gateway: 'gateway',
  gateways: 'gateway',
  kong: 'kong',
  konnect: 'kong',
  apigee: 'apigee',
  test: 'testing',
  tests: 'testing',
  tested: 'testing',
}

/** A light stemmer: enough to match "approvals" to "approval" and "deploying" to "deploy". */
export function stem(word: string): string {
  if (word.length <= 4) return word
  for (const [suffix, keep] of [
    ['ies', 'y'],
    ['ing', ''],
    ['ed', ''],
    ['es', ''],
    ['s', ''],
  ] as const) {
    if (word.endsWith(suffix) && word.length - suffix.length >= 4) return word.slice(0, -suffix.length) + keep
  }
  return word
}

/** Lower-cased words of a text, without stop words, mapped through synonyms and stemmed. */
export function tokens(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[’']/g, '')
    .split(/[^a-z0-9/+-]+/)
    .flatMap((w) => (w.includes('/') && w !== 'ci/cd' ? w.split('/') : [w]))
    .map((w) => w.replace(/^[-+]+|[-+]+$/g, ''))
    .filter((w) => w.length > 1 && !STOP.has(w))
  return words.map((w) => stem(SYNONYMS[w] ?? w))
}

export function unique<T>(items: Iterable<T>): T[] {
  return [...new Set(items)]
}

/** Normalises an identifier or name typed by a person: "Kong Gateway Service" → "kong-gateway-service". */
export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Shortens text at a word boundary. */
export function clip(text: string, max: number): string {
  if (text.length <= max) return text
  const cut = text.slice(0, max)
  const at = cut.lastIndexOf(' ')
  return `${cut.slice(0, at > max * 0.6 ? at : max).trimEnd()}…`
}

/** Edit distance, used to suggest the closest name when a lookup misses. */
export function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i)
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0]!
    row[0] = i
    for (let j = 1; j <= b.length; j++) {
      const temp = row[j]!
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1))
      prev = temp
    }
  }
  return row[b.length]!
}

/** The closest candidates to a name, best first. */
export function closest(name: string, candidates: string[], count = 3): string[] {
  const target = slug(name)
  return candidates
    .map((c) => ({ c, d: Math.min(distance(target, slug(c)), slug(c).includes(target) ? 1 : Infinity) }))
    .sort((x, y) => x.d - y.d)
    .slice(0, count)
    .map((x) => x.c)
}
