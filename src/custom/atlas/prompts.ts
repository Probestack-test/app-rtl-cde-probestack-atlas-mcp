import type { Knowledge } from '../lib/knowledge.js'
import { topicMarkdown } from '../lib/render.js'
import { allows, type Level } from '../lib/types.js'
import { AtlasError, type Content } from './content.js'

/**
 * What every prompt of Atlas says. Names, titles, descriptions and arguments are declared in the MCP definition
 * (forgesphere/atlas.mcp.yaml); the values offered for an argument come from here, and the build writes them into the
 * definition. A prompt of the signed-in edition is never built by a public deployment.
 */

export interface PromptArg {
  name: string
  required?: boolean
  /** Values offered by completion/complete. */
  values?: (kb: Knowledge) => string[]
}

export interface PromptDef {
  name: string
  level: Level
  arguments: PromptArg[]
  build(kb: Knowledge, args: Record<string, string>): { description: string; messages: { role: 'user' | 'assistant'; content: Content }[] }
}

/** A topic as an embedded resource: the model reads it, and the client can show where it came from. */
function embed(kb: Knowledge, id: string): Content[] {
  const t = kb.topic(id)
  if (!t) return []
  return [{ type: 'resource', resource: { uri: `atlas://topics/${t.id}`, mimeType: 'text/markdown', text: topicMarkdown(t, kb.related(t.related).map((r) => ({ id: r.id, title: r.title }))) } }]
}

const user = (content: Content) => ({ role: 'user' as const, content })
const say = (text: string) => user({ type: 'text', text })

const resourceTypeValues = (kb: Knowledge) => kb.pack.resourceTypes.map((r) => r.id)

const RULES =
  'Use only the material provided and the ProbeStack Atlas tools. Do not guess at features. Use the product names as written, and point to ForgeSphere pages by their path.'

