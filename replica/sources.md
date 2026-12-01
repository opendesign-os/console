# 来源表

两份公开资料调研合并而成，原始笔记见 `research/langsmith-deployment.md`（L 前缀）和 `research/agno-control-plane.md`（A 前缀）。
没有登录任何一方的产品（`srp check` 返回 4，没有登录态），所以没有「登录后亲眼看到」这一级的来源；截图都来自对方公开文档和博客，存放在 `screens/`，只做对照，不进复刻品，不提交。

- LangSmith Deployment（现名 Agent Server）：33 条来源，其中 #24 起为只看了搜索摘要（未打开原文）。
- Agno AgentOS 控制面：33 条来源，其中 #24 起为只看了搜索摘要（未打开原文）。

## LangSmith Deployment

| # | 来源 | URL | 可信度 | 理由 | 读了多少 |
|---|---|---|---|---|---|
| L#1 | Docs index (llms.txt) | https://docs.langchain.com/llms.txt | medium | official machine index; titles only | full (33 lines) |
| L#2 | Docs sub-index "Agent Runtime / Deploy" | https://docs.langchain.com/_llms/agent-runtime/deploy.txt | medium | official index; titles plus one-line descriptions | partial: every non-reference line; API-reference lines filtered out |
| L#3 | Create an Agent Server (Cloud) | https://docs.langchain.com/langsmith/deploy-to-cloud.md | high | official how-to, current wording | full (tool extraction) |
| L#4 | Agent Server revisions | https://docs.langchain.com/langsmith/agent-server-revisions.md | high | official how-to | full (tool extraction) |
| L#5 | Monitor an Agent Server | https://docs.langchain.com/langsmith/monitor-agent-server.md | high | official how-to | full (tool extraction) |
| L#6 | Manage an Agent Server | https://docs.langchain.com/langsmith/manage-agent-server.md | high | official how-to | full (tool extraction) |
| L#7 | Control plane (concept) | https://docs.langchain.com/langsmith/control-plane.md | high | official concept page | full (tool extraction) |
| L#8 | Use Studio | https://docs.langchain.com/langsmith/use-studio.md | high | official how-to | full (tool extraction) |
| L#9 | Manage assistants | https://docs.langchain.com/langsmith/configuration-cloud.md | high | official how-to | full (tool extraction) |
| L#10 | Pricing | https://www.langchain.com/pricing | high | official price list | full (tool extraction; per-plan check marks lost in extraction) |
| L#11 | Blog "We rebuilt LangSmith around the agent" (2026-11-16) | https://www.langchain.com/blog/we-rebuilt-langsmith-around-the-agent | medium for text; high for what its screenshots show | vendor marketing, but the screenshots are real UI | full (tool extraction) plus 3 screenshots viewed (img02, img03, img06) |
| L#12 | LangSmith Cloud changelog | https://docs.langchain.com/langsmith/changelog.md | high | official release notes | partial: characters 0–200,000 of 436,387, i.e. entries 2026-10-19 to 2026-11-30; older entries not read |
| L#13 | Agents (Agent Registry overview) | https://docs.langchain.com/langsmith/agents.md | high | official | full (tool extraction) |
| L#14 | Agent environments | https://docs.langchain.com/langsmith/agent-environments.md | high | official | full (tool extraction) |
| L#15 | Agent Server metrics (self-hosted reference) | https://docs.langchain.com/langsmith/self-hosted-agent-server-metrics.md | high for metric names; not a UI page | official reference | full (tool extraction) |
| L#16 | Preview builds | https://docs.langchain.com/langsmith/preview-builds.md | high | official how-to (public beta feature) | full (tool extraction) |
| L#17 | Navigate agents | https://docs.langchain.com/langsmith/navigate-agents.md | high | official; describes the app shell | full (tool extraction), including alt text of 2 images (images not downloaded) |
| L#18 | Use threads | https://docs.langchain.com/langsmith/use-threads.md | high | official how-to | full (tool extraction) |
| L#19 | Cloud platform features | https://docs.langchain.com/langsmith/cloud-platform-features.md | high | official reference | full (tool extraction) |
| L#20 | Blog "LangGraph Platform is now Generally Available" (2025-05-14, with an Oct 2025 rename note) | https://www.langchain.com/blog/langgraph-platform-ga | medium for text; high for screenshots, but they show the 2025 UI | vendor marketing | full (tool extraction) plus 2 screenshots viewed (img04, img05) |
| L#21 | API reference: Deployments v2, get revision | https://docs.langchain.com/api-reference/deployments-v2/get-revision.md | high | official API reference | partial: status enum and Revision schema only |
| L#22 | API reference: Deployments v2, list deployments | https://docs.langchain.com/api-reference/deployments-v2/list-deployments.md | high | official API reference | partial: enums, Deployment fields, list filters |
| L#23 | Deploy with control plane (self-hosted) | https://docs.langchain.com/langsmith/deploy-with-control-plane.md | high | official how-to | full (tool extraction) |
| L#24 | Studio overview and quick start; support KB "Studio vs Agent Chat UI" | https://docs.langchain.com/langsmith/studio ; https://docs.langchain.com/langsmith/quick-start-studio ; https://support.langchain.com/articles/1353449293-langsmith-studio-vs-agent-chat-ui | medium | official, but only snippets seen | snippet only |
| L#25 | Deploy guides that mention the "Agent Server details" view, copying the URL, and the Studio button at top right | https://docs.langchain.com/oss/python/langgraph/deploy ; https://docs.langchain.com/langsmith/deploy-vite-langsmith | medium | official; snippets | snippet only |
| L#26 | Auth headers (X-Api-Key, X-Tenant-Id), `custom_url`, hybrid DNS | https://docs.langchain.com/langsmith/server-api-ref ; https://docs.langchain.com/langsmith/api-ref-control-plane ; https://docs.langchain.com/langsmith/deploy-hybrid.md | medium | official; snippets | snippet only |
| L#27 | Cron jobs; Managed Deep Agents schedules | https://docs.langchain.com/langsmith/cron-jobs ; https://docs.langchain.com/langsmith/managed-deep-agents-schedules | medium | official; snippets | snippet only |
| L#28 | Changelog announcement: LangGraph Platform renamed LangSmith Deployment, LangGraph Studio renamed LangSmith Studio | https://changelog.langchain.com/announcements/ann_NXVDQVGqbwBqW | medium | official; snippet | snippet only |
| L#29 | PricingSaaS: "LangChain renamed LangSmith Deployment to Agent Server" (detected 2026-11-12) | https://pricingsaas.com/news/article/langchain-renamed-langsmith-deployment-to-agent-server | low | third party, single source | snippet only |
| L#30 | Agent environments snippet (agent-based workspaces in beta); "Migrate to agent-based workspaces" (title) | https://docs.langchain.com/langsmith/agent-environments ; https://docs.langchain.com/langsmith/migrate-to-agent-based-workspaces | medium | official; snippet | snippet only |
| L#31 | Enable self-hosted deployment (Enterprise; control plane, listener, operator) | https://docs.langchain.com/langsmith/enable-self-hosted-deployment | medium | official; snippet | snippet only |
| L#32 | Agent Server changelog (0.19.0rc3 and others) | https://docs.langchain.com/langsmith/agent-server-changelog | medium | official; snippet | snippet only |
| L#33 | Deployments v2 API page titles: list revision logs, list deployment logs, redeploy revision, interrupt deployment revision, create deployment revision | https://docs.langchain.com/api-reference/deployments-v2/redeploy-revision.md (and sibling pages) | medium | official; titles in search results only | title only |

