# Agno AgentOS control plane (os.agno.com): public-source UI/UX research

- Researched: 2026-12-01. Line 2 (public sources only): no login, no sign-up, no browser session.
- Purpose: input to the replica recon step for `E:\agentos\console`. **Patterns only.** UI labels below are quoted as reference so screens can be identified. Do not reuse them as copy, and do not reuse names, icons, logos or colours.
- Personal and organisation names visible in screenshots are deliberately omitted.
- Budget used: 37 page-fetch attempts (24 read, 7 network failures, 5 HTTP 404, 1 index), 12 screenshots (the maximum), 5 HEAD requests to check image sizes. No video was watched.
- Markers: `推断：依据……` = my inference and its basis. `待确认` = sources disagree, or a newer build may differ.
- Confidence: high = doc body text read, or seen in a doc screenshot. medium = only a name (TOC, nav, marketing, changelog title, search snippet), with layout inferred. low = mostly inferred.

### Three UI builds appear in the evidence

The docs embed screenshots from at least three builds of the console. Rows below say which build they come from.

| build | evidence | dating (推断) | nav character |
|---|---|---|---|
| **A** (older) | SS05, SS08 (background), SS10 | 推断：依据 SS10 data dated 13 Mar 2026 | flat list; ALPHA badges on Studio and Approvals; Free plan shown |
| **B** (mid-2026) | SS01, SS02, SS04 | 推断：依据 SS04 data dated 1 Jun 2026 | flat list, reordered; Settings sub-menu (Profile, Organization, OS & Security, Roles, Billing); GET SUPPORT in top bar |
| **C** (newest seen) | SS06 (URL `os.agno.com/manage-os/mcp`) | 推断：≥ Sep–Oct 2026, 依据 the MCP server card (changelog 2026-09-04), and Company and OS Manager entries (Oct 2026) | ⌘K search; grouped nav (Manage OS / Observability / Features); new items Primitives, Company, Learning, File System, Queue, Audit Logs |

---

## 1. Sources

### 1a. Opened and read

| # | source | URL | credibility | reason | how much read |
|---|---|---|---|---|---|
| 1 | Docs index (llms.txt) | https://docs.agno.com/llms.txt | medium | machine index, titles only | partial: first 100,000 of 706,341 chars (≈14%) |
| 2 | Docs: Agent Governance (control-plane feature page, newest IA) | https://docs.agno.com/features/control-plane | high | vendor docs: lifecycle areas, per-page runtime requirements, 2 screenshots | full |
| 3 | Docs: AgentOS Control Plane guide | https://docs.agno.com/agent-os/control-plane | high | vendor docs: per-area sections, roles table, invite rules. The same content is also served at `/agent-os/features/memories` | full |
| 4 | Docs: Connect Your AgentOS | https://docs.agno.com/agent-os/connect-your-os | high | vendor docs: connect form fields | full |
| 5 | Docs: Tracing (AgentOS) | https://docs.agno.com/agent-os/tracing/overview | high | vendor docs: `/traces` route, span types | full |
| 6 | Docs: Trace Filter Options | https://docs.agno.com/agent-os/tracing/filter-options | high | vendor docs: filter bar, operators, time range, views | full |
| 7 | Docs: Manage Knowledge | https://docs.agno.com/agent-os/knowledge/manage-knowledge | high | vendor docs + screenshot | full |
| 8 | Docs: Scheduler | https://docs.agno.com/agent-os/scheduler/overview | high | vendor docs + 3 screenshots, schedule fields | full |
| 9 | Docs: Approvals | https://docs.agno.com/agent-os/approvals/overview | high | vendor docs + 2 screenshots, permission rules | full |
| 10 | Docs: Studio introduction | https://docs.agno.com/agent-os/studio/introduction | high | vendor docs: drafts, versions, sub-pages | full |
| 11 | Docs: Agent Evaluation | https://docs.agno.com/features/evaluation | high (says nothing about the UI) | vendor docs: eval types only | full |
| 12 | Docs: Security & Auth overview | https://docs.agno.com/agent-os/security/overview | high | vendor docs: auth modes, 401/403, isolation | full |
| 13 | Docs: Organization Roles | https://docs.agno.com/agent-os/security/authorization/roles | high | vendor docs: role capability matrix, settings routes | full |
| 14 | Docs: Service Accounts | https://docs.agno.com/agent-os/security/authorization/service-accounts | high | vendor docs: token rules, `/manage-os/service-accounts` | full |
| 15 | Docs: Run your agents from the UI, API or MCP | https://docs.agno.com/agent-platform/run-agents | high | newest guide: "Manage OS → Service Accounts / MCP" paths + SS06 | full |
| 16 | Docs: Improve your agents | https://docs.agno.com/agent-platform/improve-agent | high | one UI path ("Settings → OS Security", User JWT Token) | full (little UI content) |
| 17 | Pricing page | https://www.agno.com/pricing | high | official plans and add-ons | full |
| 18 | Product page: Control Plane | https://www.agno.com/products/control-plane | medium | marketing, one short section | full |
| 19 | Changelog index | https://www.agno.com/changelog | high for titles and dates. Individual entries not opened, so their UI implications are medium | official | partial: chars 0–200,000 of 244,359 (≈82%) over two reads; entries themselves not opened |
| 20 | GitHub releases (agno) | https://github.com/agno-agi/agno/releases | high | official release notes, v3.1.5 → v3.2.1 (latest, "17 Nov") | partial: first page only; the page shows no years |
| 21 | agent-ui README (open-source chat UI) | https://github.com/agno-agi/agent-ui | high for that OSS UI; medium as evidence about the hosted console | official README; source code not read | full README |
| 22 | Article: Agent-as-Judge evals in AgentOS (2025-12-23) | https://www.agno.com/articles/full-visibility-and-control-of-agent-as-judge-evaluations-in-agentos | medium | official blog; one sentence about the UI | full |
| 23 | Article: Track cost, tokens and latency per model and per component (2026-02-24) | https://www.agno.com/blog/track-cost-tokens-and-latency-per-model-and-per-component.md | medium | official blog; no UI details | full |

### 1b. Search summary only (未打开原文)

| # | source | URL | credibility | reason | how much read |
|---|---|---|---|---|---|
| 24 | Demo OS overview | https://docs.agno.com/demo-os/overview | medium | snippet: "Add OS, then Localhost at http://localhost:8000" | snippet only |
| 25 | API ref: List Sessions | https://docs.agno.com/api-reference/sessions/list-sessions | medium | snippet: paginated, filter by session type and component, sorting. `.md` fetch returned 404 | snippet only |
| 26 | API ref: Get Content Status | https://docs.agno.com/api-reference/knowledge/get-content-status | medium | snippet: status enum processing / completed / failed, with a status message on failure | snippet only |
| 27 | API ref: List Evaluation Runs | https://docs.agno.com/api-reference/evals/list-evaluation-runs | medium | snippet: filter by agent, team, workflow, model, eval type. `.md` returned 404 | snippet only |
| 28 | API ref: Get AgentOS Metrics | https://docs.agno.com/api-reference/metrics/get-agentos-metrics | medium | snippet: daily runs, sessions, users, token usage (input/output/cached), model breakdown, refresh on demand. `.md` returned 404 | snippet only |
| 29 | API ref: memory topics, user memory statistics; concepts memory overview | https://docs.agno.com/api-reference/memory/get-memory-topics ; https://docs.agno.com/api-reference/memory/get-user-memory-statistics ; https://docs.agno.com/concepts/memory/overview | medium | snippets: topics endpoint (filter by user_id); per-user statistics (paged); "best displayed on the Memories page of the AgentOS UI" | snippet only |
| 30 | AWS go-live connect guide | https://docs.agno.com/deploy/templates/aws/go-live/connect | medium | snippet: a Live endpoint must be publicly reachable, HTTPS, with a valid certificate | snippet only |
| 31 | Third-party pricing directories (aitoolsatlas.ai, modern-datatools.com, trustradius.com) | various | low | third-party, conflicting (4 seats, 14-day trial, "no free version") | snippet only |
| 32 | Releasebot Agno feed | https://releasebot.io/updates/agno | low | aggregator; gives the year: v3.2.0 = 12 Nov 2026, v3.2.1 = 17 Nov 2026 | snippet only |
| 33 | Search snippet attributed to #18 about the evals view | https://www.agno.com/products/control-plane | low | snippet said the view "lists eval runs by model and type, and opens one run's scores and logs", but the opened page #18 does not contain it, so 待确认 | snippet only |