const prompts: PromptDef[] = [
  {
    name: 'explain-forgesphere',
    level: 'public',
    arguments: [{ name: 'role', values: () => ['developer', 'architect', 'platform team', 'security', 'product owner', 'manager'] }],
    build: (kb, a) => ({
      description: 'Introduce ForgeSphere to a new team member',
      messages: [
        say(
          `Explain ForgeSphere to a new team member${a.role ? ` who works as a ${a.role}` : ''}. Cover what it is, why it exists, the problems it solves for them, the main modules and the lifecycle a resource goes through, and the first three things they should do. Keep it to one page. ${RULES}`,
        ),
        ...['forgesphere-overview', 'forgesphere-problems', 'forgesphere-modules', 'api-lifecycle', 'getting-started'].flatMap((id) => embed(kb, id)).map(user),
      ],
    }),
  },
  {
    name: 'explain-mcp-access-to-security-reviewer',
    level: 'public',
    arguments: [{ name: 'concern' }],
    build: (kb, a) => ({
      description: 'Explain MCP Access to a security reviewer',
      messages: [
        say(
          `A security reviewer needs to understand how AI agents reach MCP servers in ForgeSphere. Explain MCP Access: who an agent acts for, how access is granted and narrowed, the limits and stop switches, which calls wait for approval, how third-party servers are vetted, and what is audited and what is never recorded.${a.concern ? ` Address this concern first: ${a.concern}.` : ''} Present it as controls a reviewer can verify. ${RULES}`,
        ),
        ...['mcp-access-overview', 'mcp-access-grants', 'mcp-access-agent-keys', 'mcp-access-controls', 'mcp-access-approvals', 'mcp-access-third-party', 'mcp-access-audit', 'mcp-access-sign-in']
          .flatMap((id) => embed(kb, id))
          .map(user),
      ],
    }),
  },
  {
    name: 'choose-a-resource-type',
    level: 'public',
    arguments: [{ name: 'goal', required: true }],
    build: (kb, a) => ({
      description: 'Choose a resource type',
      messages: [
        say(`My team wants to: ${a.goal}. Which ForgeSphere resource type should we use, and why? Name one first choice and when another would be better. ${RULES}`),
        ...['resource-types', 'gateways-and-proxies', 'mcp-servers'].flatMap((id) => embed(kb, id)).map(user),
      ],
    }),
  },
  {
    name: 'tour-probestack-products',
    level: 'public',
    arguments: [{ name: 'interest' }],
    build: (kb, a) => ({
      description: 'Tour the ProbeStack products',
      messages: [
        say(`Give a short tour of the ProbeStack products${a.interest ? `, starting with those that matter for ${a.interest}` : ''}: what each is for and how they fit together. ${RULES}`),
        ...['probestack-overview', 'probestack-products'].flatMap((id) => embed(kb, id)).map(user),
      ],
    }),
  },
  {
    name: 'plan-api-onboarding',
    level: 'signed-in',
    arguments: [
      { name: 'resourceType', required: true, values: resourceTypeValues },
      { name: 'startingPoint', values: () => ['nothing', 'a specification', 'a development template', 'an existing asset'] },
    ],
    build: (kb, a) => {
      const r = kb.resourceType(a.resourceType ?? '')
      if (!r) throw new AtlasError('invalid', `Unknown resource type "${a.resourceType}"`)
      return {
        description: `Plan onboarding a ${r.name}`,
        messages: [
          say(
            `Plan how my team onboards a new ${r.name} in ForgeSphere. We start from ${a.startingPoint ?? 'nothing'}. Give a numbered plan from application onboarding to the first DEV deployment and promotion: for each step say what we do, which page to open, who must act (owner, reviewer, administrator) and what must exist first (connectors, delivery profile, reviewers). Call get_lifecycle_step for detail where needed. ${RULES}\n\nThe ${r.name} steps are:\n${r.steps.map((s, i) => `${i + 1}. ${s.title} (${s.path}): ${s.description}`).join('\n')}`,
          ),
          ...['getting-started', 'application-onboarding', 'spec-sources', 'development-templates', 'cicd-and-connectors', a.startingPoint?.includes('existing') ? 'migration' : '']
            .filter(Boolean)
            .flatMap((id) => embed(kb, id))
            .map(user),
        ],
      }
    },
  },
  {
    name: 'troubleshoot-lifecycle-step',
    level: 'signed-in',
    arguments: [
      { name: 'resourceType', required: true, values: resourceTypeValues },
      { name: 'step', required: true, values: (kb) => [...new Set(kb.pack.resourceTypes.flatMap((r) => r.steps.map((s) => s.id)))] },
      { name: 'problem', required: true },
    ],
    build: (kb, a) => {
      const r = kb.resourceType(a.resourceType ?? '')
      const s = r && kb.step(r, a.step ?? '')
      if (!r || !s) throw new AtlasError('invalid', `Unknown resource type or step: ${a.resourceType} / ${a.step}`)
      const page = kb.page(s.path)
      const checks = page?.sections.filter((x) => x.id === 'checks' || x.id === 'before-you-start').flatMap((x) => x.bullets ?? []) ?? []
      return {
        description: `Troubleshoot ${s.title} for a ${r.name}`,
        messages: [
          say(
            `In ForgeSphere, the ${s.title} step of a ${r.name} has this problem: ${a.problem}. Find the most likely causes and the fix, in order of likelihood, then how to confirm it is fixed. Use get_doc_page ${s.path} and troubleshoot for more. ${RULES}\n\nKnown checks for this step:\n${checks.map((c) => `- ${c}`).join('\n') || '- (none listed)'}`,
          ),
        ],
      }
    },
  },
  {
    name: 'review-third-party-mcp-server',
    level: 'signed-in',
    arguments: [{ name: 'server', required: true }],
    build: (kb, a) => ({
      description: 'Prepare a third-party MCP server for approval',
      messages: [
        say(`We want agents to use this third-party MCP server through MCP Access: ${a.server}. List what we must fill in, what the approver will check, which tools to classify and how, and what happens after approval (credential, accounts, limits). ${RULES}`),
        ...['mcp-access-third-party', 'mcp-gallery', 'mcp-access-approvals'].flatMap((id) => embed(kb, id)).map(user),
      ],
    }),
  },
]

export const PROMPTS: readonly PromptDef[] = prompts

/** Builds one prompt for this deployment; a prompt of another edition, or a missing argument, is refused. */
export function buildPrompt(kb: Knowledge, name: string, args: Record<string, string> = {}) {
  const p = prompts.find((x) => x.name === name)
  if (!p) throw new AtlasError('invalid', `Unknown prompt: ${name}`)
  if (!allows(kb.level, p.level)) throw new AtlasError('invalid', `The prompt ${name} needs the signed-in edition. ${kb.pack.atlas.signInHelp}`)
  for (const arg of p.arguments) if (arg.required && !args[arg.name]) throw new AtlasError('invalid', `Argument ${arg.name} is required`)
  return p.build(kb, args)
}

/** The values a client is offered for one argument of a prompt, from what this deployment holds. */
export function argumentValues(kb: Knowledge, name: string, arg: string): string[] {
  return prompts.find((x) => x.name === name)?.arguments.find((x) => x.name === arg)?.values?.(kb) ?? []
}