## Agno AgentOS 控制面

| # | 来源 | URL | 可信度 | 理由 | 读了多少 |
|---|---|---|---|---|---|
| A#1 | Docs index (llms.txt) | https://docs.agno.com/llms.txt | medium | machine index, titles only | partial: first 100,000 of 706,341 chars (≈14%) |
| A#2 | Docs: Agent Governance (control-plane feature page, newest IA) | https://docs.agno.com/features/control-plane | high | vendor docs: lifecycle areas, per-page runtime requirements, 2 screenshots | full |
| A#3 | Docs: AgentOS Control Plane guide | https://docs.agno.com/agent-os/control-plane | high | vendor docs: per-area sections, roles table, invite rules. The same content is also served at `/agent-os/features/memories` | full |
| A#4 | Docs: Connect Your AgentOS | https://docs.agno.com/agent-os/connect-your-os | high | vendor docs: connect form fields | full |
| A#5 | Docs: Tracing (AgentOS) | https://docs.agno.com/agent-os/tracing/overview | high | vendor docs: `/traces` route, span types | full |
| A#6 | Docs: Trace Filter Options | https://docs.agno.com/agent-os/tracing/filter-options | high | vendor docs: filter bar, operators, time range, views | full |
| A#7 | Docs: Manage Knowledge | https://docs.agno.com/agent-os/knowledge/manage-knowledge | high | vendor docs + screenshot | full |
| A#8 | Docs: Scheduler | https://docs.agno.com/agent-os/scheduler/overview | high | vendor docs + 3 screenshots, schedule fields | full |
| A#9 | Docs: Approvals | https://docs.agno.com/agent-os/approvals/overview | high | vendor docs + 2 screenshots, permission rules | full |
| A#10 | Docs: Studio introduction | https://docs.agno.com/agent-os/studio/introduction | high | vendor docs: drafts, versions, sub-pages | full |
| A#11 | Docs: Agent Evaluation | https://docs.agno.com/features/evaluation | high (says nothing about the UI) | vendor docs: eval types only | full |
| A#12 | Docs: Security & Auth overview | https://docs.agno.com/agent-os/security/overview | high | vendor docs: auth modes, 401/403, isolation | full |
| A#13 | Docs: Organization Roles | https://docs.agno.com/agent-os/security/authorization/roles | high | vendor docs: role capability matrix, settings routes | full |
| A#14 | Docs: Service Accounts | https://docs.agno.com/agent-os/security/authorization/service-accounts | high | vendor docs: token rules, `/manage-os/service-accounts` | full |
| A#15 | Docs: Run your agents from the UI, API or MCP | https://docs.agno.com/agent-platform/run-agents | high | newest guide: "Manage OS → Service Accounts / MCP" paths + SS06 | full |
| A#16 | Docs: Improve your agents | https://docs.agno.com/agent-platform/improve-agent | high | one UI path ("Settings → OS Security", User JWT Token) | full (little UI content) |
| A#17 | Pricing page | https://www.agno.com/pricing | high | official plans and add-ons | full |
| A#18 | Product page: Control Plane | https://www.agno.com/products/control-plane | medium | marketing, one short section | full |
| A#19 | Changelog index | https://www.agno.com/changelog | high for titles and dates. Individual entries not opened, so their UI implications are medium | official | partial: chars 0–200,000 of 244,359 (≈82%) over two reads; entries themselves not opened |
| A#20 | GitHub releases (agno) | https://github.com/agno-agi/agno/releases | high | official release notes, v3.1.5 → v3.2.1 (latest, "17 Nov") | partial: first page only; the page shows no years |
| A#21 | agent-ui README (open-source chat UI) | https://github.com/agno-agi/agent-ui | high for that OSS UI; medium as evidence about the hosted console | official README; source code not read | full README |
| A#22 | Article: Agent-as-Judge evals in AgentOS (2025-12-23) | https://www.agno.com/articles/full-visibility-and-control-of-agent-as-judge-evaluations-in-agentos | medium | official blog; one sentence about the UI | full |
| A#23 | Article: Track cost, tokens and latency per model and per component (2026-02-24) | https://www.agno.com/blog/track-cost-tokens-and-latency-per-model-and-per-component.md | medium | official blog; no UI details | full |
| A#24 | Demo OS overview | https://docs.agno.com/demo-os/overview | medium | snippet: "Add OS, then Localhost at http://localhost:8000" | snippet only |
| A#25 | API ref: List Sessions | https://docs.agno.com/api-reference/sessions/list-sessions | medium | snippet: paginated, filter by session type and component, sorting. `.md` fetch returned 404 | snippet only |
| A#26 | API ref: Get Content Status | https://docs.agno.com/api-reference/knowledge/get-content-status | medium | snippet: status enum processing / completed / failed, with a status message on failure | snippet only |
| A#27 | API ref: List Evaluation Runs | https://docs.agno.com/api-reference/evals/list-evaluation-runs | medium | snippet: filter by agent, team, workflow, model, eval type. `.md` returned 404 | snippet only |
| A#28 | API ref: Get AgentOS Metrics | https://docs.agno.com/api-reference/metrics/get-agentos-metrics | medium | snippet: daily runs, sessions, users, token usage (input/output/cached), model breakdown, refresh on demand. `.md` returned 404 | snippet only |
| A#29 | API ref: memory topics, user memory statistics; concepts memory overview | https://docs.agno.com/api-reference/memory/get-memory-topics ; https://docs.agno.com/api-reference/memory/get-user-memory-statistics ; https://docs.agno.com/concepts/memory/overview | medium | snippets: topics endpoint (filter by user_id); per-user statistics (paged); "best displayed on the Memories page of the AgentOS UI" | snippet only |
| A#30 | AWS go-live connect guide | https://docs.agno.com/deploy/templates/aws/go-live/connect | medium | snippet: a Live endpoint must be publicly reachable, HTTPS, with a valid certificate | snippet only |
| A#31 | Third-party pricing directories (aitoolsatlas.ai, modern-datatools.com, trustradius.com) | various | low | third-party, conflicting (4 seats, 14-day trial, "no free version") | snippet only |
| A#32 | Releasebot Agno feed | https://releasebot.io/updates/agno | low | aggregator; gives the year: v3.2.0 = 12 Nov 2026, v3.2.1 = 17 Nov 2026 | snippet only |
| A#33 | Search snippet attributed to #18 about the evals view | https://www.agno.com/products/control-plane | low | snippet said the view "lists eval runs by model and type, and opens one run's scores and logs", but the opened page #18 does not contain it, so 待确认 | snippet only |
