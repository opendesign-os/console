import type { Tone } from '@console/components'

export const workspace = {
  name: 'Northwind Labs',
  initials: 'NL',
  plan: 'team',
  id: 'ws_7Hk2pQ9x',
  region: 'us-east-1',
}

export const workspaces = [
  { name: 'Northwind Labs', initials: 'NL', plan: 'team', current: true },
  { name: 'Personal', initials: 'MY', plan: 'free' },
]

export const user = {
  name: 'Mia Chen',
  email: 'mia@northwind.dev',
  initials: 'MC',
  role: 'owner',
}

export const deployment = {
  id: 'dep_support_prod',
  name: 'support-prod',
  env: 'production',
  status: 'healthy',
  tone: 'green' as Tone,
  url: 'https://support-prod.agentos.run',
  region: 'us-east-1',
  version: 'Zorvex 0.9.4',
  revision: 'r-0412',
  commit: 'a41c9e2',
  branch: 'main',
  repo: 'northwind/support-agents',
  config: 'zorvex.json',
  created: '2026-09-14',
  deployed: '12-01 08:45',
}

export const deployments = [
  { id: 'dep_support_prod', current: true, errorRate: '1.8%', errorTone: 'green' as Tone, p50: '2.3s', p50Tone: 'green' as Tone, name: 'support-prod', env: 'production', status: 'healthy', tone: 'green' as Tone, source: 'northwind/support-agents', ref: 'main', revision: 'r-0412', url: 'support-prod.agentos.run', region: 'us-east-1', agents: 8, runs: '48.2k', updated: '12-01 08:45' },
  { id: 'dep_support_dev', errorRate: '6.4%', errorTone: 'orange' as Tone, p50: '2.9s', p50Tone: 'green' as Tone, name: 'support-dev', env: 'development', status: 'building', tone: 'blue' as Tone, source: 'northwind/support-agents', ref: 'feat/refund-flow', revision: 'r-0415', url: 'support-dev.agentos.run', region: 'us-east-1', agents: 9, runs: '1.3k', updated: '12-01 10:41' },
  { id: 'dep_sales', errorRate: '1.1%', errorTone: 'green' as Tone, p50: '2.0s', p50Tone: 'green' as Tone, name: 'sales-copilot', env: 'production', status: 'healthy', tone: 'green' as Tone, source: 'northwind/sales-copilot', ref: 'main', revision: 'r-0207', url: 'sales.agentos.run', region: 'eu-west-1', agents: 4, runs: '12.9k', updated: '11-30' },
  { id: 'dep_research', errorRate: '22%', errorTone: 'red' as Tone, p50: '41.7s', p50Tone: 'red' as Tone, name: 'research-lab', env: 'development', status: 'failed', tone: 'red' as Tone, source: 'northwind/research-graphs', ref: 'exp/planner-v2', revision: 'r-0033', url: 'research.agentos.run', region: 'us-west-2', agents: 3, runs: '612', updated: '11-28' },
  { id: 'dep_local', selfHosted: true, errorRate: '0%', errorTone: 'green' as Tone, p50: '1.2s', p50Tone: 'green' as Tone, name: 'local', env: 'selfHosted', status: 'connected', tone: 'green' as Tone, source: '', ref: '—', revision: '—', url: 'http://127.0.0.1:2026', region: '—', agents: 5, runs: '220', updated: '12-01 10:45' },
  { id: 'dep_ops', errorRate: '—', errorTone: 'gray' as Tone, p50: '—', p50Tone: 'gray' as Tone, name: 'ops-batch', env: 'production', status: 'paused', tone: 'gray' as Tone, source: 'northwind/ops-batch', ref: 'main', revision: 'r-0098', url: 'ops.agentos.run', region: 'us-east-1', agents: 2, runs: '0', updated: '11-17' },
]

export const notifications = [
  { key: 'building', params: { revision: 'r-0415', deployment: 'support-dev', who: 'Leo Park' }, time: '10:41', tone: 'blue' as Tone },
  { key: 'errors', params: { agent: 'Billing Helper', deployment: 'support-prod', rate: '5%', minutes: 15 }, time: '10:27', tone: 'red' as Tone },
  { key: 'waiting', params: { count: 3, agent: 'Support Assistant' }, time: '10:03', tone: 'orange' as Tone },
  { key: 'synced', params: { base: 'Help Center', count: 312 }, time: '08:45', tone: 'green' as Tone },
]

export const members = [
  { name: 'Mia Chen', email: 'mia@northwind.dev', initials: 'MC', role: 'owner', status: 'active', tone: 'green' as Tone, last: '12-01 10:45', mfa: true },
  { name: 'Leo Park', email: 'leo@northwind.dev', initials: 'LP', role: 'admin', status: 'active', tone: 'green' as Tone, last: '12-01 10:33', mfa: true },
  { name: 'Ava Rossi', email: 'ava@northwind.dev', initials: 'AR', role: 'developer', status: 'active', tone: 'green' as Tone, last: '12-01 07:45', mfa: true },
  { name: 'Noah Kim', email: 'noah@northwind.dev', initials: 'NK', role: 'developer', status: 'active', tone: 'green' as Tone, last: '11-30', mfa: false },
  { name: 'Ivy Moreau', email: 'ivy@northwind.dev', initials: 'IM', role: 'viewer', status: 'active', tone: 'green' as Tone, last: '11-26', mfa: true },
  { name: 'sam@partner.io', email: 'sam@partner.io', initials: 'SP', role: 'viewer', status: 'invited', tone: 'blue' as Tone, last: '11-28', mfa: false },
]

