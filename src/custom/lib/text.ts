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
  // The people who use something
  audience: 'role',
  persona: 'role',
  personas: 'role',
  roles: 'role',
  // Why something is worth it
  advantage: 'benefit',
  advantages: 'benefit',
  benefits: 'benefit',
  // Setting something up
  configuring: 'configure',
  configured: 'configure',
  configures: 'configure',
  configuration: 'configure',
  configurations: 'configure',
  config: 'configure',
  installing: 'install',
  installed: 'install',
  installation: 'install',
  'set-up': 'setup',
  // Something going wrong
  errors: 'error',
  failure: 'error',
  failures: 'error',
  fail: 'error',
  fails: 'error',
  failed: 'error',
  failing: 'error',
  broken: 'error',
  // What it costs
  price: 'cost',
  prices: 'cost',
  pricing: 'cost',
  costs: 'cost',
  // Comparing
  differences: 'difference',
  differ: 'difference',
  // Guides
  tutorial: 'guide',
  tutorials: 'guide',
  howto: 'guide',
}

/**
 * A light stemmer: enough to match "approvals" to "approval", "deploying" to "deploy", and "service", "services",
 * "create", "created" and "creating" to one another (a final e goes, as it does before -ed, -es and -ing).
 */
export function stem(word: string): string {
  if (word.length <= 4) return word
  for (const [suffix, keep] of [
    ['ies', 'y'],
    ['ing', ''],
    ['ed', ''],
    ['es', ''],
    ['s', ''],
    ['e', ''],
  ] as const) {
    if (word.endsWith(suffix) && word.length - suffix.length >= 4) return word.slice(0, -suffix.length) + keep
  }
  return word
}

/** The lower-cased words of a text as people wrote them, in order: no stop words removed, nothing mapped. */
export function words(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[’']/g, '')
    .split(/[^a-z0-9/+-]+/)
    .flatMap((w) => (w.includes('/') && w !== 'ci/cd' ? w.split('/') : [w]))
    .map((w) => w.replace(/^[-+]+|[-+]+$/g, ''))
    .filter((w) => w.length > 0)
}

/** True for a word search leaves out because it carries no subject: "the", "how", "should". */
export function isStopWord(word: string): boolean {
  return STOP.has(word)
}

/** True for a word the synonym list maps to the form found in the content. */
export function hasSynonym(word: string): boolean {
  return Object.prototype.hasOwnProperty.call(SYNONYMS, word)
}

/** One written word as search indexes it: mapped through synonyms and stemmed, or nothing for a stop word. */
export function term(word: string): string | undefined {
  if (word.length <= 1 || STOP.has(word)) return undefined
  return stem(SYNONYMS[word] ?? word)
}

/** Lower-cased words of a text, without stop words, mapped through synonyms and stemmed. */
export function tokens(text: string): string[] {
  return words(text)
    .map(term)
    .filter((w): w is string => w !== undefined)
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

/**
 * Edit distance that counts swapping two neighbouring letters as one edit ("sue" and "use" are one apart), which is
 * how most typing mistakes look. Stops early and answers max + 1 once the distance must be larger than max.
 */
export function typingDistance(a: string, b: string, max = Infinity): number {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let before = Array.from({ length: b.length + 1 }, () => 0)
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j)
  let previousSmallest = 0
  for (let i = 1; i <= a.length; i++) {
    const current = [i]
    let smallest = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let d = Math.min(previous[j]! + 1, current[j - 1]! + 1, previous[j - 1]! + cost)
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, before[j - 2]! + 1)
      current.push(d)
      if (d < smallest) smallest = d
    }
    // A later row grows from this one, or from the one before it through a swap, which costs one more.
    if (smallest > max && previousSmallest >= max) return max + 1
    before = previous
    previous = current
    previousSmallest = smallest
  }
  return Math.min(previous[b.length]!, max + 1)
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