### 1c. Attempted but not read, or not found

- `https://docs.agno.com/memory/overview.md` and `https://docs.agno.com/database/session-storage.md`: network error ("socket closed") twice each.
- `https://docs.agno.com/agent-os/introduction.md`: network error.
- Five API-reference `.md` URLs (sessions list, memory statistics, eval runs, metrics, knowledge list-content): HTTP 404. The reference path scheme has changed (a `/reference-api/schema/...` path appeared in search results).
- **Official video descriptions: not found.** No YouTube results. The doc pages embed about 20 MP4 clips (e.g. `agentos-chat`, `agentos-teams-chat`, `agentos-workflows-chat`, `agentos-session-management`, `memory-table-usage`, `agentos-knowledge`, `agentos-select-os`, `agent-os-connect-os`, `auth-on-connect-web`, `agentos-invite-member`, `roles`, `service-accounts`, `studio`, `trace-tree`, `traces-timeline-view`, `schedulesdemo`, `approvalsdemo`, `use-agentos-ui`). They were not watched, so whatever they show is not evidence here.
- Blog post "Your agents need a control plane, not a dashboard": not opened.

### 1d. Screenshots (reference only; in `E:\agentos\console\replica\screens\agno\`, do not commit or ship)

| ID | file | embedded in # | shows | build | data date in image |
|---|---|---|---|---|---|
| SS01 | 01-agentos-full-screenshot.png | 3 | Home dashboard, Settings sub-menu expanded, Enterprise badge | B | — |
| SS02 | 02-demo-os.png | 2 | Home dashboard; OS cards with tags and counts; Pro badge | B | — |
| SS03 | 03-traces-in-os.png | 2 | Trace span tree + span detail panel (no shell) | — | — |
| SS04 | 04-agentos-manage-knowledge.png | 7 | Knowledge table + knowledge-base selector open | B | 1 Jun 2026 |
| SS05 | 05-approval-required-chat.png | 9 | Chat page with an inline tool confirmation and an admin-approval callout | A | — |
| SS06 | 06-agentos-mcp.png | 15 | Manage OS › MCP, newest nav, URL bar visible | C | — |
| SS07 | 07-scheduler-table-runs-panel.png | 8 | Schedules table + side sheet on the RUNS tab | — | "24 Feb" |
| SS08 | 08-scheduler-create-dialog.png | 8 | Create Schedule modal (page title behind it: "Schedules") | A | — |
| SS09 | 09-traces-view-filter.png | 6 | SESSIONS / RUNS toggle (crop) | — | — |
| SS10 | 10-approvals-page.png | 9 | Approvals list + detail panel | A | 13 Mar 2026 |
| SS11 | 11-scheduler-table-sheet.png | 8 | Schedules table + side sheet on the DETAILS tab | — | "24 Feb" |
| SS12 | 12-agent-os-studio-versions-page.png | 10 | Studio component versions page | — | 27 May – 1 Jun 2026 |

---

## 2. Global shell

**Frame.** A fixed left sidebar, and a main area drawn as an inset, rounded, thin-bordered panel. All pages render inside that panel, which has its own top bar (SS01, SS02, SS04, SS05, SS06, SS10).

**Org / workspace switcher (sidebar top).** It shows an avatar tile with a letter, the org name (truncated), a plan badge (`Free` / `Pro` / `Enterprise`) and an up/down chevron. A collapse-sidebar icon button sits to its right (SS01, SS02, SS05). In build C (SS06) no plan badge is visible (待确认). The dropdown itself was never seen. 推断：依据 the chevron, it lists organisations.

**Collapsed state.** Only the collapse button was seen. What the sidebar looks like collapsed is unknown.

**Search.** Build C only: a field labelled `Search` with a `⌘+K` hint at the top of the sidebar (SS06). Its scope and results are not documented.

**Left nav, by build:**

| build | order (top → bottom) |
|---|---|
| A (SS05, SS10) | Home ─ Chat, Knowledge, Studio `ALPHA` ⌄, Memory, Evaluation, Sessions, Traces, Metrics, Approvals `ALPHA`, Scheduler ─ Settings ⌄ |
| B (SS01, SS02, SS04) | Home ─ Chat, Sessions, Traces, Studio ⌄, Memory, Knowledge, Metrics, Evaluation, Approvals, Scheduler ─ Settings ⌄ {Profile, Organization, OS & Security, Roles, Billing} |
| C (SS06) | [Search ⌘+K] Home, Primitives, Chat, Studio ⌄, Company ⌄, Manage OS ⌄ {MCP, User Management, Service Accounts, Roles, Audit Logs} · group **Observability** ⌃ {Sessions, Traces, Metrics ⌄} · group **Features** ⌃ {Learning ⌄, Memory, Evaluation, Knowledge, File System, Approvals, Scheduler, Queue} · Settings ⌄ |

- Thin dividers separate Home, the main group, and Settings (builds A and B). Build C uses titled, collapsible groups.
- Active item: icon and label turn the accent colour, with no filled pill. In build C the parent ("Manage OS") is also accented while a child is active. Sub-items are indented with a vertical guide line (SS01, SS06).
- Studio's children per the docs (#10): Agents, Teams, Workflows, Registry. 推断：依据 the Studio ⌄ chevron, these are its sub-nav.

**Sidebar footer.**
- Builds A and B: three icon links (docs, community/Discord, GitHub) separated by thin vertical dividers, then a user row (initials avatar, display name, ⋮ menu).
- Build C: text links `Ask your OS` and `Get help`, then a user row showing the email and ⋮ (SS06).
- The user-menu contents were never seen.

**Top bar (inside the main panel).**
- Left: the **OS switcher**, then the breadcrumb segments, separated by `/`. Examples: `Knowledge`, `Chat`, `Approvals`, `Manage OS / MCP`.
- Right: `REFRESH` (circular arrows) on every page. `GET SUPPORT` (envelope icon) appears in build B Pro and Enterprise screenshots, is absent on Free (build A), and is absent in build C, which has a "Get help" link in the sidebar instead. Plan gating vs a build change: 待确认.