export const keys = [
  { name: 'CI deploys', prefix: 'aos_live_9fK2', scope: 'deploy', target: '', owner: 'Leo Park', created: '2026-10-02', used: '12-01 10:39', expires: '—' },
  { name: 'Support widget', prefix: 'aos_live_q81M', scope: 'runs', target: 'support-prod', owner: 'Mia Chen', created: '2026-09-15', used: '12-01 10:45', expires: '2027-03-15' },
  { name: 'Analytics export', prefix: 'aos_live_Tz7c', scope: 'read', target: '', owner: 'Ava Rossi', created: '2026-08-20', used: '11-29', expires: '2027-02-20' },
  { name: 'Old staging key', prefix: 'aos_test_4hWn', scope: 'runs', target: 'support-dev', owner: 'Noah Kim', created: '2026-05-11', used: '09-02', expires: '2026-11-11', expired: true },
]

export const invoices = [
  { id: 'INV-2026-011', period: '2026-11', amount: '$1,284.40', status: 'due', due: '12-05', tone: 'orange' as Tone },
  { id: 'INV-2026-010', period: '2026-10', amount: '$1,106.15', status: 'paid', tone: 'green' as Tone },
  { id: 'INV-2026-009', period: '2026-09', amount: '$942.80', status: 'paid', tone: 'green' as Tone },
  { id: 'INV-2026-008', period: '2026-08', amount: '$611.00', status: 'paid', tone: 'green' as Tone },
]

export const revisions = [
  { id: 'r-0413', interrupt: true, commit: 'c5d2f18', message: 'Add refund reason codes to the billing prompt', branch: 'main', author: 'Ava Rossi', status: 'building', tone: 'blue' as Tone, created: '12-01 10:39', duration: '1m 40s', image: '—' },
  { id: 'r-0412', live: true, commit: 'a41c9e2', message: 'Route refund questions to billing helper', branch: 'main', author: 'Leo Park', status: 'live', tone: 'green' as Tone, created: '12-01 08:31', duration: '3m 12s', image: 'zorvex/api:0.9.4' },
  { id: 'r-0411', rollback: true, commit: '9be1f07', message: 'Tighten SQL agent row limits', branch: 'main', author: 'Ava Rossi', status: 'superseded', tone: 'gray' as Tone, created: '11-30 16:02', duration: '3m 40s', image: 'zorvex/api:0.9.4' },
  { id: 'r-0410', commit: '4f0a6cd', message: 'Bump langgraph to 1.2 and pin httpx', branch: 'main', author: 'Noah Kim', status: 'buildFailed', tone: 'red' as Tone, created: '11-30 15:21', duration: '1m 58s', image: '—' },
  { id: 'r-0409', rollback: true, commit: 'e72c1b4', message: 'Add issue_refund tool behind approval', branch: 'main', author: 'Mia Chen', status: 'superseded', tone: 'gray' as Tone, created: '11-26 11:47', duration: '3m 05s', image: 'zorvex/api:0.9.3' },
  { id: 'r-0408', rollback: true, commit: '1c9d8e2', message: 'Env: raise worker concurrency to 12', branch: 'main', author: 'Leo Park', status: 'superseded', tone: 'gray' as Tone, created: '11-24 09:12', duration: '0m 48s', image: 'zorvex/api:0.9.3' },
  { id: 'r-0407', rollback: true, commit: 'b0d3a51', message: 'Rollback to r-0405', branch: 'main', author: 'Mia Chen', status: 'superseded', tone: 'gray' as Tone, created: '11-21 22:40', duration: '0m 51s', image: 'zorvex/api:0.9.2' },
]

export const build = [
  { time: '08:31:02', step: 'source', text: 'Cloning northwind/support-agents@a41c9e2' },
  { time: '08:31:06', step: 'config', text: 'Reading zorvex.json · 4 graphs · python 3.12' },
  { time: '08:31:09', step: 'install', text: 'Installing dependencies from pyproject.toml (cached layers: 7/9)' },
  { time: '08:32:41', step: 'install', text: 'Resolved 84 packages in 1m 32s' },
  { time: '08:32:44', step: 'image', text: 'Building image zorvex/api:0.9.4 + app layer' },
  { time: '08:33:20', step: 'push', text: 'Pushed image sha256:5f1e…c90a (212 MB)' },
  { time: '08:33:41', step: 'deploy', text: 'Starting 3 workers · running migrations · 0 pending' },
  { time: '08:34:09', step: 'health', text: 'Health check /ok passed on 3/3 workers' },
  { time: '08:34:14', step: 'live', text: 'Revision r-0412 is now serving traffic' },
]