**OS switcher and connection status.**
- The switcher shows an environment icon tile, the OS name, a status dot and an up/down chevron (SS01, SS02, SS04, SS05, SS06). #2 calls it the runtime selector in the header, where you "add local, staging, and production AgentOS endpoints and select one".
- Icons: globe vs laptop. 推断：globe = Live, laptop = Local, 依据 SS02, where an OS named as local has the laptop icon.
- Status dot: green vs red (SS01, SS02). 推断：green = reachable, red = unreachable, 依据 the colour and #3 "monitor connection health".
- "Add new OS" is reached from the dropdown or the top navigation (#4). The dropdown contents were never seen.
- The Home page also shows OS cards with `CURRENT OS` / `SWITCH TO OS` (see A04).
- The browser talks to the runtime directly (#3, #4). "Agno stores nothing but the endpoint" is a vendor claim seen only in a search summary.

**Theme.** All 12 screenshots are dark. No light theme or theme toggle was seen anywhere. Whether a light theme exists: unknown.

**Other.** In build A screenshots (SS05, SS10) a round avatar button floats at the bottom-right of the main panel. Its purpose is unknown (推断 a help or assistant launcher, or a browser overlay; 待确认).

---

## 3. Screen inventory

| ID | screen | how you get there (route if known) | purpose | layout (regions) | key components, fields, columns, actions | states seen | source # | confidence |
|---|---|---|---|---|---|---|---|---|
| A01 | Sign-in | os.agno.com (route unknown) | Authenticate before adding an OS | not seen | — | — | 4 | medium |
| A02 | Connect OS ("Add new OS") | OS switcher dropdown or top nav → `Add new OS` (#4). Label variants "Add OS" / "Connect OS" exist in snippets (#24), 待确认 | Register a runtime endpoint | Not seen (video only). 推断：modal dialog, 依据 the create form being a modal on the Scheduler (SS08) | Environment `Local` / `Live`; Endpoint URL (Local `http://localhost:7777`; Live = your HTTPS URL); OS Name (example "Development OS"); Tags (optional: dev, stg, prd); button `CONNECT`. JWT verification and key-pair generation can be set up here or later in Settings (#3) | Success: the OS appears on Home, status running, components listed, runtime data shown when configured (#4). Failure messages are not documented. Live needs HTTPS (#4, #30) and a paid plan (#17) | 4, 3, 17 | high (fields); layout unknown |
| A03 | OS switcher (runtime selector) | Top bar, left, on every page | Pick the active OS and see its health | Inline control followed by the breadcrumb | Env icon (globe / laptop), OS name, status dot, chevron. Dropdown not seen (推断 OS list + "Add new OS") | green / red dot | SS01, SS02, SS04, SS05, SS06; 2, 3 | high |
| A04 | Home (dashboard) | Sidebar `Home` (route unknown) | Overview of the selected OS's components and all connected OSes | One scrolling page of four collapsible sections, each a 3-column card grid with a `SHOW MORE (+N)` pill | Sections `AGENTS`, `TEAMS`, `WORKFLOWS`, `ALL OSES`. Component card: type icon tile, uppercase name (ellipsis), `CHAT`, `CONFIG`. OS card: env icon, name, tag chips (e.g. `PRD` plus a `+1` overflow), status dot, count chips (`N AGENTS`, `N TEAMS`, `N WORKFLOWS`); footer `EDIT`, `DELETE`, and either a `CURRENT OS` label or a `SWITCH TO OS` button | A red-dot OS card has no count chips (SS02; 推断 counts need a live connection) | SS01, SS02 | high |
| A05 | Edit / delete OS | Home › ALL OSES card › `EDIT` / `DELETE` | Change endpoint, name or tags; remove an OS | not seen. 推断 the same form as A02, plus a confirm step for delete | — | Only Owner may delete an AgentOS instance (#13) | SS01, SS02, 13 | medium |
| A06 | Chat | Sidebar `Chat`, or Home card `CHAT` (route unknown) | Run agents, teams and workflows interactively | (1) chat header row under the top bar; (2) centred message column; (3) a thin right rail listing the user's prompts (current one marked with an accent bar); (4) input pinned bottom-centre | Header left: type selector (`Agents` ⌄; the doc describes a toggle to Teams / Workflows), component selector (name ⌄), session title + ⋮. Header right: keyboard-icon button, `SEE CONFIG`, `SESSIONS` (history icon), `+ NEW SESSION` (primary, white). Messages: user turn (initial avatar + text); `N TOOL CALLED ›` chip; assistant turn (component icon + `Working… ⌄`); markdown body; tool-confirmation card (tool name in mono caps, ✕ / ✓ icon buttons, collapsible `ARGUMENTS` key: value); callout "approval by admin required … still pending" with `CHECK STATUS`. Input placeholder "Ask anything…" with a round send button. Studio components get a version dropdown (#10; position unknown) | streaming (`Working…`); waiting for user confirmation; pending admin approval. Streamed runs resume after a disconnect or refresh (#19, title only) | SS05; 3, 9, 10, 21 | high |
| A07 | Chat › session history | Chat header `SESSIONS` | Reopen an earlier conversation with the selected component | Not seen. 推断 a side panel or drawer, 依据 the side-panel pattern on other pages | 推断 session title + time | — | SS05 | medium |
| A08 | Component config view | Home card `CONFIG`; chat header `SEE CONFIG` | Read a component's configuration | Not seen. 推断 collapsible key-value sections like the Studio version panel (SS12: BASICS = name, model, instructions, tools, database; AGENT MEMORY …) | — | — | SS01, SS02, SS05, SS12 | medium |
| A09 | Sessions (list) | Sidebar `Sessions` (Observability group in build C) | Browse and query stored conversations across agents, teams and workflows | Not seen. 推断 a table with a right-hand detail panel, 依据 Approvals, Scheduler and Traces | Docs: sessions group runs under one session_id and capture messages, tool calls, metrics and summaries; they "can be queried and managed" (#3). API hints: filter by session type (agent/team/workflow) and component, pagination, sorting (#25 snippet); nested AND/OR/NOT search plus a filter schema (#20, v3.1.11); external-agent SDK named on reads (#19 title); single and bulk delete (#20) | Needs an AgentOS db (#2). User isolation limits data to the caller (#12) | 3, 2, 20, 25 | medium |
| A10 | Session detail | Sessions › row; also "open the resulting session" after a run (#15) | Read the transcript, runs, tools and metrics | Not seen. 推断 a run-by-run transcript (input, response, run_id, status, timestamp), 依据 the `get_session_runs` tool description in SS06 and #3 | — | — | 3, 15, SS06 | low |
| A11 | Traces (list) | Sidebar `Traces`; route `/traces` (#5) | Find runs to debug | Top: structured filter bar with autocomplete, and a date-range picker beside it; top-right `SESSIONS` / `RUNS` segmented toggle; list with a count label (`N traces`) | Filter fields: trace_id, run_id, session_id, name, status, user_id, agent_id, team_id, workflow_id, created_at, start_time, end_time, duration_ms. Operators `=` `!=` `>` `>=` `<` `<=` contains, startswith, `in` (support varies by field), combined with `AND` / `OR`, case-insensitive. Date presets from last 30 min to last 7 days, plus All time and custom start/end. Runs = individual executions; Sessions = traces grouped by session. **List columns: not documented** | Text filter and date range are mutually exclusive: applying one clears the other (#6). Needs `tracing=True` and a db (#2) | 5, 6, SS09, SS03 | high (columns unknown) |
| A12 | Trace detail | Traces › trace | Inspect the span tree and payloads | Left: span tree (Tree view), or a Waterfall view on a time axis (#3). Right: span detail panel | Tree row: span-type icon (team, model call, tool, agent; each its own colour), name, duration in seconds, token count on model spans, expand chevron. Detail: icon + name, `LATENCY n s`, status badge `✓ OK`, tabs `INFO` / `METADATA`, collapsible `INPUT` and `OUTPUT`, each with a `TEXT` / `MARKDOWN` toggle and a copy button | Span status OK / ERROR (#6). The waterfall shows start, duration and parallelism (#3) | SS03, 3, 6 | high |
| A13 | Memory | Sidebar `Memory` (Features group in build C) | Review what agents stored about each user | Not seen. 推断 a user list (user id, memory count, last updated) leading to a per-user memory table, 依据 the user-memory-statistics API (#29 snippet) and the clip name `memory-table-usage` (#3) | Memory = user ID, content, topics, timestamps, the input that produced it. Actions: view, create, edit, delete (#3) | Needs a db (#2); user isolation (#12) | 3, 2, 29 | medium |
| A14 | Learning | Sidebar `Learning ⌄` (build C) | Manage agent "learnings" | not seen | Pricing lists "learnings" among Free features (#17). Changelog: "Manage what your agents have learned with full CRUD" (2026-06-12, title only) | — | SS06, 17, 19 | medium |
| A15 | Knowledge (content list) | Sidebar `Knowledge` | Browse and manage the content of one knowledge base | Label `Knowledge` + KB selector dropdown at top; below it a card-framed table | KB selector option: KB name, `Db Id`, `Table`, ✓ on the selected one. Columns: [first column hidden by the open dropdown; 推断 name], `CONTENT TYPE` (icon + e.g. "Web"), `METADATA`, `STATUS` (badge `✓ COMPLETED`), `UPDATED AT` (sorted descending, accent arrow). Date format "1 Jun 2026, 12:08" | A KB appears only if a contents_db is attached (#7). Troubleshooting covers: KB not appearing, DB connection errors, content not found in search (#7) | SS04, 7, 3 | high |
| A16 | Knowledge › add content | Knowledge page (control not seen) | Ingest content | Not seen. 推断 a modal, as on the Scheduler | Sources: URL, file, text (#3); remote sources S3, GCS, SharePoint, GitHub, Azure Blob (API, #7); per-upload chunker / chunk size / overlap (#20 v3.1.12; UI 推断); HTTP 400 when there is no file, text or URL (#20) | PROCESSING → COMPLETED / FAILED with a status message (#26 snippet). "Monitor embedding status" (#3) | 3, 7, 20, 26 | medium |
| A17 | Evaluation (list) | Sidebar `Evaluation` | Review stored eval results | not seen | Types: Accuracy, Agent as judge, Reliability, Scorer, Performance (#11). "Monitor, filter, and drill into evaluations directly in the AgentOS UI" (#22). API filters: agent, team, workflow, model, eval type (#27 snippet) | Needs a db (#2) | 2, 11, 22, 27 | medium |
| A18 | Evaluation run detail | Evaluation › row (推断) | Scores and details of one eval run | not seen | 推断 scores or results per eval type. A snippet says "opens one run's scores and logs" (#33, 待确认) | — | 22, 33 | low |
| A19 | Metrics | Sidebar `Metrics` (build C: `Metrics ⌄`, i.e. it has children) | Aggregate usage over time | not seen | Backend series: daily sessions, runs, tokens, users, models, cost, duration, latency (#20, v3.2.0 `/os/metrics/*`); per-model and per-component cost, tokens, latency (#23); token_metrics input/output/cached (#28 snippet). Refresh runs in the background, with status polling (#20; #19 title) | Needs a db (#2) | 2, 20, 23, 28 | medium |
| A20 | Studio (builder) | Sidebar `Studio ⌄` → Agents / Teams / Workflows / Registry (#10) | Compose components, save drafts, publish | Not seen (video only). Doc: "live canvas … drag, drop, configure, deploy" (#3) | Agent: model, tools, instructions, plus knowledge and memory. Team leader modes: coordinate / route / broadcast / tasks. Workflow steps: loops, conditions, routers, parallel, CEL expressions. Registry: tools, models, DBs, schemas, knowledge, memory managers, session-summary managers (#10) | Needs a Registry and a sync db (#2). `ALPHA` in build A. Stale writes return 409 (#19 title, Studio 3.0) | 3, 10, SS05 | high (capabilities); layout unknown |
| A21 | Studio › component versions | Studio › Agents › an agent (in-page breadcrumb `‹ Agents / <name>`) | Manage versions; choose the one the API serves | Top: 3 stat tiles (`Agent Name`, `Agent ID`, `Active Version`). Left: card table with `N versions` and `+ PUBLISH NEW VERSION`. Right: version detail panel with close ✕ | Columns `NAME` (with a `● ACTIVE` badge), `VERSION`, `STAGE` (`DRAFT` outline / `● PUBLISHED`), `UPDATED AT`. Panel (collapsible sections): `BASICS` (NAME, MODEL → `PRIMARY` model + provider mark, INSTRUCTIONS, TOOLS chips, DATABASE), `AGENT MEMORY` (ENABLE AGENTIC MEMORY, UPDATE MEMORY ON RUN), more below. Footer: `DELETE` left; `EDIT`, `PUBLISH & SET AS ACTIVE` right. The doc also names Restore (opens a draft for editing) and Set Current (published versions only) | Field-level empty text "No database given yet". Drafts can be deleted; published versions are immutable and cannot be deleted (#10) | SS12, 10 | high |
| A22 | Studio › Registry | Studio ⌄ › Registry | Reusable building blocks | not seen | contents per #10 (see A20) | — | 10 | medium |
| A23 | Approvals | Sidebar `Approvals` (`ALPHA` in build A) | Resolve paused tool calls | Page title + `View: All` dropdown top-right. Left: card list. Right: detail panel | Card: tool name, argument preview (key: value), component chip, date, `DENY` / `APPROVE`. Detail: tool name + timestamp in UTC, ✕; `COMPONENT`; `TOOL ARGUMENTS` (JSON block); `TIMELINE` (events "Created Approval", "Requested approval", with times); sticky footer `DENY` / `APPROVE` (primary) | pending → resolved (#9). Needs `approvals:write`; user-scoped non-admin callers get 404 on resolve (#9). Claude/Codex permission requests also land here (#20) | SS10, 9, 20 | high |
| A24 | Scheduler | Sidebar `Scheduler` (the page title behind the SS08 modal reads "Schedules") | Cron automations that call agent, team or workflow endpoints | Card table whose header shows `N items in table` and `CREATE SCHEDULE` (primary). Clicking a row opens a right sheet with tabs `DETAILS` / `RUNS n` | Columns: `ENABLED` (toggle), `NAME`, `CRON`, `ENDPOINT` (mono), `NEXT RUN`, `UPDATED AT`. RUNS tab: collapsible run items (run UUID + status badge `SUCCESS`) with `INPUT` and `OUTPUT` (rendered markdown). DETAILS tab: editable form (A25 fields; the endpoint shows as a path text field) and a sticky footer: `DELETE`, `TRIGGER NOW` (primary) on the left; `CANCEL`, `SAVE` on the right | Enabled / disabled. A run can be "paused" waiting for human input and is not retried (#8). A schedule without cron runs only on manual trigger (#20). Needs a db and `scheduler=True` (#2). `SAVE` greyed out with no edits (SS11) | SS07, SS11, 8, 20 | high |
| A25 | Create Schedule (dialog) | Scheduler › `CREATE SCHEDULE` | Define a schedule | Centred modal over a dimmed page; close ⓧ; footer `CANCEL` / `CREATE SCHEDULE` (primary) | `NAME`; `CRON EXPRESSION` (example placeholder for hourly, helper "Format: minute hour day month weekday"); `ENDPOINT`: `TYPE` select + `SELECTION` select (disabled until a type is chosen), an "or" divider, then a custom URL; `HTTP METHOD` (default POST); `PAYLOAD` (info icon, `FORMAT` action, JSON textarea); `DESCRIPTION OPTIONAL`; `TIMEZONE` (default UTC, shown as "UTC UTC+0"); `Advanced Configuration` (collapsed; 推断 max retries and retry delay, 依据 the schedule fields in #8) | — | SS08, 8 | high |
| A26 | Company | Sidebar `Company ⌄` (build C) | CompanyOS: products, tasks, routines, notes | not seen | Release notes: Tasks (Backlog, Ready, Done, Cancelled; transitions; reopen); Routines (enabled/inactive, pause/resume, cancel, archive/restore, sortable by next run, schedule type, enabled); notes and task files (#20) | — | SS06, 20, 19 | medium |
| A27 | Primitives | Sidebar (build C) | 推断 a catalogue of agents, teams and workflows (possibly moved off Home) | not seen | — | — | SS06 | medium |
| A28 | File System | Sidebar (build C) | 推断 a file browser (company notes, task files) | not seen | — | — | SS06 | medium |
| A29 | Queue | Sidebar (build C) | 推断 the durable background-run queue, 依据 #20 mentions of a durable queue | not seen | — | — | SS06, 20 | medium |
| A30 | Manage OS › MCP | Route `/manage-os/mcp` (SS06) | Inspect the OS's MCP server | Page title; server card; a row of 4 stat tiles; collapsible `TOOLS` section as a 3-column card grid | Server card: icon, OS label, status dot, URL + copy, right-aligned caption. Tiles: `Server ID`, `Transport` (e.g. Streamable HTTP), `Version`, `Authentication` (e.g. OAuth 2.1, shield icon). Tool card: wrench icon, name + copy, 2-line description, `INSPECT` | — | SS06, 15 | high |
| A31 | Manage OS › User Management | Sidebar (build C) | Manage the OS's end users (推断) | not seen | #12 mentions a "User Management page at os.agno.com". Changelog: roles from your own DB, with an admin API and audit log (#19 title) | Disabled users get 403 (#12) | SS06, 12, 19 | medium |
| A32 | Manage OS › Service Accounts | Route `/manage-os/service-accounts` (#14) | Machine tokens for this OS | not seen | View active tokens, mint new ones, revoke (#14). Create flow per #15: create, choose an expiry, grant `agents:read` and `agents:run`. Token: `agno_pat_…`, shown once (only a hash is stored); default expiry 90 days, or custom, or never; scopes; names unique among active accounts (#14) | Token active / expired / revoked (#14) | 14, 15, SS06 | high (behaviour); layout unknown |
| A33 | Roles | Build B: Settings › Roles, `/settings/roles` (#13). Build C: Manage OS › Roles (SS06). Whether both exist: 待确认 | Default and custom roles | not seen | Owner / Administrator / Member capability matrix (see §5). A custom role = a name plus selected scopes (Enterprise) | Roles are enforced only when the OS runs with `authorization=True` (#13) | 13, SS01, SS06 | high |
| A34 | Manage OS › Audit Logs | Sidebar (build C) | Audit trail | not seen | An Enterprise item on pricing (#17); "audit trail" built in (#18) | — | SS06, 17, 18 | medium |
| A35 | Settings › Profile | Settings ⌄ › Profile | Personal profile | not seen | — | — | SS01 | medium |
| A36 | Settings › Organization | `/settings/organization` (#13) | Org details, members, role assignment | not seen | Invite members by email; separate several addresses with comma, Enter or Tab (#3). Assign a role to a user (#13) | Seat limits by plan (#17) | 3, 13, SS01 | high (actions); layout unknown |
| A37 | Settings › OS & Security | Settings ⌄ › `OS & Security` (written "OS Security" in #16, 待确认) | Per-OS authentication setup | not seen | Enable JWT verification; generate key pairs (#3); copy the "User JWT Token" (#16) | — | 3, 16, SS01 | high (actions); layout unknown |
| A38 | Settings › Billing | Settings ⌄ › Billing | Plan and payment | not seen | All roles can view billing; only Owner can update it (#13). Plans and add-ons per #17 | — | SS01, 13, 17 | medium |
| A39 | Ask your OS (OS Manager) | Sidebar footer `Ask your OS` (build C) | Chat with an ops assistant about this OS | not seen | Changelog: a read-only ops view reporting usage, latency, failures, schedules, evals (#19, 2026-07-27). OS Manager can list and run agents, answer docs questions, and set up Products and Routines (#19, #20) | — | SS06, 19, 20 | medium |
| A40 | Global search | Sidebar `Search ⌘+K` (build C) | Find and jump | not seen open | — | — | SS06 | medium |
| A41 | Get help / Get support | Build B top bar `GET SUPPORT`; build C sidebar `Get help` | Contact support | not seen | — | — | SS01, SS02, SS06 | medium |
| A42 | Org switcher | Sidebar top | Switch organisation; shows the plan | dropdown not seen | Avatar letter, org name, plan badge | — | SS01, SS02, SS05 | high |

---

## 4. Flows

Click counts count clicks only, not typing. Where a screen was not seen, the count is an estimate (推断).

| ID | goal | screens | happy-path clicks | edge cases | confidence |
|---|---|---|---|---|---|
| AF01 | Connect the first (local) OS | A01 → A03 dropdown or top nav → A02 → A04 | ≈3: `Add new OS` → `Local` → `CONNECT` (plus typing the endpoint, name and tags) | Runtime not running (the doc says to make sure it is running first; error UI unknown). Live needs HTTPS and a Pro plan (#17). JWT can be set up at connect time. CORS behaviour unknown | high (steps from #4); click count estimated |
| AF02 | Switch the active OS | any page → A03 dropdown → choose; or A04 › `SWITCH TO OS` | 2 via the switcher; 1 via a Home card | Target offline (red dot): what pages show afterwards is unknown. `REFRESH` re-fetches data | high (controls seen); dropdown inferred |
| AF03 | Chat with an agent | A04 card `CHAT` → A06 → send | 2 (`CHAT`, send) | No components registered (requirement #2). Studio component: pick a version (#10). Inline tool confirmation (✓ / ✕). Admin approval pending (`CHECK STATUS`). Team runs show delegation; workflows show steps. Stream resumes after refresh (#19) | high |
| AF04 | Continue an earlier conversation | A06 › `SESSIONS` → A07 → pick → send | ≈3 | Sessions of other users hidden by user isolation (#12). Starting fresh = `+ NEW SESSION` (1 click) | medium (panel not seen) |
| AF05 | Debug a run with traces | A11 → (filter query and/or date preset) → A12 → expand span → select span → `METADATA` tab | ≈4–6 | Tracing disabled (needs `tracing=True` + db). Empty range. Text filter vs date range clear each other. ERROR spans. Switch to `SESSIONS` view to group by session | high |
| AF06 | Resolve an approval | Requester: A06 inline ✓ / ✕. Admin: A23 › card `APPROVE` (or open detail → footer `APPROVE`). Requester: A06 `CHECK STATUS` | admin 2 (nav + `APPROVE`); requester 1 | Non-admin user-scoped caller cannot resolve (404). Audit-type approvals record without blocking. Each gated call has its own record (#19). `View` filter on the list | high |
| AF07 | Create a cron schedule | A24 → `CREATE SCHEDULE` → A25 → `CREATE SCHEDULE` | ≈5: open dialog, Type, Selection, (Timezone), submit | Empty cron = manual-only schedule (#20). Invalid cron: validation unknown. Scheduler not enabled on the OS (#2). Retries in Advanced Configuration (推断) | high (form seen) |
| AF08 | Run a schedule now and check the result | A24 › row → sheet `TRIGGER NOW` → `RUNS` tab → expand run | 4 | Run paused waiting for a human (#8). Failure badge values not seen. Disable through the `ENABLED` toggle (1 click) | high |
| AF09 | Add content to a knowledge base | A15 → KB selector → choose KB → add content (A16) → submit → watch STATUS | ≈5 (estimated) | KB missing without a contents_db (#7). FAILED with a message (#26). 400 if there is no file, text or URL (#20). Per-upload chunking (#20) | medium |
| AF10 | Review or edit a user's memories | A13 → pick user (推断) → edit / delete / create → save | ≈3–4 (estimated) | Needs a db. User isolation | low |
| AF11 | Publish a new agent version and serve it | Studio ⌄ › Agents → agent → A21 → `+ PUBLISH NEW VERSION`, or select a draft → `PUBLISH & SET AS ACTIVE`; then test in A06 with the version dropdown | ≈5 | Published versions are immutable and cannot be deleted. Only published versions can be current. Stale write → 409 (#19). Restore opens a draft (#10) | high |
| AF12 | Invite a member and give a role | Settings ⌄ › Organization (A36) → invite → emails (comma / Enter / Tab) → send → assign role | ≈5–6 (estimated) | Seat limit (Pro 3 seats, extra seats paid). Custom roles are Enterprise-only. Roles take effect only with `authorization=True` on the OS | medium (actions read; UI not seen) |
| AF13 | Create a machine token | Manage OS ⌄ › Service Accounts (A32) → create → name, expiry, scopes → create → copy the token shown once | ≈6–7 (estimated) | Shown once. Default 90-day expiry. A scoped caller can only grant scopes it already holds. Revocation is one-way (#14) | medium |
| AF14 | Turn on JWT authorization for an OS | At connect (A02), or Settings ⌄ › OS & Security (A37) → enable JWT verification → generate key pair → (configure the runtime outside the UI) → copy User JWT Token | unknown | 401 without a valid credential; 403 for missing scopes or a disabled user (#12) | medium |

---

## 5. Components and patterns

**Tables.**
- A card-framed table whose header row shows a count on the left (`1 items in table`, `5 versions`; counts are not singularised) and the primary action on the right (`CREATE SCHEDULE`, `+ PUBLISH NEW VERSION`) (SS07, SS11, SS12).
- Column headers are uppercase monospace. The sorted column has an accent arrow (SS04). The selected row has an accent-tinted background (SS07, SS11, SS12). Inline toggles appear in cells (SS07). Long cells truncate with an ellipsis.
- Clicking a row opens a **right-hand detail panel or sheet** beside the list, not a new page (Scheduler, Approvals, Studio versions, Traces).

**Detail panels (sheets).** Title and close ✕ at the top-right; optional tabs (underlined, uppercase mono, with a count pill such as `RUNS 2`); collapsible sections; a sticky footer with destructive and secondary actions on the left and primary actions on the right (SS11, SS12, SS10).

**Card grids.** 3 columns with a collapsible section header (chevron + uppercase mono title) and a `SHOW MORE (+N)` pill (SS01, SS02, SS06). Card kinds: component card, OS card, MCP tool card, approval card.

**Stat tiles.** A row of 3–4 tiles, each a small label over a large value (SS06 MCP; SS12 Agent Name / Agent ID / Active Version).

**Status badges and status values found.**

| domain | values | evidence |
|---|---|---|
| OS connection | green dot / red dot; `CURRENT OS` label | SS01, SS02 |
| Plan | `Free`, `Pro`, `Enterprise` | SS05, SS02, SS01 |
| Nav maturity | `ALPHA` | SS05, SS10 |
| Chat turn | `Working…` | SS05 |
| Run (generic) | PAUSED, CANCELLED, running | SS06 tool descriptions; #20 |
| Approval | pending → resolved (approve / reject; UI buttons say `DENY` / `APPROVE`); timeline events "Created Approval", "Requested approval" | #9, SS10 |
| Trace / span | `OK` (✓ badge), ERROR | SS03, #6 |
| Knowledge content | `COMPLETED` (✓ badge, seen); PROCESSING, FAILED (+ message) | SS04; #26 (snippet) |
| Schedule | enabled / disabled (toggle) | SS07 |
| Schedule run | `SUCCESS` (green text badge, seen); paused | SS07; #8 |
| Studio version | `DRAFT` (outline), `PUBLISHED` (● dot), `ACTIVE` (green ●) | SS12 |
| Service-account token | active, expired, revoked | #14 |
| Company task | Backlog, Ready, Done, Cancelled | #20 |
| Company routine | enabled / inactive, paused / resumed, archived | #20 |
| User | disabled (→ 403) | #12 |

**Chat message parts.**
- Seen in SS05: user turn (initial avatar + text); collapsed tool-call chip `N TOOL CALLED ›`; assistant turn header (component icon + run state `Working… ⌄`); markdown body; tool-confirmation card (tool name, ✕ / ✓, collapsible arguments); system callout (info icon, title, body, `CHECK STATUS`).
- Documented: team runs show delegation; workflow runs stream steps, output and completion (#3).
- Changelog title only: inline chart blocks (#19).
- From the OSS chat UI only (#21): reasoning steps, references/sources, images, video, audio.

**Trace parts.** A span tree with type icons (team, model call, tool, agent), durations and token counts; a waterfall view; a span panel with `INFO` / `METADATA` tabs and `INPUT` / `OUTPUT` blocks, each with a `TEXT` / `MARKDOWN` toggle and copy.

**Charts.** None were seen in any screenshot.
- Metrics dimensions available from the backend: daily sessions, runs, tokens (input / output / cached), users, models, cost, duration, latency; per model and per component (#20, #23, #28).
- Trace stats: latency and errors grouped by agent, team, workflow or endpoint (#19 title).
- Chart types and the time-range control are unknown.

**Forms (SS08, SS11).**
- Labels are uppercase mono with a leading icon (tag, clock, link, arrow, lines). An optional field says so in the label (`DESCRIPTION OPTIONAL`). Helper text sits under the input; placeholders show examples.
- Selects have up/down chevrons. A dependent select stays disabled with "Select type first". An "or" divider separates alternative inputs.
- The JSON editor has a `FORMAT` action. The timezone select shows abbreviation plus offset. `Advanced Configuration` is collapsible.
- Other forms (documented, not seen): Connect OS (Environment, Endpoint URL, OS Name, Tags); Invite (multi-email, comma / Enter / Tab separators); Custom role (name + scopes); Service account (name, expiry, scopes).

**Dialogs vs pages.**
- Modal: Create Schedule (SS08).
- Side panels / sheets: schedule details and runs, approval detail, Studio version detail, trace span detail.
- Popover dropdown with rich options (KB name + Db Id + Table + ✓) (SS04).
- Full pages: Home, Chat, the list pages, MCP, Studio versions.
- Connect OS: dialog vs page unknown.

**Segmented controls.** `TEXT` / `MARKDOWN` (SS03); `SESSIONS` / `RUNS` (SS09). The selected segment has a darker fill.

**Other recurring parts.**
- Copy icon buttons next to URLs, tool names and I/O blocks (SS03, SS06).
- JSON and code blocks in monospace on a slightly lighter surface (SS10, SS11).
- A vertical timeline with icon nodes (SS10).
- Breadcrumbs: in the top bar after the OS switcher, and in-page (`‹ Agents / <name>`, SS12).
- Tag chips with `+N` overflow (SS02); tool chips with a wrench icon (SS12).

**Empty and placeholder states.**
- Seen only at field level: "No database given yet" (SS12).
- Page-level empty states (no data, no db, tracing off, scheduler off, OS offline) were never seen. Their triggers are documented in #2 and #7; their UI is unknown.

**Role capability matrix (#13).**

| capability | Owner | Administrator | Member |
|---|---|---|---|
| Run agents / teams / workflows | ✓ | ✓ | ✓ |
| Create / update AgentOS resources | ✓ | ✓ | ✓ |
| Delete AgentOS resources | ✓ | ✓ | — |
| Create / update AgentOS instances | ✓ | ✓ | ✓ |
| Delete AgentOS instances | ✓ | — | — |
| Manage members and roles | ✓ | ✓ | — |
| Update organisation settings | ✓ | ✓ | — |
| View billing | ✓ | ✓ | ✓ |
| Update billing | ✓ | — | — |
| Delete the organisation | ✓ | — | — |

Scope names seen (#14, #9, #15): `agents:read`, `agents:run`, `teams:read`, `teams:run`, `workflows:read`, `workflows:run`, `sessions:read`, `sessions:write`, `config:read`, `knowledge:delete`, `approvals:write`, `service_accounts:write`, `agent_os:admin`.

---

## 6. Visual and UX style (general terms)

- **Theme:** dark only in every piece of evidence. Near-black page, the main content in an inset panel with a thin border and rounded corners, cards slightly lighter than the page with 1-px subtle borders.
- **Typography:** two families. A plain grotesk sans for body text, nav labels, names and values. **Uppercase monospace with letter-spacing** for section headers, column headers, field labels, buttons, badges, tabs and Home card titles. This mono-caps label style is the most distinctive trait.
- **Colour use:** one warm accent, used sparingly: active nav item, component icon tiles, selected-row tint, sort arrow, selected-option check, ALPHA badge. Status colour comes only from small dots and badges (green = connected / success / active; red = offline). Trace span types each get their own icon colour. Destructive actions (`DELETE`, `DENY`) are neutral outlines, not red.
- **Buttons:** small, uppercase mono, outlined or dark-filled. The primary button is solid white with dark text (`+ NEW SESSION`, `CREATE SCHEDULE`, `APPROVE`, `TRIGGER NOW`, `PUBLISH & SET AS ACTIVE`, `+ PUBLISH NEW VERSION`). Usually there is one primary per region.
- **Where primary actions sit:** at the right end of a list's card header or of the chat header. In panels and dialogs: footer right, with destructive or secondary actions on the left. Page-wide `REFRESH` sits top-right in the top bar.
- **Density:** medium. Tables have tall rows and generous padding; cards sit in a 3-column grid; side panels take about 45–50% of the width when open. Long names truncate with ellipses rather than wrapping.
- **Dates:** formats are inconsistent across pages ("1 Jun 2026, 12:08"; "13 Mar 2026"; "13 Mar 2026, 08:42 UTC"; "Jun 1, 2026"). Approvals show UTC explicitly.

---

## 7. Feature table

| feature | area | source # | confidence | notes |
|---|---|---|---|---|
| Left sidebar nav, grouped, with expandable items | shell | SS01; SS02; SS06 | high | Three builds differ in order and grouping (§2); newest seen = build C |
| Sidebar collapse button | shell | SS01; SS02; SS05; SS06 | medium | Button seen; collapsed look not seen (推断：依据 panel icon) |
| Org switcher with plan badge Free / Pro / Enterprise | shell | SS01; SS02; SS05 | high | Badge not visible in build C (待确认) |
| Global search with ⌘+K | shell | SS06 | high | Build C; scope unknown |
| OS switcher in the top bar: env icon, name, status dot, chevron | shell | SS01; SS02; SS04; SS06; 2 | high | Env icon meaning 推断：依据 SS02 |
| Breadcrumb after the OS switcher | shell | SS04; SS05; SS06 | high | |
| REFRESH button top-right on every page | shell | SS01; SS04; SS05; SS06; SS10 | high | 推断：依据 browser-side fetch from the runtime (#3); a manual re-fetch |
| GET SUPPORT button in the top bar | shell | SS01; SS02; SS04 | high | Only on build-B Pro/Enterprise shots; plan gating vs build change 待确认 |
| Sidebar footer icon links (docs, community, GitHub) | shell | SS01; SS02; SS05 | high | Builds A and B |
| User menu (avatar, name or email, ⋮) | shell | SS01; SS02; SS06 | high | Menu items unknown |
| ALPHA badges on Studio and Approvals | shell | SS05; SS10 | high | Build A only |
| Active nav = accent icon and label; parent group accented | shell | SS01; SS04; SS06 | high | |
| Dark theme | style | SS01–SS12 | high | No light theme or toggle seen |
| Floating round avatar button bottom-right | shell | SS05; SS10 | medium | Purpose unknown (待确认) |
| Add new OS: Environment Local / Live | connect | 4 | high | |
| Endpoint URL; Local default http://localhost:7777 | connect | 4; 21; 24 | high | #24 snippet says :8000 for the demo app (待确认) |
| OS Name field | connect | 4 | high | |
| Tags (optional dev / stg / prd), shown as chips with +N | connect | 4; SS02 | high | |
| CONNECT; browser connects straight to the runtime | connect | 4; 3 | high | "Stores only the endpoint" = vendor claim, search summary only |
| JWT verification and key pair at connect or later in Settings | connect | 3 | high | UI not seen (video only) |
| Live endpoint must be HTTPS | connect | 4; 2; 30 | high | #30 snippet adds public reachability and a valid certificate |
| Free plan = local OS only; live OS needs Pro | billing | 17 | high | Pro includes 1 live connection |
| Status dot green / red | connect | SS01; SS02 | high | Meaning 推断：依据 colour and #3 "connection health" |
| OS card counts (agents / teams / workflows) | home | SS02 | high | Absent on the red-dot card (推断 needs a connection) |
| OS card EDIT, DELETE, SWITCH TO OS, CURRENT OS | home | SS01; SS02 | high | |
| Only Owner deletes an OS instance | security | 13 | high | |
| Switch local ↔ production, monitor health | connect | 3; 2 | high | |
| Home sections AGENTS / TEAMS / WORKFLOWS / ALL OSES with SHOW MORE | home | SS01; SS02 | high | |
| Component card with CHAT and CONFIG | home | SS01; SS02 | high | |
| Per-entity UI metadata | home | 19 | medium | Changelog title 2026-06-02 |
| Chat header selectors: type › component › session title + ⋮ | chat | SS05; 3 | high | #3 text says "right panel" (待确认) |
| Chat header SEE CONFIG, SESSIONS, + NEW SESSION | chat | SS05 | high | |
| Keyboard-icon button in the chat header | chat | SS05 | medium | 推断：依据 icon, keyboard shortcuts |
| Tool calls collapsed into "N TOOL CALLED" chip | chat | SS05; 21 | high | |
| Assistant turn with "Working…" state, expandable | chat | SS05 | high | Expanded content unknown |
| Inline tool-confirmation card (✕ / ✓, ARGUMENTS) | chat | SS05 | high | |
| Admin-approval callout with CHECK STATUS | chat | SS05; 9 | high | |
| Right rail listing the user's prompts | chat | SS05 | medium | Jump behaviour 推断 |
| Input box with round send button | chat | SS05 | high | |
| Attachments (file / image / audio / video) | chat | 21 | low | Only the OSS UI lists multimodal; no attach control in SS05 |
| Reasoning steps display | chat | 21 | medium | OSS UI; console support 推断 |
| References / sources display | chat | 21; 15 | medium | |
| Team delegation and workflow step streaming; structured workflow input | chat | 3 | high | |
| Version dropdown for Studio components | chat | 10 | high | Position not seen |
| Inline chart blocks | chat | 19 | medium | Changelog title 2026-10-16 |
| Stream resumes after disconnect or refresh | chat | 19 | medium | Changelog title 2026-04-23 |
| Claude/Codex permission requests appear as PAUSED runs in Chat and Approvals | chat | 20 | high | v3.1.12 notes |
| Separate context per agent when switching | chat | 3 | high | |
| Sessions page: messages, tool calls, metrics, summaries; query and manage | sessions | 3; 2 | high | Layout unknown |
| Session filters: type, component; paging; sorting | sessions | 25 | medium | Snippet only |
| Advanced session search (nested AND / OR / NOT) | sessions | 20 | medium | API v3.1.11; UI 推断：依据 trace filter bar |
| Sessions name the SDK of external agents | sessions | 19 | medium | Changelog title |
| Session delete, single and bulk | sessions | 20 | medium | API; UI 推断 |
| Session detail as a run-by-run transcript | sessions | 3; SS06 | low | 推断：依据 get_session_runs description |
| Traces route /traces | traces | 5 | high | |
| Trace filter bar: field-operator-value, autocomplete, AND / OR | traces | 6 | high | 13 fields, 9 operators |
| Date presets + custom; exclusive with the text filter | traces | 6 | high | |
| SESSIONS / RUNS view toggle | traces | 6; SS09 | high | |
| Span tree with type icons, duration, tokens | traces | SS03; 3 | high | |
| Waterfall (timeline) view | traces | 3 | high | Visual not seen |
| Span panel: LATENCY, status, INFO / METADATA, INPUT / OUTPUT, TEXT / MARKDOWN, copy | traces | SS03 | high | |
| Trace status OK / ERROR | traces | 6; SS03 | high | |
| Latency and error stats by agent / team / workflow / endpoint | traces | 19 | medium | Changelog title 2026-07-27 |
| Trace list columns | traces | — | low | Not documented |
| Memory: per-user memories (content, topics, time, input), create / edit / delete | memory | 3 | high | Layout unknown |
| Memory user list with counts; topic filter | memory | 29 | low | 推断：依据 statistics and topics APIs (snippet only) |
| Learning section | memory | SS06; 17; 19 | medium | Name only |
| Knowledge base selector (name, Db Id, Table) | knowledge | SS04 | high | |
| Knowledge table: CONTENT TYPE, METADATA, STATUS, UPDATED AT (sortable) | knowledge | SS04 | high | First column hidden (推断 name) |
| Content status COMPLETED badge | knowledge | SS04 | high | |
| Content status PROCESSING / FAILED + message | knowledge | 26 | medium | Snippet only |
| Add content from URL, file, text | knowledge | 3 | high | Form not seen |
| Remote sources (S3, GCS, SharePoint, GitHub, Azure Blob) | knowledge | 7; 19 | medium | API mention; UI 推断 |
| Per-upload chunking options | knowledge | 20; 19 | medium | API; UI 推断 |
| Edit and delete content | knowledge | 7; 3 | high | |
| KB shown only with a contents_db | knowledge | 7 | high | |
| Evaluation page of stored results | evals | 2; 11 | high | Layout unknown |
| Eval types Accuracy, Agent as judge, Reliability, Scorer, Performance | evals | 11 | high | |
| Filter and drill into evals | evals | 22; 27 | medium | |
| Start an eval run from the UI | evals | — | low | Not found |
| Metrics page over db aggregates | metrics | 2 | high | Charts unknown |
| Daily series: sessions, runs, tokens, users, models, cost, duration, latency | metrics | 20 | medium | Endpoints v3.2.0; UI 推断 |
| Per-model and per-component cost / tokens / latency | metrics | 23 | medium | |
| Metrics refresh (on demand, background, status) | metrics | 20; 19; 28 | medium | |
| Metrics has sub-pages | metrics | SS06 | medium | Chevron only |
| Studio sub-pages Agents, Teams, Workflows, Registry | studio | 10 | high | |
| Visual canvas builder | studio | 3 | high | Not mentioned in newer #10 (待确认 still current) |
| Drafts vs published; Restore; Set Current | studio | 10 | high | |
| Versions page with tiles, table, stage badges, detail panel | studio | SS12 | high | UI says "Active", doc says "Current" (待确认) |
| Team modes and workflow step types | studio | 10 | high | |
| Drafts private until published; stale write → 409 | studio | 19 | medium | Changelog title 2026-08-24 |
| CONFIG / SEE CONFIG entry points | config | SS01; SS02; SS05 | high | |
| Config view content as key-value sections | config | SS12 | low | 推断：依据 Studio version panel |
| Approvals card list with DENY / APPROVE and View filter | approvals | SS10 | high | |
| Approval detail: COMPONENT, TOOL ARGUMENTS, TIMELINE | approvals | SS10; 9 | high | |
| View filter options beyond "All" | approvals | SS10 | low | 推断 pending / resolved |
| Blocking vs audit approvals | approvals | 9 | high | |
| Resolve needs approvals:write; user-scoped non-admin → 404 | approvals | 9 | high | |
| One approval record per gated tool call | approvals | 19 | medium | Changelog title 2026-10-08 |
| Schedules table: ENABLED, NAME, CRON, ENDPOINT, NEXT RUN, UPDATED AT | scheduler | SS07; SS11 | high | |
| Create Schedule modal fields | scheduler | SS08 | high | |
| Schedule sheet DETAILS (editable) / RUNS (count) | scheduler | SS11; SS07 | high | |
| Sheet footer DELETE, TRIGGER NOW, CANCEL, SAVE | scheduler | SS11 | high | |
| Run item: id, SUCCESS badge, INPUT, OUTPUT | scheduler | SS07; 8 | high | |
| Retry settings (max retries, retry delay) | scheduler | 8; SS08 | medium | Location under Advanced Configuration 推断 |
| Paused run state, not retried | scheduler | 8 | high | |
| Schedule without cron = manual trigger only | scheduler | 20; 19 | medium | API; UI 推断 |
| Timezone per schedule, default UTC | scheduler | 8; SS08 | high | |
| Company: products, tasks, routines, notes | company | SS06; 20 | medium | UI 推断 |
| Primitives page | shell | SS06 | medium | Name only |
| File System page | shell | SS06 | medium | Name only |
| Queue page | shell | SS06 | medium | Name only |
| MCP page: server card, tiles, tool cards with INSPECT | manage-os | SS06; 15 | high | |
| Service accounts: list, mint, revoke | manage-os | 14; 15 | high | Layout unknown |
| Token shown once; default 90-day expiry; scopes | manage-os | 14 | high | |
| User Management page | manage-os | SS06; 12 | medium | |
| Audit Logs page | manage-os | SS06; 17 | medium | Enterprise on pricing |
| Settings sub-pages Profile, Organization, OS & Security, Roles, Billing | settings | SS01 | high | Build B |
| Invite members by email (comma / Enter / Tab) | settings | 3 | high | |
| Default roles and capability matrix | settings | 13; 3 | high | |
| Custom roles = name + scopes (Enterprise) | settings | 13 | high | |
| Assign role to user on the Organization page | settings | 13 | high | |
| Copy User JWT Token in OS Security | settings | 16 | high | |
| Billing page (view: all roles; update: Owner) | billing | SS01; 13 | high | Content unknown |
| Plans Free $0 / Pro $150 per month / Enterprise custom | billing | 17 | high | |
| Pro: 3 seats; add-ons seat $30/mo, live connection $95/mo, SAML SSO $300/mo | billing | 17; 31 | high | #31 third-party says 4 seats (待确认; official page says 3) |
| Enterprise: end-user identity, audit logs, per-resource RBAC, self-hosted control plane | billing | 17; 18 | high | |
| Pro 14-day trial | billing | 31 | low | Third-party snippet only |
| Auth states 401 / 403 / filtered lists; user isolation | security | 12 | high | UI rendering unknown |
| Page requirements (db, tracing, registry, scheduler) | states | 2 | high | |
| "Not configured" page states | states | — | low | Not seen; 推断 |
| Field-level empty text ("No database given yet") | states | SS12 | high | |
| SAVE disabled until something changes | states | SS11 | medium | Greyed button seen; trigger 推断 |
| Ask your OS / OS Manager assistant | assistant | SS06; 19; 20 | medium | Entry seen; behaviour from changelog and release notes |

---

## 8. Unknowns

**Not verified (no screenshot, no doc body):**
1. **Sessions** list layout, columns and session detail. This matters for our threads view.
2. **Memory** layout: whether it is a user list then memories, or one flat table; the create/edit form.
3. **Evaluation** list columns, detail view, whether evals can be started from the UI, status values.
4. **Metrics** charts, chart types, time-range control, and the sub-pages under `Metrics ⌄` in build C.
5. **Traces** list columns; what the waterfall looks like; how ERROR spans are styled.
6. **Connect OS** visual form (dialog vs page), validation, failure and CORS messages. What a page shows when the selected OS is offline.
7. OS switcher and org switcher dropdown contents; user menu items; collapsed sidebar; ⌘K search behaviour.
8. Loading skeletons, page-level empty states, error banners. None were seen.
9. Light theme: no evidence either way.
10. Settings pages' contents (Profile, Organization members table, OS & Security, Billing); User Management, Audit Logs, Service Accounts layouts.
11. Build-C-only areas: Primitives, Company, Learning, File System, Queue. Only their names were seen.
12. Chat: attachment control, reasoning and references rendering, stop/cancel and regenerate controls, the session ⋮ menu items, the keyboard-icon button, where the version dropdown sits.
13. Exact routes. Confirmed only: `/traces`, `/settings/roles`, `/settings/organization`, `/manage-os/service-accounts`, `/manage-os/mcp`.
14. The `Version 4.1.4` tile on the MCP page (SS06), against a latest GitHub release of v3.2.1 (17 Nov). What that number refers to is unknown.
15. The purpose of the floating avatar button in build A.

**Conflicts (待确认):**
- Local default port: `7777` (#4, #21) vs `8000` (#24 snippet, demo app).
- Agent selection: "from the right panel" (#3 text) vs header selectors (SS05).
- Nav order and grouping differ across builds A, B and C. Which build is live today is unknown; C is the newest seen.
- Settings label: `OS & Security` (SS01) vs "OS Security" (#16).
- Approval action label: "reject" (#9) vs `DENY` (SS10).
- Served version: "Set Current" (#10) vs `ACTIVE` / `PUBLISH & SET AS ACTIVE` (SS12).
- Roles location: Settings › Roles (#13, SS01) vs Manage OS › Roles (SS06).
- Pro seats: 3 (#17, official) vs 4 (#31, third-party).
- A 14-day trial appears only in #31.
- Evals-view description in a snippet (#33) is not on the opened page (#18).
- `GET SUPPORT`: plan-gated or replaced by "Get help" in build C.
- The canvas builder (#3) is not mentioned in the newer Studio doc (#10).