export const variables = [
  { key: 'ANTHROPIC_API_KEY', value: '••••••••••••3f9a', secret: true, updated: '11-26' },
  { key: 'OPENAI_API_KEY', value: '••••••••••••b21c', secret: true, updated: '11-02' },
  { key: 'SUPPORT_DB_URL', value: '••••••••••••', secret: true, updated: '09-14' },
  { key: 'WORKER_CONCURRENCY', value: '12', secret: false, updated: '11-24' },
  { key: 'LOG_LEVEL', value: 'info', secret: false, updated: '09-14' },
  { key: 'HELP_CENTER_URL', value: 'https://help.northwind.dev', secret: false, updated: '10-21' },
]

export const agents = [
  { id: 'support-assistant', errorRate: '2.8%', errorTone: 'orange' as Tone, latencyTone: 'green' as Tone, name: 'Support Assistant', initials: 'SA', color: 'bg-chart-1/15 text-chart-1', description: 'Answers first-line support questions from the help center and hands off to a person when a refund or account change is needed.', graph: 'support_hitl', model: 'claude-sonnet-4-5', status: 'active', tone: 'green' as Tone, version: 'v7', conversations: '18,412', success: '97.2%', latency: '2.4s', cost: '$412.30', updated: '12-01 08:45', tools: 6 },
  { id: 'billing-helper', errorRate: '8.6%', errorTone: 'red' as Tone, latencyTone: 'green' as Tone, name: 'Billing Helper', initials: 'BH', color: 'bg-chart-5/15 text-chart-5', description: 'Explains invoices, updates payment methods and files refund requests for review.', graph: 'agent', model: 'gpt-4.1-mini', status: 'error', tone: 'red' as Tone, version: 'v4', conversations: '6,920', success: '91.4%', latency: '1.8s', cost: '$96.12', updated: '11-30', tools: 4 },
  { id: 'sales-assistant', errorRate: '1.4%', errorTone: 'green' as Tone, latencyTone: 'green' as Tone, name: 'Sales Assistant', initials: 'SL', color: 'bg-chart-2/15 text-chart-2', description: 'Qualifies inbound leads, answers plan questions and books demos with the right rep.', graph: 'agent', model: 'gpt-4.1', status: 'active', tone: 'green' as Tone, version: 'v12', conversations: '9,301', success: '98.6%', latency: '2.1s', cost: '$287.44', updated: '11-28', tools: 5 },
  { id: 'research-agent', errorRate: '6.0%', errorTone: 'orange' as Tone, latencyTone: 'red' as Tone, name: 'Research Agent', initials: 'RA', color: 'bg-chart-4/15 text-chart-4', description: 'Collects sources, compares findings and drafts cited research briefs.', graph: 'research_graph', model: 'claude-opus-4-1', status: 'paused', tone: 'orange' as Tone, version: 'v3', conversations: '412', success: '94.0%', latency: '41.7s', cost: '$158.90', updated: '11-24', tools: 3 },
  { id: 'data-analyst', errorRate: '3.7%', errorTone: 'green' as Tone, latencyTone: 'orange' as Tone, name: 'Data Analyst', initials: 'DA', color: 'bg-chart-3/15 text-chart-3', description: 'Answers product metric questions with read-only SQL and short written summaries.', graph: 'sql_agent', model: 'gpt-4.1', status: 'active', tone: 'green' as Tone, version: 'v9', conversations: '2,877', success: '96.3%', latency: '6.2s', cost: '$64.05', updated: '11-26', tools: 2 },
  { id: 'onboarding-guide', errorRate: '—', errorTone: 'gray' as Tone, latencyTone: 'gray' as Tone, name: 'Onboarding Guide', initials: 'OG', color: 'bg-chart-2/15 text-chart-2', description: 'Walks new customers through setup and checks in until their first workflow runs.', graph: 'support_hitl', model: 'claude-haiku-4-5', status: 'draft', tone: 'gray' as Tone, version: 'v1', conversations: '—', success: '—', latency: '—', cost: '—', updated: '12-01 10:33', tools: 3 },
  { id: 'qa-reviewer', errorRate: '0.9%', errorTone: 'green' as Tone, latencyTone: 'green' as Tone, name: 'QA Reviewer', initials: 'QA', color: 'bg-chart-4/15 text-chart-4', description: 'Reviews transcripts for policy issues and flags the ones a person should read.', graph: 'agent', model: 'claude-sonnet-4-5', status: 'active', tone: 'green' as Tone, version: 'v2', conversations: '1,048', success: '99.1%', latency: '3.9s', cost: '$21.70', updated: '11-17', tools: 2 },
  { id: 'content-writer', errorRate: '—', errorTone: 'gray' as Tone, latencyTone: 'gray' as Tone, name: 'Content Writer', initials: 'CW', color: 'bg-chart-3/15 text-chart-3', description: 'Turns briefs into release notes, help articles and short social posts.', graph: 'agent', model: 'gpt-4o', status: 'draft', tone: 'gray' as Tone, version: 'v1', conversations: '—', success: '—', latency: '—', cost: '—', updated: '11-27', tools: 1 },
]

export const graphs = [
  { id: 'support_hitl', selected: true, file: 'graphs/support.py:graph', nodes: 5, agents: 2, description: 'Model, tools and a human review step before account changes.' },
  { id: 'agent', file: 'graphs/react.py:graph', nodes: 3, agents: 4, description: 'Model and tool loop.' },
  { id: 'research_graph', file: 'graphs/research.py:graph', nodes: 6, agents: 1, description: 'Planner, parallel search, writer and reviewer.' },
  { id: 'sql_agent', file: 'graphs/sql.py:graph', nodes: 4, agents: 1, description: 'Schema lookup, query, check, answer.' },
]

export const models = ['claude-sonnet-4-5', 'claude-haiku-4-5', 'claude-opus-4-1', 'gpt-4.1', 'gpt-4.1-mini', 'gpt-4o']

export const tools = [
  { name: 'search_help_center', description: 'Full-text and vector search over help articles', enabled: true },
  { name: 'lookup_account', description: 'Reads plan, seats and status for a customer', enabled: true },
  { name: 'create_ticket', description: 'Opens a ticket in the support queue', enabled: true },
  { name: 'issue_refund', description: 'Files a refund request; needs approval', enabled: true },
  { name: 'send_email', description: 'Sends a templated email to the customer', enabled: true },
  { name: 'slack_notify', description: 'Posts to the #support-escalations channel', enabled: true },
  { name: 'sql_query', description: 'Runs read-only SQL on the warehouse', enabled: false },
  { name: 'web_search', description: 'Searches the public web', enabled: false },
]

export const versions = [
  { id: 'v7', note: 'Ask for the invoice number before looking up refunds', author: 'Mia Chen', created: '12-01 08:14', current: true },
  { id: 'v6', note: 'Switch model to claude-sonnet-4-5', author: 'Leo Park', created: '2026-11-26', current: false },
  { id: 'v5', note: 'Add issue_refund tool behind approval', author: 'Mia Chen', created: '2026-11-19', current: false },
  { id: 'v4', note: 'Lower temperature to 0.2', author: 'Ava Rossi', created: '2026-11-02', current: false },
  { id: 'v3', note: 'Connect Help Center knowledge', author: 'Mia Chen', created: '2026-10-21', current: false },
]

export const prompt = `You are the first-line support agent for Northwind.
Answer from the help center first and cite the article you used.
Ask for the invoice number before you look up a charge.
Never promise a refund: file it with issue_refund and say a person will confirm it.
Hand off to a person when the customer asks for one, or after two failed answers.`

export const conversations = [
  { id: '8f3c2a91', selected: true, agent: 'Support Assistant', user: 'cus_4821', status: 'input', tone: 'orange' as Tone, preview: 'Can you refund the second charge on my November invoice?', messages: 6, runs: 3, tokens: '4.2k', duration: '38s', updated: '12-01 10:43' },
  { id: '1d7be044', selected: true, agent: 'Sales Assistant', user: 'lead_0193', status: 'running', tone: 'blue' as Tone, preview: 'We are 40 people, which plan includes SSO?', messages: 3, runs: 1, tokens: '1.1k', duration: '6s', updated: '12-01 10:45' },
  { id: 'c2a95f10', agent: 'Support Assistant', user: 'cus_1170', status: 'completed', tone: 'green' as Tone, preview: 'How do I reset two-factor for a teammate?', messages: 4, runs: 2, tokens: '2.8k', duration: '12s', updated: '12-01 10:39' },
  { id: '77e0a3bd', agent: 'Billing Helper', user: 'cus_3302', status: 'failed', tone: 'red' as Tone, preview: 'Update my card ending 4242 to the new one', messages: 2, runs: 1, tokens: '0.9k', duration: '31s', updated: '12-01 10:36' },
  { id: '4e9c1b02', agent: 'Data Analyst', user: 'mia@northwind.dev', status: 'completed', tone: 'green' as Tone, preview: 'What was weekly active usage last month?', messages: 4, runs: 2, tokens: '6.4k', duration: '19s', updated: '12-01 10:31' },
  { id: 'b51f8c77', agent: 'Support Assistant', user: 'cus_9054', status: 'input', tone: 'orange' as Tone, preview: 'Please close my account and delete our data', messages: 5, runs: 2, tokens: '3.0k', duration: '22s', updated: '12-01 10:24' },
  { id: '09ad4e5c', agent: 'QA Reviewer', user: 'cron:qa-sweep', status: 'completed', tone: 'green' as Tone, preview: 'Review yesterday\'s escalated support threads', messages: 2, runs: 1, tokens: '12.7k', duration: '48s', updated: '12-01 09:45' },
  { id: 'e6c3027a', agent: 'Sales Assistant', user: 'lead_0188', status: 'completed', tone: 'green' as Tone, preview: 'Do you offer discounts for nonprofits?', messages: 4, runs: 2, tokens: '1.9k', duration: '9s', updated: '12-01 09:45' },
  { id: 'fa2b6d13', agent: 'Billing Helper', user: 'cus_2210', status: 'completed', tone: 'green' as Tone, preview: 'Why was I charged twice this month?', messages: 6, runs: 3, tokens: '3.6k', duration: '27s', updated: '12-01 08:45' },
  { id: '3c8e9a40', agent: 'Research Agent', user: 'ava@northwind.dev', status: 'failed', tone: 'red' as Tone, preview: 'Brief on usage-based pricing for Q1 planning', messages: 3, runs: 1, tokens: '22.1k', duration: '2m 04s', updated: '12-01 07:45' },
]

export const transcript = [
  { role: 'user', time: '10:41:02', text: 'Hi, I was charged twice for November. Can you refund the second charge?' },
  { role: 'assistant', time: '10:41:05', text: 'Sorry about that. Could you share the invoice number from the second charge? It starts with INV-.' },
  { role: 'user', time: '10:41:40', text: 'Sure, it is INV-2026-11-0832.' },
  { role: 'tool', time: '10:41:42', open: true, name: 'lookup_account', args: '{ "invoice": "INV-2026-11-0832" }', result: '{ "plan": "Business", "charges": 2, "duplicate": true, "amount": 49.00 }', duration: '412 ms' },
  { role: 'assistant', time: '10:41:47', text: 'I found it: the second $49.00 charge on Nov 14 duplicates the first one. I have prepared a refund request, and a teammate needs to approve it before it goes through.' },
  { role: 'tool', time: '10:41:48', name: 'issue_refund', args: '{ "invoice": "INV-2026-11-0832", "amount": 49.00 }', result: 'Waiting for approval', duration: '—' },
]

export const runs = [
  { id: 'run_5c1a', status: 'interrupted', tone: 'orange' as Tone, started: '10:41:40', duration: '8.1s', tokens: '1,940', node: 'human_review', stopped: true },
  { id: 'run_92e0', status: 'success', tone: 'green' as Tone, started: '10:41:02', duration: '3.2s', tokens: '1,206', node: '—' },
  { id: 'run_04bd', status: 'success', tone: 'green' as Tone, started: '10:40:51', duration: '1.4s', tokens: '1,088', node: '—' },
]

export const state = `{
  "messages": [6 items],
  "customer_id": "cus_4821",
  "invoice": "INV-2026-11-0832",
  "refund": {
    "amount": 49.00,
    "currency": "USD",
    "approved": null
  },
  "next": ["human_review"]
}`

export const automations = [
  { id: 'lead-follow-up', selected: true, name: 'Lead follow-up', agent: 'Sales Assistant', schedule: '0 9 * * 1-5', human: 'weekdays', at: '09:00', timezone: 'America/New_York', next: '12-02 09:00', last: 'succeeded', tone: 'green' as Tone, lastAt: '12-01 09:00', enabled: true, runs: '1,284', success: '98.1%' },
  { id: 'feedback-digest', name: 'Feedback digest', agent: 'Support Assistant', schedule: '*/30 * * * *', human: 'minutes', every: 30, timezone: 'UTC', next: '12-01 10:57', last: 'succeeded', tone: 'green' as Tone, lastAt: '12-01 10:27', enabled: true, runs: '3,402', success: '99.4%' },
  { id: 'weekly-metrics', name: 'Weekly metrics report', agent: 'Data Analyst', schedule: '0 8 * * 1', human: 'mondays', at: '08:00', timezone: 'Europe/Berlin', next: '12-07 08:00', last: 'failed', tone: 'red' as Tone, lastAt: '11-30 08:00', enabled: true, runs: '42', success: '88.1%' },
  { id: 'qa-sweep', name: 'Nightly QA sweep', agent: 'QA Reviewer', schedule: '0 2 * * *', human: 'daily', at: '02:00', timezone: 'UTC', next: '12-02 02:00', last: 'succeeded', tone: 'green' as Tone, lastAt: '12-01 02:00', enabled: true, runs: '96', success: '100%' },
  { id: 'stalled-checkouts', name: 'Stalled checkout nudge', agent: 'Sales Assistant', schedule: '0 */4 * * *', human: 'hours', every: 4, timezone: 'UTC', next: '—', last: 'succeeded', tone: 'green' as Tone, lastAt: '11-21 16:00', enabled: false, runs: '511', success: '97.0%' },
  { id: 'research-digest', name: 'Morning research digest', agent: 'Research Agent', schedule: '0 7 * * *', human: 'daily', at: '07:00', timezone: 'Asia/Singapore', next: '—', last: 'never', tone: 'gray' as Tone, lastAt: '—', enabled: false, runs: '0', success: '—' },
]

export const history = [
  { id: 'run_a91f', open: true, started: '12-01 09:00:00', duration: '14.2s', status: 'succeeded', tone: 'green' as Tone, thread: 'e6c3027a', tokens: '2,410' },
  { id: 'run_7d22', started: '11-30 09:00:00', duration: '12.8s', status: 'succeeded', tone: 'green' as Tone, thread: '91b0c4de', tokens: '2,188' },
  { id: 'run_3be4', started: '11-27 09:00:01', duration: '30.0s', status: 'timeout', tone: 'red' as Tone, thread: '5a07e2c9', tokens: '3,902' },
  { id: 'run_c018', started: '11-26 09:00:00', duration: '13.5s', status: 'succeeded', tone: 'green' as Tone, thread: '0f6d1a3b', tokens: '2,307' },
  { id: 'run_58aa', started: '11-25 09:00:00', duration: '11.9s', status: 'succeeded', tone: 'green' as Tone, thread: 'd43e7b10', tokens: '2,054' },
]

export const payload = `{
  "input": {
    "messages": [
      {
        "role": "user",
        "content": "Qualify yesterday's inbound leads and draft follow-ups."
      }
    ]
  },
  "config": { "recursion_limit": 25 },
  "multitask_strategy": "enqueue"
}`

export type Kind = 'URL' | 'PDF' | 'CSV' | 'DOCX' | 'Text'

export const bases = [
  { id: 'help-center', selected: true, name: 'Help Center', documents: 312, chunks: '8,940', store: 'pgvector · support_kb', embedder: 'text-embedding-3-small', agents: 2, synced: '12-01 08:45' },
  { id: 'policies', name: 'Policies', documents: 18, chunks: '1,206', store: 'pgvector · policies', embedder: 'text-embedding-3-small', agents: 3, synced: '11-30' },
  { id: 'sales-playbook', name: 'Sales playbook', documents: 41, chunks: '2,388', store: 'pgvector · sales', embedder: 'text-embedding-3-large', agents: 1, synced: '11-27' },
]

export const documents = [
  { name: 'Refunds and duplicate charges', type: 'URL' as Kind, origin: 'web', source: 'help.northwind.dev/billing/refunds', status: 'ready', tone: 'green' as Tone, chunks: 24, size: '18 KB', updated: '12-01 08:45' },
  { name: 'Two-factor authentication', type: 'URL' as Kind, origin: 'web', source: 'help.northwind.dev/security/2fa', status: 'ready', tone: 'green' as Tone, chunks: 17, size: '12 KB', updated: '12-01 08:45' },
  { name: 'Enterprise rate limits.pdf', type: 'PDF' as Kind, origin: 'upload', source: 'Leo Park', status: 'processing', tone: 'blue' as Tone, chunks: 0, size: '1.4 MB', updated: '12-01 10:42' },
  { name: 'Plan comparison 2026.csv', type: 'CSV' as Kind, origin: 'upload', source: 'Mia Chen', status: 'ready', tone: 'green' as Tone, chunks: 62, size: '44 KB', updated: '11-28' },
  { name: 'Account deletion', type: 'URL' as Kind, origin: 'web', source: 'help.northwind.dev/account/delete', status: 'ready', tone: 'green' as Tone, chunks: 9, size: '7 KB', updated: '11-27' },
  { name: 'Legacy pricing (2024).docx', type: 'DOCX' as Kind, origin: 'upload', source: 'Ava Rossi', status: 'failed', tone: 'red' as Tone, chunks: 0, size: '2.2 MB', updated: '11-25' },
  { name: 'Escalation checklist', type: 'Text' as Kind, origin: 'console', source: '', status: 'ready', tone: 'green' as Tone, chunks: 4, size: '3 KB', updated: '11-19' },
]

export const people = [
  { id: 'cus_4821', selected: true, label: 'cus_4821', memories: 12, last: '12-01 10:43' },
  { id: 'cus_1170', label: 'cus_1170', memories: 7, last: '12-01 10:39' },
  { id: 'mia', label: 'mia@northwind.dev', memories: 23, last: '12-01 10:31' },
  { id: 'cus_9054', label: 'cus_9054', memories: 4, last: '12-01 10:24' },
  { id: 'lead_0188', label: 'lead_0188', memories: 3, last: '12-01 09:45' },
  { id: 'cus_2210', label: 'cus_2210', memories: 9, last: '12-01 08:45' },
]

export const memories = [
  { text: 'Is on the Business plan with 18 seats, billed yearly.', topics: ['billing', 'plan'], agent: 'Billing Helper', thread: 'fa2b6d13', updated: '12-01 10:41' },
  { text: 'Prefers answers by email rather than chat follow-ups.', topics: ['preferences'], agent: 'Support Assistant', thread: '8f3c2a91', updated: '12-01 10:41' },
  { text: 'Had a duplicate charge on invoice INV-2026-11-0832; refund pending approval.', topics: ['billing', 'refund'], agent: 'Support Assistant', thread: '8f3c2a91', updated: '12-01 10:41' },
  { text: 'Team admin is Priya Natarajan; resets for teammates go through her.', topics: ['account', 'security'], agent: 'Support Assistant', thread: 'c2a95f10', updated: '11-28' },
  { text: 'Uses the EU data region and asked about data residency twice.', topics: ['compliance'], agent: 'Sales Assistant', thread: 'e6c3027a', updated: '11-20' },
]

export const namespaces = [
  { path: 'memories / cus_4821', items: 12, selected: true },
  { path: 'memories / cus_1170', items: 7 },
  { path: 'memories / mia', items: 23 },
  { path: 'preferences / *', items: 140 },
  { path: 'cache / sql_schema', items: 1 },
]

export const daily = [
  { day: 1, label: '11-18', runs: 3120, errors: 61, p50: 2.1, p95: 6.8, tokens: 4.1, cost: 38.2 },
  { day: 2, label: '11-19', runs: 3388, errors: 54, p50: 2.0, p95: 6.4, tokens: 4.4, cost: 40.6 },
  { day: 3, label: '11-20', runs: 3502, errors: 70, p50: 2.2, p95: 7.1, tokens: 4.6, cost: 42.9 },
  { day: 4, label: '11-21', runs: 3290, errors: 48, p50: 2.1, p95: 6.6, tokens: 4.3, cost: 39.8 },
  { day: 5, label: '11-22', runs: 2410, errors: 31, p50: 1.9, p95: 5.9, tokens: 3.1, cost: 28.7 },
  { day: 6, label: '11-23', runs: 2205, errors: 26, p50: 1.9, p95: 5.7, tokens: 2.9, cost: 26.4 },
  { day: 7, label: '11-24', runs: 3610, errors: 66, p50: 2.3, p95: 7.4, tokens: 4.8, cost: 44.1 },
  { day: 8, label: '11-25', runs: 3804, errors: 72, p50: 2.4, p95: 7.9, tokens: 5.0, cost: 46.8 },
  { day: 9, label: '11-26', runs: 3720, errors: 58, p50: 2.2, p95: 7.2, tokens: 4.9, cost: 45.3 },
  { day: 10, label: '11-27', runs: 3955, errors: 64, p50: 2.3, p95: 7.6, tokens: 5.2, cost: 48.0 },
  { day: 11, label: '11-28', runs: 3890, errors: 120, p50: 2.8, p95: 9.4, tokens: 5.1, cost: 47.2 },
  { day: 12, label: '11-29', runs: 2630, errors: 35, p50: 2.0, p95: 6.1, tokens: 3.4, cost: 31.5 },
  { day: 13, label: '11-30', runs: 2510, errors: 29, p50: 2.0, p95: 6.0, tokens: 3.3, cost: 30.2 },
  { day: 14, label: '12-01', runs: 4120, errors: 83, p50: 2.4, p95: 7.7, tokens: 5.4, cost: 50.1 },
]

export const hourly = [
  { hour: 0, label: '00:00', pending: 2, cpu: 21, memory: 38 },
  { hour: 2, label: '02:00', pending: 9, cpu: 34, memory: 41 },
  { hour: 4, label: '04:00', pending: 1, cpu: 18, memory: 39 },
  { hour: 6, label: '06:00', pending: 3, cpu: 26, memory: 40 },
  { hour: 8, label: '08:00', pending: 14, cpu: 58, memory: 47 },
  { hour: 10, label: '10:00', pending: 22, cpu: 71, memory: 52 },
  { hour: 12, label: '12:00', pending: 17, cpu: 66, memory: 53 },
  { hour: 14, label: '14:00', pending: 19, cpu: 69, memory: 55 },
  { hour: 16, label: '16:00', pending: 12, cpu: 55, memory: 51 },
  { hour: 18, label: '18:00', pending: 6, cpu: 39, memory: 46 },
  { hour: 20, label: '20:00', pending: 4, cpu: 31, memory: 44 },
  { hour: 22, label: '22:00', pending: 2, cpu: 24, memory: 42 },
]

export const byModel = [
  { model: 'claude-sonnet-4-5', share: 46, tokens: '29.8M', cost: '$311.20' },
  { model: 'gpt-4.1', share: 24, tokens: '15.5M', cost: '$186.04' },
  { model: 'gpt-4.1-mini', share: 17, tokens: '11.0M', cost: '$18.70' },
  { model: 'claude-opus-4-1', share: 9, tokens: '5.8M', cost: '$158.90' },
  { model: 'claude-haiku-4-5', share: 4, tokens: '2.6M', cost: '$7.85' },
]

export const traces = [
  { id: '4b1e07c2', latencyTone: 'gray' as Tone, name: 'support_hitl', agent: 'Support Assistant', thread: '8f3c2a91', status: 'interrupted', tone: 'orange' as Tone, latency: '8.12s', tokens: '1,940', cost: '$0.021', spans: 9, start: '10:41:40' },
  { id: '0ac9d551', latencyTone: 'gray' as Tone, name: 'agent', agent: 'Sales Assistant', thread: '1d7be044', status: 'running', tone: 'blue' as Tone, latency: '5.90s', tokens: '1,102', cost: '$0.014', spans: 4, start: '10:43:12' },
  { id: '9f12e6b0', latencyTone: 'red' as Tone, name: 'agent', agent: 'Billing Helper', thread: '77e0a3bd', status: 'error', tone: 'red' as Tone, latency: '30.00s', tokens: '884', cost: '$0.002', spans: 5, start: '10:34:55' },
  { id: '61d0b7aa', latencyTone: 'gray' as Tone, name: 'sql_agent', agent: 'Data Analyst', thread: '4e9c1b02', status: 'success', tone: 'green' as Tone, latency: '11.48s', tokens: '6,410', cost: '$0.058', spans: 12, start: '10:29:03' },
  { id: '2e7fc1d9', latencyTone: 'green' as Tone, name: 'support_hitl', agent: 'Support Assistant', thread: 'c2a95f10', status: 'success', tone: 'green' as Tone, latency: '3.04s', tokens: '1,512', cost: '$0.016', spans: 6, start: '10:37:20' },
  { id: 'd8a0e413', latencyTone: 'red' as Tone, name: 'agent', agent: 'QA Reviewer', thread: '09ad4e5c', status: 'success', tone: 'green' as Tone, latency: '47.66s', tokens: '12,744', cost: '$0.133', spans: 21, start: '09:42:00' },
  { id: '5c3b9f02', latencyTone: 'red' as Tone, name: 'research_graph', agent: 'Research Agent', thread: '3c8e9a40', status: 'error', tone: 'red' as Tone, latency: '124.10s', tokens: '22,190', cost: '$0.902', spans: 34, start: '07:58:41' },
]

export const spans = [
  { id: 's1', name: 'support_hitl', kind: 'graph', depth: 0, offset: 0, width: 100, duration: '8.12s', status: 'orange' as Tone },
  { id: 's2', name: 'load_context', kind: 'node', depth: 1, offset: 0, width: 5, duration: '0.41s', status: 'green' as Tone },
  { id: 's3', name: 'search_help_center', kind: 'retriever', depth: 2, offset: 1, width: 4, duration: '0.33s', status: 'green' as Tone },
  { id: 's4', name: 'call_model', kind: 'node', depth: 1, offset: 5, width: 39, duration: '3.18s', status: 'green' as Tone },
  { id: 's5', selected: true, name: 'claude-sonnet-4-5', kind: 'llm', depth: 2, offset: 6, width: 37, duration: '3.02s', status: 'green' as Tone },
  { id: 's6', name: 'tools', kind: 'node', depth: 1, offset: 44, width: 6, duration: '0.49s', status: 'green' as Tone },
  { id: 's7', name: 'lookup_account', kind: 'tool', depth: 2, offset: 44, width: 5, duration: '0.41s', status: 'green' as Tone },
  { id: 's8', name: 'call_model', kind: 'node', depth: 1, offset: 50, width: 48, duration: '3.91s', status: 'green' as Tone },
  { id: 's9', name: 'human_review', kind: 'interrupt', depth: 1, offset: 98, width: 2, duration: '—', waiting: true, status: 'orange' as Tone },
]

export const evaluations = [
  { id: 'ev_118', name: 'Refund policy answers', kind: 'accuracy', agent: 'Support Assistant', version: 'v7', dataset: 'refund-golden (48)', score: '94%', delta: '+3', deltaTone: 'green' as Tone, status: 'passed', tone: 'green' as Tone, ran: '12-01 08:20' },
  { id: 'ev_117', name: 'Tool choice on billing', kind: 'reliability', agent: 'Billing Helper', version: 'v4', dataset: 'billing-tools (30)', score: '83%', delta: '-6', deltaTone: 'red' as Tone, status: 'failed', tone: 'red' as Tone, ran: '11-30 17:02' },
  { id: 'ev_116', name: 'p95 response time', kind: 'performance', agent: 'Sales Assistant', version: 'v12', dataset: 'sales-prompts (120)', score: '4.1s', delta: '-0.6s', deltaTone: 'green' as Tone, status: 'passed', tone: 'green' as Tone, ran: '11-29 11:40' },
  { id: 'ev_115', name: 'Escalation tone', kind: 'judge', agent: 'Support Assistant', version: 'v6', dataset: 'escalations (25)', score: '4.4 / 5', delta: '+0.2', deltaTone: 'green' as Tone, status: 'passed', tone: 'green' as Tone, ran: '11-26 09:15' },
  { id: 'ev_114', name: 'SQL answers match', kind: 'accuracy', agent: 'Data Analyst', version: 'v9', dataset: 'metrics-qa (60)', score: '—', delta: '', deltaTone: 'gray' as Tone, status: 'running', tone: 'blue' as Tone, ran: '12-01 10:42' },
]

export const logs = [
  { time: '10:43:12.204', level: 'INFO', source: 'api', text: 'POST /threads/1d7be044/runs/stream 200 · assistant=sales-assistant' },
  { time: '10:43:11.980', level: 'INFO', source: 'worker-2', text: 'run_8a1c started · graph=agent · attempt=1' },
  { time: '10:41:48.115', level: 'WARN', source: 'worker-1', text: 'run_5c1a interrupted before node human_review · waiting for resume' },
  { time: '10:41:42.731', level: 'DEBUG', source: 'worker-1', text: 'tool lookup_account finished in 412ms' },
  { time: '10:35:25.002', level: 'ERROR', source: 'worker-3', text: 'run_77e0 failed · ProviderTimeout: model did not answer within 30s (gpt-4.1-mini)' },
  { time: '10:35:25.001', level: 'ERROR', source: 'worker-3', text: '  at call_model (graphs/react.py:58)' },
  { time: '10:34:55.410', level: 'INFO', source: 'api', text: 'POST /threads/77e0a3bd/runs 200 · assistant=billing-helper' },
  { time: '10:30:00.000', level: 'INFO', source: 'scheduler', text: 'cron feedback-digest fired · next run 11:00:00 UTC' },
  { time: '10:29:03.388', level: 'INFO', source: 'worker-2', text: 'run_61d0 started · graph=sql_agent · attempt=1' },
  { time: '10:12:40.551', level: 'INFO', source: 'api', text: 'GET /ok 200 · 2ms' },
  { time: '10:05:19.007', level: 'WARN', source: 'queue', text: 'pending runs above 20 for 60s · scaling to 3 workers' },
  { time: '09:58:02.664', level: 'INFO', source: 'server', text: 'revision r-0412 serving · 3 workers · postgres ok · redis ok' },
]
