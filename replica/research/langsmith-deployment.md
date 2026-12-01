# LangSmith Deployment (now "Agent Server"): control-plane UI research

- Prepared: 2026-12-01. Line two (public sources only, no login, no sign-up, no browser session).
- Purpose: input to the replica recon step for `E:\agentos\console` (AgentOS Console redesign).
- Scope: the deployment control plane inside LangSmith (the workspace-level "Agent Servers" area) and the deployment-scoped screens reached from it: detail tabs, revisions, logs, monitoring, settings, assistants, threads and Studio. Agno is out of scope.
- Use: patterns only. UI labels are recorded as reference. We do not reuse their copy, product names, icons, logos or colours.

## 0. Read me first

- **Naming has changed twice.** It was "LangGraph Platform" until Oct 2025, then "LangSmith Deployment" (Oct 2025 note in #20). Current docs and the pricing table call the deployable unit an **Agent Server**, with the sidebar item **Agent Servers**, the button "+ Agent Server" and the "Agent Server Settings" page (#3–#6, #10, #16, #17, #23). The pricing FAQ and the changelog still say "LangSmith Deployment" in places (#10, #12), and #14 calls the agent-scoped view "Deployments". The exact current label is 待确认. The date of the latest rename comes only from a third-party snippet (#29).
- **The shell became agent-centric in Nov 2026.** The agent is now the core object (#11). Each Agent Server is bound to an agent and reports into one of that agent's environments: Production, Staging, Development or Local (#3, #14, #22). "Agent-based workspaces" were flagged beta (#30, snippet only).
- **Evidence quality.** I opened 23 pages (#1–#23) with a fetch tool. It returns a model-made extraction, not raw HTML, so labels may be slightly paraphrased. Labels confirmed in a screenshot are marked "(seen)". Sources #24–#33 are search snippets or titles only (未打开原文).
- **Screenshots.** Five were viewed and are stored in `E:\agentos\console\replica\screens\langsmith\` (02–06). None of the opened docs pages for the Agent Server screens embeds a screenshot. No public screenshot of the current Agent Servers list or detail page was found. Their layout therefore rests on doc text and is partly inferred.

### Screenshot index

| file | from | what it shows | era |
|---|---|---|---|
| 02-all-agents-list.png (img02) | #11 | "All agents" table, toolbar, 7-day metric columns, top bar right side | Nov 2026, light |
| 03-agent-dashboard.png (img03) | #11 | agent Overview: header chips, link row with "Agent Server · 1 active revision", activity charts, Models/Tools tables, evaluator charts, issues rail | Nov 2026, light |
| 04-ga2025-github-deploy.png (img04) | #20 | old full-page "Create New Deployment" form (GitHub source) | May 2025, dark |
| 05-ga2025-studio.png (img05) | #20 | Studio Graph mode: canvas, Input panel, thread pane | May 2025, dark |
| 06-agent-identifiers.png (img06) | #11 | agent header with the "Identifier" dropdown open (one identifier per environment, each with a copy button) | Nov 2026, light |
| (01 not downloaded) | #17 | docs images "agent switcher closed/open": TLS handshake failure on the docs image CDN, so only alt text was read | Nov 2026 |

Personal names that appear in owner chips are not transcribed.

---

## 1. Sources

### Opened and read

| # | source | URL | credibility | reason | how much read |
|---|---|---|---|---|---|
| 1 | Docs index (llms.txt) | https://docs.langchain.com/llms.txt | medium | official machine index; titles only | full (33 lines) |
| 2 | Docs sub-index "Agent Runtime / Deploy" | https://docs.langchain.com/_llms/agent-runtime/deploy.txt | medium | official index; titles plus one-line descriptions | partial: every non-reference line; API-reference lines filtered out |
| 3 | Create an Agent Server (Cloud) | https://docs.langchain.com/langsmith/deploy-to-cloud.md | high | official how-to, current wording | full (tool extraction) |
| 4 | Agent Server revisions | https://docs.langchain.com/langsmith/agent-server-revisions.md | high | official how-to | full (tool extraction) |
| 5 | Monitor an Agent Server | https://docs.langchain.com/langsmith/monitor-agent-server.md | high | official how-to | full (tool extraction) |
| 6 | Manage an Agent Server | https://docs.langchain.com/langsmith/manage-agent-server.md | high | official how-to | full (tool extraction) |
| 7 | Control plane (concept) | https://docs.langchain.com/langsmith/control-plane.md | high | official concept page | full (tool extraction) |
| 8 | Use Studio | https://docs.langchain.com/langsmith/use-studio.md | high | official how-to | full (tool extraction) |
| 9 | Manage assistants | https://docs.langchain.com/langsmith/configuration-cloud.md | high | official how-to | full (tool extraction) |
| 10 | Pricing | https://www.langchain.com/pricing | high | official price list | full (tool extraction; per-plan check marks lost in extraction) |
| 11 | Blog "We rebuilt LangSmith around the agent" (2026-11-16) | https://www.langchain.com/blog/we-rebuilt-langsmith-around-the-agent | medium for text; high for what its screenshots show | vendor marketing, but the screenshots are real UI | full (tool extraction) plus 3 screenshots viewed (img02, img03, img06) |
| 12 | LangSmith Cloud changelog | https://docs.langchain.com/langsmith/changelog.md | high | official release notes | partial: characters 0–200,000 of 436,387, i.e. entries 2026-10-19 to 2026-11-30; older entries not read |
| 13 | Agents (Agent Registry overview) | https://docs.langchain.com/langsmith/agents.md | high | official | full (tool extraction) |
| 14 | Agent environments | https://docs.langchain.com/langsmith/agent-environments.md | high | official | full (tool extraction) |
| 15 | Agent Server metrics (self-hosted reference) | https://docs.langchain.com/langsmith/self-hosted-agent-server-metrics.md | high for metric names; not a UI page | official reference | full (tool extraction) |
| 16 | Preview builds | https://docs.langchain.com/langsmith/preview-builds.md | high | official how-to (public beta feature) | full (tool extraction) |
| 17 | Navigate agents | https://docs.langchain.com/langsmith/navigate-agents.md | high | official; describes the app shell | full (tool extraction), including alt text of 2 images (images not downloaded) |
| 18 | Use threads | https://docs.langchain.com/langsmith/use-threads.md | high | official how-to | full (tool extraction) |
| 19 | Cloud platform features | https://docs.langchain.com/langsmith/cloud-platform-features.md | high | official reference | full (tool extraction) |
| 20 | Blog "LangGraph Platform is now Generally Available" (2025-05-14, with an Oct 2025 rename note) | https://www.langchain.com/blog/langgraph-platform-ga | medium for text; high for screenshots, but they show the 2025 UI | vendor marketing | full (tool extraction) plus 2 screenshots viewed (img04, img05) |
| 21 | API reference: Deployments v2, get revision | https://docs.langchain.com/api-reference/deployments-v2/get-revision.md | high | official API reference | partial: status enum and Revision schema only |
| 22 | API reference: Deployments v2, list deployments | https://docs.langchain.com/api-reference/deployments-v2/list-deployments.md | high | official API reference | partial: enums, Deployment fields, list filters |
| 23 | Deploy with control plane (self-hosted) | https://docs.langchain.com/langsmith/deploy-with-control-plane.md | high | official how-to | full (tool extraction) |

### Search summary only (未打开原文)

| # | source | URL | credibility | reason | how much read |
|---|---|---|---|---|---|
| 24 | Studio overview and quick start; support KB "Studio vs Agent Chat UI" | https://docs.langchain.com/langsmith/studio ; https://docs.langchain.com/langsmith/quick-start-studio ; https://support.langchain.com/articles/1353449293-langsmith-studio-vs-agent-chat-ui | medium | official, but only snippets seen | snippet only |
| 25 | Deploy guides that mention the "Agent Server details" view, copying the URL, and the Studio button at top right | https://docs.langchain.com/oss/python/langgraph/deploy ; https://docs.langchain.com/langsmith/deploy-vite-langsmith | medium | official; snippets | snippet only |
| 26 | Auth headers (X-Api-Key, X-Tenant-Id), `custom_url`, hybrid DNS | https://docs.langchain.com/langsmith/server-api-ref ; https://docs.langchain.com/langsmith/api-ref-control-plane ; https://docs.langchain.com/langsmith/deploy-hybrid.md | medium | official; snippets | snippet only |
| 27 | Cron jobs; Managed Deep Agents schedules | https://docs.langchain.com/langsmith/cron-jobs ; https://docs.langchain.com/langsmith/managed-deep-agents-schedules | medium | official; snippets | snippet only |
| 28 | Changelog announcement: LangGraph Platform renamed LangSmith Deployment, LangGraph Studio renamed LangSmith Studio | https://changelog.langchain.com/announcements/ann_NXVDQVGqbwBqW | medium | official; snippet | snippet only |
| 29 | PricingSaaS: "LangChain renamed LangSmith Deployment to Agent Server" (detected 2026-11-12) | https://pricingsaas.com/news/article/langchain-renamed-langsmith-deployment-to-agent-server | low | third party, single source | snippet only |
| 30 | Agent environments snippet (agent-based workspaces in beta); "Migrate to agent-based workspaces" (title) | https://docs.langchain.com/langsmith/agent-environments ; https://docs.langchain.com/langsmith/migrate-to-agent-based-workspaces | medium | official; snippet | snippet only |
| 31 | Enable self-hosted deployment (Enterprise; control plane, listener, operator) | https://docs.langchain.com/langsmith/enable-self-hosted-deployment | medium | official; snippet | snippet only |
| 32 | Agent Server changelog (0.19.0rc3 and others) | https://docs.langchain.com/langsmith/agent-server-changelog | medium | official; snippet | snippet only |
| 33 | Deployments v2 API page titles: list revision logs, list deployment logs, redeploy revision, interrupt deployment revision, create deployment revision | https://docs.langchain.com/api-reference/deployments-v2/redeploy-revision.md (and sibling pages) | medium | official; titles in search results only | title only |

### Failed or blocked (not used as sources; no workaround attempted)

- The "Get started" sub-index (`https://docs.langchain.com/_llms/agent-runtime/deploy/get-started.txt`) failed three times: twice with an empty body, then with a TLS failure.
- curl to docs.langchain.com stopped working after the 4th request (schannel TLS handshake failure, exit 35). I switched to the fetch tool.
- Docs image CDN (mintcdn.com) for #17: TLS handshake failure twice. Not downloaded.
- The fetch tool returned "Socket is closed" on several attempts. The retries that succeeded are listed above. The list-revisions page was never read; get-revision (#21) was read instead.
- Budget used: 38 page-fetch attempts in total (30 initially, plus 8 after the resume, failures included) and 5 image downloads.

---

## 2. Global shell

### 2.1 Frame (推断：依据 #12, #17, img02, img03; order 待确认)

```
+---------------------------+-----------------------------------------------------------------------+
| [Org / workspace menu v]  | [collapse] [agent icon  All agents  ^v] > Section     (search) [instance label] [Chat] |
+---------------------------+-----------------------------------------------------------------------+
| All agents  (or Overview) |                                                                       |
| Engine                    |   page header: title ............................ [primary action] [gear] |
| Studio                    |   tabs / toolbar                                                       |
| Tracing                   |   table / charts / panes                                               |
| Monitoring                |                                                                       |
| Agent Servers   (count)   |                                                                       |
| ...                       |                                                                       |
| (Settings opens its own layout or modal)                                                         |
+---------------------------+-----------------------------------------------------------------------+
```

### 2.2 Left sidebar

- **Org and workspace menu at the top.** A redesigned sidebar shipped to every workspace on 2026-10-19 to 26. Its organization-and-workspace menu at the top replaces the product wordmark (#12). This is the workspace/org switcher.
- **First row.** It reads "All agents" when no agent is selected and "Overview" inside an agent (#17).
- **Named sections:** Engine, Studio, Tracing, Monitoring, Agent Servers (#17). The vertical order is 待确认; the list above follows the order in #17's text.
- **Other destinations named in the changelog:** Home, onboarding, and a "Get started" checklist with an "Add alert" item (#12). A "Build" tab exists only in agent-based workspaces (#30, snippet).
- **Badge counts.** On the agent list, counts are hidden except on Agent Servers. With an agent selected, counts are scoped to that agent (#17).
- **Collapsed state.** A "panel collapse toggle" exists (#17). Workspace switching works in the collapsed sidebar; this was fixed 2026-10-26 to 11-02 (#12). Whether collapsed means an icon rail or fully hidden is 待确认.
- **Sections that need an agent** (Engine, Studio, Tracing, Monitoring) show "Pick an agent to view" with a searchable list, or "No agents available" (#17). Tracing shows "Connect an agent" to users with permission to create projects. Studio shows its own landing page (L21).

### 2.3 Top bar

- **Order, left to right (#17):** workspace switcher, panel collapse toggle, agent switcher. #12 places the org/workspace menu at the top of the sidebar. Both fit a layout where the sidebar header and the top bar share one row (推断).
- **Agent switcher (seen in img02, img03, img06):** agent icon, then "All agents" or the agent name, then an up/down chevron. It opens a popover with a search box above the agent list and a check mark on the selected agent (#17 alt text). It searches by name or ID (#12). Hovering the selected name shows an "X" that returns to All agents (#17).
- **Breadcrumb:** outside Overview, a breadcrumb after the switcher names the current section (#17).
- **Right side (seen in img02, img03):**
  - a search icon; the changelog says global search matches agent name or ID (#12)
  - a "LangSmith Cloud" label (推断：依据 its position; probably an instance or region indicator; undocumented)
  - a "Chat" button with a logo (推断：an in-product assistant; undocumented)
- **User menu and help menu:** not found. Settings has a "My account" section (#12).

### 2.4 Environment selector

- A button that shows the current environment and opens a list in the order "Production", "Staging", "Development", "Local". The list shows only environments that exist for the agent (#14). Environment names are fixed; custom names are not supported (#14).
- It appears on Tracing, Monitoring, alerts, Engine, Studio and Deployments (#14).
- **Defaults (#14):**
  - Studio and alerts default to Production.
  - Monitoring and Deployments default to the last-used environment, else Production.
  - Tracing defaults to last used, then Local, then the first environment.
  - The changelog (#12, 2026-11) instead says Tracing opens the highest environment that has traces (Production, then Staging, Development, Local). 待确认.
- **On Deployments,** "Local" is hidden, and a "Preview" entry appears when preview builds are on and the agent has previews (#14).

### 2.5 Search

- Global search by agent name or ID (#12). The agents table has "Search by name..." (seen in img02). The agent switcher has its own search (#17).
- No UI search for Agent Servers, threads or runs was found. Thread text search exists only as an API behind a feature flag (#12).

### 2.6 Settings (conflict, 待确认)

- #17: Settings uses its own layout. The agent switcher is removed, the nav splits into "Organizations" and "Workspace", and a "Back to LangSmith" link returns to the agent views.
- #12 (2026-11-09 to 16): Settings opens in a modal with a sidebar search box and a "My account" section. Pages are grouped under headings such as "Permissions" and "Models".
- Also from #12: "Teams" was renamed "User Groups". An agent's settings menu has an "API keys" item that binds service keys to each environment of an external agent.

### 2.7 Routes

- `/o/<workspaceId>/a/<agentIdentifier>/...`; `/a/-` is the All agents view (#17). The identifier, not the display name, appears in the URL.
- Routes for Agent Server screens: not found.
- Studio against a local server uses a `/studio?baseUrl=<local URL>` style link (#24/#25, snippet only).

### 2.8 Where deployments sit in the nav

- **Workspace level:** the sidebar item "Agent Servers" leads to the list (L04) (#3–#6, #17, #23). In 2025 the equivalent create page was titled "Create New Deployment" (img04).
- **Agent level:** the agent Overview link row shows "Agent Server · N active revision" (seen in img03). It leads to Agent Servers and environments and is disabled for agents built in Studio (#17). There is also an agent-scoped "Deployments" view or section with the environment selector (#14, #12) (L32).

---

## 3. Screen inventory

Confidence follows the brief: high = doc body or screenshot; medium = name only or layout inferred; low = mostly inferred.

| ID | screen | how you get there (route if known) | purpose | layout | key components, fields, columns, actions | states seen | source # | confidence |
|---|---|---|---|---|---|---|---|---|
| L01 | All agents (agent list) | sidebar first row "All agents", or switcher then "All agents"; `/o/<ws>/a/-` | browse every agent with 7-day health | top bar, toolbar, full-width table | Toolbar (seen): "+ Agent" (primary, far left), "Search by name..." (name or ID per #12), "Columns" (column chooser), "Filter" (Owner filter per #12), "About these metrics" (info). Columns (seen): Agent (avatar or initials plus name; a count chip in the header), Most Recent Run (relative time), Trace Count (7d) (grey pill), Total Cost (7d), Error Rate (7d) (tinted pill), P50 Latency (7d), P99 Latency (7d) (pills with a stopwatch icon), Total Tokens (7d). One row name ends in "(Preview)" (推断：preview environment or build). | Empty workspace shows a get-started screen (#17). #17 says "one card per agent" while img02 and #12 show a table: 待确认. | #17, #12, #11 (img02) | high |
| L02 | Agent switcher (popover) | click the switcher in the top bar | jump between agents | popover | search box above the list; check mark on the selected agent; hover the selected name, then "X" clears the selection | none described | #17, #12 | high |
| L03 | Agent Overview | pick an agent; `/o/<ws>/a/<agentIdentifier>` | agent home: identity, runtime, 7-day activity, issues | header block, link row, two-column body (main area plus right rail) | **Header (seen):** agent name; "ID" badge (copies the UUID); "Identifier" dropdown listing one identifier per environment with a copy button each (img06), in the pattern `agent:<id>:env:<env>` (truncated in the image); runtime chip (Agent Server); owner chip; gear icon at far right. **Link row (seen):** "Tracing" plus last-trace time; "Engine"; "Agent Server" plus "N active revision". **Body (seen):** description with "Read more"; "Activity · 7 days" with Trace count (succeeded/failed, Success/Error lines), Trace latency (P50/P99) and Cost (total); "Models · 7 days" table (MODEL / CALLS / SHARE bar); "Tools · 7 days" table (TOOL / CALLS / SHARE, "…N+ more"); "Online Evaluators · 7 days" mini charts (average score over time, feedback entries); right rail "Engine" issue cards (coloured category tag, title link, "N affected traces"). | "No traces yet" for agents with no production trace in 30 days (#12); "Try again" on load failure (#12); coding agents get a usage and PR-outcomes variant (#17, #11); alert settings move to the bottom of Overview for agent-environment deployments (#12) | #17, #11 (img03, img06), #12 | high |
| L04 | Agent Servers list | sidebar "Agent Servers" (shows a count badge) | list every deployment in the workspace | page header (title, "+ Agent Server" at top right) plus a list or table | Row menu icon then "Delete" (confirmation modal); row click opens L06. Columns not found (推断：name, type/tier, status, URL, latest/active revision, updated, preview flag; 依据 Deployment fields in #22: name/display_name, deployment_type, deployment_tier, status, url, latest_revision_id, active_revision_id, updated_at, is_preview). Filters not found (推断：依据 #22 list filters: name contains, status, deployment type, tags, image version, agent, agent environment). | No servers: its own empty page (#17, content not described). Deleting: the row disappears at once, cleanup is staged, and the name stays reserved until done (#6). | #3, #6, #17, #22, #23 | medium |
| L05 | Create Agent Server | L04 "+ Agent Server" | create a deployment | 2026: "Create Agent Server" pane (#3) or "configuration panel" (#23); #12 says "create page". Pane vs page is 待确认. In 2025 it was a full page "Create New Deployment" with two-column sections: section title and help text on the left, fields on the right (img04). | **Cloud, in order (#3):** "Source" selector "GitHub repository" / "Docker image" (when shown); GitHub authorization if prompted; repository picker; Name; "Git Ref (Branch or Tag)"; config file path (e.g. `langgraph.json`); "Automatically update Agent Server on push to branch" (branch only); Agent Server type "Serverless" / "Dedicated"; shareable through Studio; environment variables and secrets; "Submit". **Also:** Serverless "Scale down after" 1 hour / 1 day / 1 week (default 1 week) at creation (#19); "This is a Managed Deep Agent project" checkbox for GitHub repos (#12); on AWS the create page shows a "Serverless" option and scaling settings (#12). **2025 (img04):** GitHub account dropdown plus "Select a repo..." search; "Name" (required asterisk, pre-filled); "Git Branch"; "LangGraph API config file"; checkbox "Automatically update deployment on push to branch"; "Resource tags" (key:value chips with x, plus a + button); "Deployment type" dropdown ("Development": 1 container, 1 CPU, 1 GB memory, no storage backups; "Production" autoscales); checkbox "Shareable through LangGraph Studio". **Self-hosted (#23):** "Image URL", "Listener/Compute ID", "Namespace", environment variables, "Submit". | After Submit the server is queued for provisioning (#3). The first deploy is slower because a database is created (#7, #23). Validation: config path must include the file name; auto-update is unavailable for tags (#3); duplicate env var names return an error (#12). | #3, #12, #19, #20 (img04), #23 | high |
| L06 | Agent Server detail | L04 row click; agent Overview "Agent Server" link | one deployment: URL, revisions, tabs | header (name, actions at top right), details area, tabs (推断：依据 tab names in several sources) | **Top right:** "Studio" (#25, snippet), "+ New Revision" (#4), gear icon "Agent Server Settings" (#6, #16). "Agent Server details" view with the URL row and a copy action (#25, snippet; API `url` field in #22). "Stop" control halts all in-flight runs; Workspace Admins only by default (#12; placement unknown). Revisions table (#4, #5). **Tabs named in sources:** "Overview" (#12), "Monitoring" (#5, #12), "Logs" (#12), "Assistants" (#9), "Threads" (#18); full set and order 待确认. Warning about recent Postgres OOM events with a "Change database size" button (#12). Environment entries Production / Staging / Development (/ Preview) (#14; 推断 a selector). | Monitoring tab hidden on agent-environment deployments (#12). Logs tab errored on Azure until fixed in 2026-10 (#12). Assistants/Threads tables show "Deployment not responding" after 30 s and keep retrying (#12). | #4, #5, #6, #9, #12, #16, #18, #25 | medium |
| L07 | Revisions table | inside L06 | build and deploy history | table | Row click opens L08. Row menu icon then "Interrupt", then the confirmation "Interrupt revision" (#4). Columns not described (推断：status, created time, commit title/SHA, git ref or image; 依据 #21 fields repo_ref, repo_commit_sha, repo_commit_title, image_uri, status, status_message, created_at). API returns newest first (#33/#28 snippet). | Status enum in 5.2 (13 values; UI wording unknown). Rapid pushes queue up and only the latest commit is built (#6). Interrupt is for stuck revisions; the doc warns behaviour is undefined and the feature may be removed (#4). | #4, #5, #6, #21 | high |
| L08 | Revision details panel (build and server logs) | L07 row click | read the logs of one revision | details panel with tabs (推断 side panel) | Tabs "Build" (selected by default; build logs) and "Server" (server logs). Date/time range picker, default "Last 7 days". No other UI controls described; the CLI offers build/server type, follow, start time, level and a search string (#5). | Server logs appear only after the revision is deployed (#5). BYOC reads logs from the customer's cloud (#12). | #5, #12 | high |
| L09 | "Logs" tab (deployment-wide) | L06 tab "Logs" | deployment and build logs | tab | not described | errored on Azure before the 2026-10-26 to 11-02 fix (#12) | #12 | medium; relation to L08 待确认 |
| L10 | New Revision modal | L06 "+ New Revision" | ship a code or config change | modal form | Config file path (GitHub) or "Image URL" (self-hosted, #23); shareable through Studio; env vars and secrets rows (add / remove / update; stored values hidden; leave "Unchanged" to keep); "Submit". Pasting a .env file updates existing rows (#12). | Queued after Submit (#4). Revision forms never show stored secret values (#12). Duplicate names are rejected (#12). | #4, #12, #23 | high |
| L11 | Monitoring tab | L06 tab "Monitoring" | deployment health | time-range picker plus chart grid (推断 grid) | Default range "Last 15 minutes" (#5). **Charts (#7):** CPU and memory usage, container restart count, replica count, Postgres CPU / memory / disk, queue pending and active runs, API success count, error count and latency. **Also (#12):** "Postgres Out-of-Memory Restarts" (Cloud SQL); a Workers section with "Longest Wait to Start by Priority", "Runs Ready to Start by Priority" and "Running Runs by Priority" (only when a priority callback is set); Azure set: CPU, memory, restarts, replicas, requests, latency, run queue. Underlying metrics in #15 (HTTP requests and latency, queue wait, pending/running runs, workers max/active/available, Postgres and Redis pool). | Hidden on agent-environment deployments (#12). OOM warning (#12). | #5, #7, #12, #15 | high |
| L12 | Agent Server Settings | L06 gear icon (top right) | change source, automation and options | settings page or panel with sections (推断 one scrolling page; 依据 "scroll to the Preview Builds section" in #16) | "Change repository" (button); "Git Ref (Branch or Tag)"; "Deploy on push" toggle (branch only); "Preview Builds" section (L14); "Workload Identity" section (keyless cloud access, #12); "Scaling" (#12 for BYOC: Settings > Scaling); extra ServiceAccounts and SecretProviderClasses for self-hosted operator deployments (#12); Save. | Changing the repo validates app access and the config file; saving does not create a revision (#6). Secret values show as `***` to users who cannot update the deployment (#12). | #6, #12, #16 | high |
| L13 | Scaling dialog | from Settings, and 推断 from "Change database size" | resize, scale-down | dialog | Serverless: "Scale down after" "1 hour" / "1 day" / "1 week" (default). Dedicated: compute size and database size set independently (S / M / L). A size change rolls out as a new revision and keeps threads, checkpoints and the URL. | Agent Server type cannot be changed. Scale-to-zero is beta. | #19, #12 | high |
| L14 | Preview Builds section | L12, then "Preview Builds" | per-pull-request preview servers | form section | "Enable preview builds"; "Base Branch" (blank uses the server's Git ref); "Create Previews For": "Every pull request" / "Labeled pull requests" with "Trigger Label"; "Idle Timeout (Hours)"; "Preview Limit"; "Save" | Public beta; Cloud plus GitHub only; PRs from forks excluded; PRs over the limit get no preview | #16 | high |
| L15 | Preview Agent Servers (how they show) | created per PR | test a PR before merge | not described | API flag `is_preview` (#22). The agent's Deployments view shows a "Preview" entry (#14). The All agents table shows a "(Preview)" row (img02; 推断 this is a preview). | Deleted when the PR closes, the label is removed, the idle timeout passes, or manually. Deleting the parent deletes all previews. A preview inherits secrets at creation only. | #14, #16, #22, #11 | medium |
| L16 | Assistants tab | L06 tab "Assistants" | manage assistants (saved configs of a graph) | toolbar plus table | "+ Assistant"; row checkbox (one at a time) then "Delete", confirmed with "Delete" in a dialog; row click opens the "Edit assistant" pane; per-row "Studio" action. Columns not described. | The default assistant of each graph cannot be deleted. "Deployment not responding" after a 30 s timeout (#12). | #9, #12 | high |
| L17 | Create assistant form | L16 "+ Assistant" | new assistant | form (pane or dialog 待确认) | select graph; name; description; configuration form generated from the graph's config/context schema; "Create assistant", which then opens Studio | none described | #9 | high |
| L18 | Edit assistant pane | L16 row click | edit an assistant | side pane | name, description, configuration; "Save" creates a new version and makes it active | none described | #9 | high |
| L19 | Threads tab | L06 tab "Threads" | browse and create threads (conversations) | filter in the top bar plus a table | "+ New thread" (optional metadata or initial state, then "Create thread"); status filter idle / busy / interrupted / error; sortable columns via a header arrow: thread_id, status, created_at, updated_at; row click opens L20 | "Deployment not responding" after 30 s (#12) | #18, #12 | high |
| L20 | Thread detail | L19 row click | inspect current state | not described (推断 side panel) | current state; "Open in Studio" for full history and checkpoints | none described | #18 | medium |
| L21 | Studio landing ("Agent Studio") | sidebar "Studio" with no agent selected | choose how to start | empty state with three calls to action | "Build a new agent", "Connect a local server", "Select existing agent" | The no-code builder is Cloud-only (#24, snippet) | #17, #24 | high |
| L22 | Studio, Graph mode | L06 "Studio"; L16 row "Studio"; L20 "Open in Studio"; sidebar Studio with an agent selected | visual run and debug | "Graph" / "Chat" tabs. Left: graph canvas above the "Input" panel. Right: thread and "Interact and Trace" side panel, which can be hidden. | **Canvas:** nodes and edges, with dashed conditional edges (img05). ToolNode shows a wrench icon and tool count, with a hover card (#12). Canvas buttons "Memory" and "Interrupts" (img05, 2025). **Input:** form generated from the state schema; "View Raw" (JSON); up/down arrows recall earlier inputs; "+ Message"; "Required" tags (img05). **Run controls:** "Submit" split button (dropdown holds the streaming toggle); "Cancel"; "Interrupt" sets a breakpoint before or after a node. Bottom left: "Manage Assistants" / settings, showing the active assistant's name. **Right pane:** thread dropdown, "+ New Thread", detail slider, "Pretty" / "JSON", collapsible turns ("TURN 1"). Per node: "Edit node state", then "Fork"; "Re-run from here"; "View state"; "View LLM run" (img05). "Continue" after a breakpoint. "Hide side panel" / "Show side panel" (#12). | At a breakpoint, "Continue" resumes. With no thread selected, Submit creates a thread. Tool calls needing approval show approve / edit / reject cards (#12). | #8, #12, #20 (img05) | high |
| L23 | Studio, Chat mode | "Chat" tab | conversational testing | conversation in the centre with the composer at the bottom; thread list on the right | composer plus "Send message"; assistant dropdown at the top; "Show tool calls" toggle; "Edit node state" under a human message forks the conversation; retry icon under an AI message; "+" for a new thread; "Cancel"; threads ordered most recently updated first (#12) | Only for graphs whose state holds messages (#24, snippet). Approval cards (#12). | #8, #12 | high |
| L24 | Manage Assistants modal (Studio) | Studio bottom left "Manage Assistants" | manage assistants and versions | modal: assistant and version list plus editor | select assistant and version; "Active" toggle; "Default configuration" option (edits apply to the run only); edit then "Save" (new version); "Create new assistant"; "Delete Assistant" confirmed with "Delete" | Versions cannot be deleted one by one | #8, #9 | high |
| L25 | Crons | none found | — | — | No cron UI in any source read. Crons are API-only (#27). Deleting an assistant deletes its crons (#9). An enabled cron pre-warms a scaled-down serverless server 10 min ahead (#19). | — | #9, #19, #27 | low (absence inferred) |
| L26 | GitHub connection | inside L05 when prompted; GitHub-side settings | grant repository access | external GitHub app install plus an in-app picker | GitHub app ("hosted-langserve") authorized once per workspace by a GitHub org owner or admin. Access is managed on GitHub (Settings > Applications > Configure, then "All repositories" / "Only select repositories", then Save), and the picker refreshes (#3). Azure create form: "GitHub connection" plus repository picker (#12). Coding agents: a "GitHub connections" dialog from the Overview header (#12). | A transferred repo needs access granted again (#6) | #3, #6, #12 | high |
| L27 | API keys | Settings (Organizations / Workspace) | access the Agent Server API | not read | Agent Server API calls use a LangSmith API key in `X-Api-Key`; the control-plane API also needs a workspace ID header (#26, snippet). Agent settings menu "API keys" binds service keys per environment of external agents (#12). Admin API titles include service keys and personal access tokens (#1). | No deployment-scoped key found | #1, #12, #26 | medium |
| L28 | Env vars and secrets | L05 and L10 forms | runtime configuration | key/value rows inside forms | add / remove / update; stored values hidden ("Unchanged"); paste a .env file; `***` for read-only users; workload identity instead of stored cloud keys (#12). Tracing and API-key variables are set automatically (#7, #23). | Cloud "deployable secrets" routes return 404 (#12) | #3, #4, #7, #12, #23 | high |
| L29 | Custom domains | none found | — | — | Not found for Cloud. The Deployment object has `source_config.custom_url` (#22); behaviour not read. Hybrid: DNS and ingress hostname are not managed by LangSmith (#26, snippet). | — | #22, #26 | low |
| L30 | Usage and billing | Settings (推断) | cost of Agent Servers | not read | UI not read. Pricing facts in #10 (see F109, F110). Admin API titles include org usage, granular usage, CSV export and billing info (#1). | — | #1, #10 | low |
| L31 | Settings shell | sidebar or menu (推断) | organization and workspace administration | own layout vs modal, 待确认 (see 2.6) | "Organizations" / "Workspace" nav, "Back to LangSmith" (#17); or a modal with sidebar search, "My account", groups "Permissions" and "Models" (#12) | — | #17, #12 | medium |
| L32 | Agent-level "Deployments" view | agent selected, then Deployments (#14); agent analytics "Deployments" section (#12) | an agent's Agent Servers by environment | environment selector plus content (layout not found) | Environment selector Production / Staging / Development (plus Preview), with Local hidden; default is last used, else Production | — | #14, #12 | medium |
| L33 | Engine / Tracing / agent Monitoring sections (adjacent, out of scope) | sidebar | observability | — | Listed for nav completeness. Environment selector present. With no agent: "Pick an agent to view" / "No agents available"; Tracing: "Connect an agent". | empty states as listed | #14, #17 | high |

Screens by confidence: high 22, medium 8, low 3.

---

## 4. Flows

Click counts are estimates from the documented steps, not measurements (推断：依据 step lists in the cited docs). They count clicks and selections but not typing, and assume defaults are accepted and the GitHub app is already authorized.

### LF01: Create a Cloud Agent Server from GitHub
- **Goal:** get a repo running as a hosted server.
- **Path:** sidebar "Agent Servers" (L04), "+ Agent Server", Create pane (L05): pick repo, enter name, git ref and config path, choose type and the Studio-shareable option, add env vars, "Submit". Then L06, where the first revision moves through QUEUED … DEPLOYED.
- **Clicks:** about 6–8 plus 3–4 text fields.
- **Edge cases:**
  - GitHub app not yet authorized (needs a GitHub org owner or admin; leaves the app)
  - repo missing from the picker ("Only select repositories")
  - tag ref (no auto-update)
  - config path without a file name
  - plan below Plus (#3, #10)
  - name still reserved by a server that is being deleted (#6)
  - BUILD_FAILED / DEPLOY_FAILED (go to LF04)
  - slow first deploy while the database is created (AWAITING_DATABASE)
  - duplicate env var names
- **Sources:** #3, #6, #7, #10, #12, #21, #22

### LF02: Create a self-hosted Agent Server from a Docker image
- **Goal:** run a prebuilt image on our own cluster.
- **Path:** build and push the image outside the UI, then L04 "+ Agent Server", configuration panel ("Image URL", "Listener/Compute ID", "Namespace", env vars), "Submit", then L06.
- **Clicks:** about 4–5 plus 3 text fields.
- **Edge cases:**
  - private registry needs pull secrets set at infrastructure level
  - Enterprise plan only (#10; #31 snippet)
  - first deploy slower
  - name, type and resources are not described for this form
- **Sources:** #23, #10, #31

### LF03: Ship a change (new revision)
- **Goal:** deploy new code or config.
- **Path A (automatic):** push to a branch with "Deploy on push" on. A new revision is created with no clicks.
- **Path B (manual):** L04, row, L06 "+ New Revision", modal L10 (config path or "Image URL", env/secrets, "Unchanged" keeps stored values), "Submit". A new row appears in L07.
- **Clicks (B):** 4.
- **Edge cases:**
  - rapid pushes: only the latest queued commit is built (推断：the skipped ones show SKIPPED; 依据 #6 and the #21 enum)
  - creating or deleting a branch or tag does not trigger a build
  - tags never auto-deploy
  - stuck revision: row menu, "Interrupt", "Interrupt revision" (undefined behaviour warning)
  - secret values never shown
- **Sources:** #4, #6, #21, #23

### LF04: Diagnose a failed build or deploy
- **Goal:** find why a revision failed.
- **Path:** L04, L06, L07 row, L08 "Build" tab, then the "Server" tab; widen the time range.
- **Clicks:** 3–4.
- **Edge cases:**
  - Server tab empty until deployed
  - default "Last 7 days" range
  - failure reason exists as `status_message` in the API (UI display 推断)
  - BYOC logs come from the customer's cloud
  - Azure "Logs" tab error (fixed)
- **Sources:** #5, #12, #21

### LF05: Check health and resize
- **Goal:** spot load or memory problems and fix capacity.
- **Path:** L06 "Monitoring" (L11), set the time range, OOM banner "Change database size", Scaling dialog (L13), pick a size, save. The change rolls out as a new revision.
- **Clicks:** 2–5.
- **Edge cases:**
  - Monitoring tab hidden on agent-environment deployments
  - per-priority charts only with a priority callback
  - type cannot be changed
  - scale-to-zero is beta
  - sizes above L need support
- **Sources:** #5, #7, #12, #19

### LF06: Test a deployment in Studio
- **Goal:** run the graph interactively.
- **Path:** L06 "Studio", Graph mode L22: fill Input, "Submit", optionally "Interrupt" / "Continue", "Edit node state", "Fork", "Re-run from here". Or the "Chat" tab (L23): type, "Send message".
- **Clicks:** 2–3 plus input.
- **Edge cases:**
  - Chat mode only for message-state graphs
  - Submit without a thread creates one
  - "Cancel" mid-run
  - tool-approval cards
  - hidden side panel stays hidden across modes and reloads
  - serverless cold start waits up to 60 s (#19)
- **Sources:** #8, #12, #19, #25

### LF07: Create, version and delete an assistant
- **Goal:** save a reusable configuration of a graph.
- **Create:** L06 "Assistants" (L16), "+ Assistant", L17 (graph, name, description, config), "Create assistant". Studio opens.
- **Edit:** L16 row, L18, "Save" (new active version). Or Studio "Manage Assistants", pick a version, "Active".
- **Delete:** checkbox, "Delete", "Delete".
- **Clicks:** create 4–5; delete 3.
- **Edge cases:**
  - the default assistant cannot be deleted
  - one deletion at a time
  - deleting removes all versions and its crons, and interrupts in-progress runs
  - threads are kept (deleting them too is SDK-only)
  - "Deployment not responding" after 30 s
- **Sources:** #8, #9, #12

### LF08: Inspect a conversation (thread)
- **Goal:** see what happened in one thread.
- **Path:** L06 "Threads" (L19), status filter, sort, row, L20, "Open in Studio", L22 with history and checkpoints.
- **Clicks:** 3–5.
- **Edge cases:**
  - a scaled-to-zero server may hit the 30 s table timeout ("Deployment not responding", auto-retry) (推断：依据 #12 and #19 together)
  - copy and text search are not in the UI
- **Sources:** #18, #12, #19

### LF09: Enable preview builds
- **Goal:** a temporary server per pull request.
- **Path:** L06 gear, L12, "Preview Builds" (L14), "Enable preview builds", fields, "Save".
- **Clicks:** about 4–6.
- **Edge cases:**
  - Cloud and GitHub only; public beta
  - forks excluded
  - removing the label deletes the preview
  - over the limit, no preview is built
  - parent secret changes do not reach existing previews
- **Sources:** #16

### LF10: Change repository, branch or auto-deploy
- **Path:** L06 gear, L12, "Change repository" / "Git Ref (Branch or Tag)" / "Deploy on push", save.
- **Clicks:** 3–5.
- **Edge cases:**
  - access and config-file validation
  - saving creates no revision; the next revision builds from the new source
- **Sources:** #6

### LF11: Delete an Agent Server
- **Path:** L04 row menu, "Delete", "Delete".
- **Clicks:** 3.
- **Edge cases:**
  - asynchronous (AWAITING_DELETE, then AWAITING_FINAL_DELETE)
  - name stays reserved until done
  - previews are deleted with it
  - the agent environment and traces are kept (#7)
- **Sources:** #6, #7, #16, #22

### LF12: Agent to its Agent Server and back
- **Path:** L01 row, L03, "Agent Server" link, L06 / L32. Then the switcher "X" returns to L01.
- **Clicks:** 2–3.
- **Edge cases:**
  - link disabled for agents built in Studio
  - environment default is last used, else Production
- **Sources:** #14, #17, img03

### LF13: Connect a local dev server to Studio
- **Path:** sidebar "Studio" with no agent selected, L21 "Connect a local server", enter the local URL (snippet only), L22.
- **Clicks:** 2–3.
- **Edge cases:** not documented in what was read.
- **Sources:** #17, #24, #25

---

## 5. Components and patterns

### 5.1 Tables
- **All agents (seen):**
  - header count chip
  - relative times
  - neutral grey pills for counts; tinted pills for rates and latencies
  - toolbar with a primary create button at the far left, search, "Columns" (column chooser) and "Filter"
  - an info link explaining the metrics
- **Agent Servers list:** row overflow menu with "Delete". Columns unknown.
- **Revisions:**
  - row click opens a details panel
  - overflow menu holds "Interrupt"
- **Assistants:**
  - checkbox selection (single select for delete)
  - row click opens an edit pane
  - per-row "Studio" action
- **Threads:**
  - status filter in the top bar
  - sortable headers with an arrow icon
  - row click shows state
  - "Open in Studio"
- **Inner dashboard tables (seen):** uppercase small headers (MODEL, CALLS, SHARE) with an inline share bar and a "…N+ more" expander.

### 5.2 Status values

**Deployment status (API enum, #22).** Display wording unknown.

| value | meaning |
|---|---|
| AWAITING_DATABASE | 推断：database being provisioned on first deploy; 依据 #7 |
| READY | serving |
| UNUSED | 推断 unclear; meaning not documented in what was read |
| AWAITING_DELETE / AWAITING_FINAL_DELETE | staged asynchronous deletion (#6) |
| UNKNOWN | — |

**Revision status (API enum, #21).** Display wording unknown. `status_message` carries a human-readable reason, e.g. why a build or deploy failed.

| value | meaning |
|---|---|
| CREATING | — |
| QUEUED | waiting; after Submit (#4) |
| AWAITING_BUILD / BUILDING | build phase |
| AWAITING_DEPLOY / DEPLOYING | rollout phase |
| DEPLOYED | live |
| CREATE_FAILED / BUILD_FAILED / DEPLOY_FAILED | failure at that phase |
| SKIPPED | 推断：superseded by a newer queued commit; 依据 #6 |
| INTERRUPTED | via "Interrupt" (#4) |
| UNKNOWN | — |

**Thread status (#18):** idle, busy, interrupted, error. Meanings are not defined in the source (推断：idle = no active run; busy = run in progress; interrupted = paused for input or a breakpoint; error = last run failed).

**Other value sets:**
- **Environments (#14, #22):** Production, Staging, Development, Local, plus a "Preview" display entry.
- **Agent Server type:** Serverless or Dedicated (#3, #19). The API `deployment_type` values are dev_free, dev, prod, dev_zero, dev_free_zero (#22). 推断：dev* ≈ serverless or development, *_zero = scale to zero, dev_free = the free Plus allowance.
- **Tiers (#22):** SERVERLESS_S/M/L, DEDICATED_S/M/L; compute and database tiers may also be LEGACY_CUSTOM.
- **Source (#21, #22):**
  - github
  - external_docker (self-hosted only)
  - internal_docker
  - internal_source
  - internal_template
- **2025 UI deployment type (img04):** "Development", "Production".
- **Run statuses:** not read. No run list UI was found for the deployment area.

**Colour usage seen (img02, img03):**
- Error-rate pills are green near 0%, amber at a few percent, red above about 10%.
- Latency pills (stopwatch icon) are green, amber or red.
- Issue category tags are red for regressions and amber for others.
- Chart lines are green for success, red for error, blue for P50 and orange for P99.

### 5.3 Log viewer
- Logs live inside the revision details panel: "Build" tab (default) and "Server" tab (#5).
- A separate deployment "Logs" tab is named in the changelog (#12); its relation to the panel is 待确认.
- **Time range:** date/time range picker, default "Last 7 days" (#5).
- **Not described for the UI:** level filter, text search, live tail, download. The CLI has a type selector, follow, start time, level and a search string (#5), so the backend supports them (推断).
- **External:** Datadog log forwarding via environment variables (no UI) (#5).
- API titles exist for revision logs, deployment logs and deployment log entries (#33, titles only).

### 5.4 Metric charts
- **Monitoring tab:** time-range picker, default "Last 15 minutes" (#5).
- **Metric groups:**
  - container resources: CPU, memory, restarts, replicas
  - Postgres: CPU, memory, disk, OOM restarts
  - run queue: pending, active
  - API: success, errors, latency
  - Workers: per-priority wait, ready and running (#7, #12)
- **Step:** the backend picks a step that gives about 60 points per series, with a 60 s minimum (#12).
- **Agent dashboard style (img03):** small-multiple line charts in bordered cards, each with a title, summary numbers at top right (for example "14.9K succeeded", "105 failed", "8.1s P50", "49.2s P99", "$… total") and a legend below.

### 5.5 Forms
- **Create Agent Server:** source-dependent fields (GitHub vs image), with toggles shown only when relevant (auto-update for branches only).
- **2025 layout:** two columns, with section title and help text on the left and fields on the right (img04).
- **Required fields** are marked with an asterisk (img04).
- **Schema-generated forms:**
  - assistant configuration, generated from the graph's config schema (#9)
  - Studio Input, generated from the state schema with a "View Raw" JSON toggle (#8)
- **Key/value rows** for env vars and secrets:
  - secrets never echoed; "Unchanged" placeholder (#4)
  - `***` for read-only users (#12)
  - paste a .env file to fill or update rows (#12)
- **Key:value tag chips with a + button** (img04, 2025).

### 5.6 Dialogs vs panes vs pages
- **Full pages:** All agents, agent Overview, Agent Servers list, Agent Server detail (tabs), Studio. In 2025 the create form was also a full page (img04).
- **Side panes or panels:**
  - Create Agent Server pane (#3); 2026 container 待确认
  - Edit assistant pane (#9)
  - revision details panel (#5)
  - create-alert pane (#12)
  - Studio right side panel, which can be hidden (#12)
- **Modals:**
  - New Revision (#4)
  - delete confirmation, with the confirm button named after the action, "Delete" (#6, #9)
  - interrupt confirmation "Interrupt revision" (#4)
  - Manage Assistants and the Studio settings modal with the "Active" toggle (#8)
  - Scaling dialog (#19)
  - GitHub connections dialog (#12)
  - Settings, possibly (#12 vs #17, 待确认)
- **Popovers:** agent switcher (#17), Identifier dropdown (img06), environment selector (#14), tool hover card in Studio (#12).

### 5.7 Empty, loading and error states
- **Empty:**
  - get-started screen for an empty workspace
  - Agent Servers' own empty page
  - "Pick an agent to view" (with a searchable list)
  - "No agents available"
  - "Connect an agent" (Tracing)
  - "Agent Studio" landing with three calls to action (#17)
  - "No traces yet" (#12)
- **Loading or slow:**
  - Assistants and Threads tables time out after 30 s, show "Deployment not responding" and keep retrying (#12)
  - serverless cold start holds requests up to 60 s (#19)
  - no skeleton or spinner design documented
- **Error:**
  - "Try again" button on Home, onboarding and agent overview failures (#12)
  - run details pages load even when the runs list fails (#12)
  - API-level: 409 when an environment cannot be disabled, 400 for duplicate env names, 413 above 25 MB (#12, #19)
- **Building or failed:** revision statuses (5.2) and the OOM warning banner with an action button (#12).

### 5.8 Copy-to-clipboard and identifiers
- "ID" badge copies the agent UUID (#17, img03).
- The "Identifier" dropdown shows one addressing string per environment, each with a copy icon (img06).
- The API URL has a copy action in "Agent Server details" (#25, snippet).
- Monospace type is used for identifiers, model names and tool names (img03, img06).

### 5.9 Other recurring patterns
- **Create buttons are "+ Noun":** "+ Agent", "+ Agent Server", "+ New Revision", "+ Assistant", "+ New thread", "+ New Thread".
- **Gear icon at top right** opens entity settings (L06, L03).
- **Row overflow menus** hold destructive or rare actions ("Delete", "Interrupt").
- **Split button** "Submit" with a dropdown of run options (img05).
- **Toggles:** "Deploy on push", "Active" version, "Show tool calls", streaming.
- **Switchers** use an up/down chevron; nav items carry count badges.
- **Window labels** like "· 7 days" sit next to section titles (img03).
- **Entity header chips:** runtime, owner (img03).

---

## 6. Visual and UX style (general terms)

- **Theme:**
  - 2026 screenshots (img02, img03, img06) are light: white cards on a very light cool-grey page, thin borders, rounded corners.
  - 2025 screenshots (img04, img05) are dark, near-black.
  - Both themes probably exist (推断：依据 the 2025 dark screenshots and the "-light" suffix in #17 image file names).
- **Density:**
  - Medium. Tables have comfortable row height with one line per row.
  - Dashboards use a three-card chart row plus a right rail. Generous whitespace.
  - Studio is denser, with a split canvas, form and log.
- **Typography:**
  - Neutral grotesque sans-serif (Inter-like) for UI.
  - Large bold entity title in headers; small muted secondary text for times and windows.
  - Monospace for identifiers, model and tool names, and graph nodes.
- **Colour for status:**
  - Status is shown as soft tinted pills with coloured text (green / amber / red) rather than solid badges.
  - Blue is reserved for primary buttons and links.
  - Charts use few colours: green/red for outcomes, blue/orange for percentiles.
- **Primary actions:**
  - Top right of page headers ("+ Agent Server", "+ New Revision", "Studio", gear).
  - Far left of list toolbars ("+ Agent").
  - Bottom right of the Studio input panel ("Submit"), with secondary actions at bottom left ("Manage Assistants").
  - Destructive actions are tucked into overflow menus and confirmed in a modal.

---

## 7. Feature table

| # | feature | area | source # | confidence | notes |
|---|---|---|---|---|---|
| F1 | Sidebar with organization/workspace menu at the top (replaced the wordmark, 2026-10) | shell | 12 | high | |
| F2 | Collapsible sidebar; workspace switching still available when collapsed | shell | 12; 17 | high | collapsed look 待确认 |
| F3 | Top-bar agent switcher (search, check mark, hover-X to clear) | shell | 17; 12; img02 | high | |
| F4 | Breadcrumb after the switcher naming the current section | shell | 17 | high | |
| F5 | Global search by agent name or ID | shell | 12; img02 | high | 推断：the top-bar search icon is its entry; scope beyond agents unknown |
| F6 | Nav sections All agents/Overview, Engine, Studio, Tracing, Monitoring, Agent Servers; Settings separate | shell | 17 | high | order 待确认 |
| F7 | Nav badge counts; agent-scoped when an agent is selected | shell | 17 | high | |
| F8 | Environment selector (Production/Staging/Development/Local) with per-section defaults | shell | 14; 12 | high | Tracing default conflicts between #14 and #12: 待确认 |
| F9 | Route scheme `/o/<workspaceId>/a/<agentIdentifier>/…`; `/a/-` for all agents | shell | 17 | high | |
| F10 | Settings: own layout ("Organizations"/"Workspace", "Back to LangSmith") vs modal with search and "My account" | shell | 17; 12 | medium | 待确认 |
| F11 | Inline "Try again" error pattern | shell | 12 | high | |
| F12 | Top-bar "Chat" button and "LangSmith Cloud" label | shell | img02; img03 | medium | seen; purpose 推断 |
| F13 | "Pick an agent to view" / "No agents available" empty states | shell | 17 | high | |
| F14 | Light and dark themes | shell | img04; img05; 17 | medium | 推断：依据 dark 2025 screenshots and "-light" image names |
| F15 | All agents table: 7-day metric columns, "Columns", "Filter" (Owner), search | agents | img02; 12 | high | |
| F16 | All agents as cards | agents | 17 | medium | conflicts with F15: 待确认 |
| F17 | Agent header: ID copy badge, per-environment Identifier dropdown with copy, runtime chip, owner chip, gear | agents | img03; img06; 17 | high | |
| F18 | Overview link "Agent Server" with active revision count; disabled for Studio-built agents | agents | img03; 17 | high | |
| F19 | "No traces yet" state; coding-agent Overview variant | agents | 12; 17 | high | |
| F20 | Agent Server bound to an agent and environment at creation | create | 3; 22; 23 | medium | API has agent id and environment; UI control not seen |
| F21 | "Agent Servers" list page with "+ Agent Server" at top right | list | 3; 23; 17 | high | |
| F22 | Agent Servers list columns | list | 22 | low | 推断：依据 Deployment fields |
| F23 | List search and filters (name, status, type, tags, environment) | list | 22 | low | API filters only; UI unknown |
| F24 | Row menu "Delete" with confirmation modal | list | 6 | high | |
| F25 | Asynchronous delete: disappears at once, staged cleanup, name reserved | list | 6; 22 | high | AWAITING_DELETE, AWAITING_FINAL_DELETE |
| F26 | Empty page when there are no Agent Servers | list | 17 | medium | content not described |
| F27 | Deployment status values (6) | list | 22 | high | API enum; UI wording unknown |
| F28 | Source selector "GitHub repository" / "Docker image" | create | 3 | high | |
| F29 | GitHub repository picker (2025: account dropdown plus repo search) | create | 3; img04; 12 | high | |
| F30 | Name, "Git Ref (Branch or Tag)", config file path | create | 3 | high | path must include the file name |
| F31 | "Automatically update Agent Server on push to branch" (branch only) | create | 3 | high | |
| F32 | Type Serverless / Dedicated, immutable | create | 3; 19 | high | |
| F33 | Sizes S/M/L; separate compute and DB tiers on Dedicated | create | 10; 19; 22 | high | where chosen in the form 待确认 |
| F34 | Serverless "Scale down after" 1 hour / 1 day / 1 week (default 1 week) | create | 19; 12 | high | |
| F35 | Shareable through Studio | create | 3; 4; 22; img04 | high | API: users outside the org can access it |
| F36 | Env vars and secrets in the create form | create | 3 | high | |
| F37 | "This is a Managed Deep Agent project" checkbox | create | 12 | high | GitHub repos |
| F38 | Resource tags (key:value chips) | create | img04; 22 | medium | seen in 2025 only; API tag filter exists |
| F39 | Self-hosted create: "Image URL", "Listener/Compute ID", "Namespace" | create | 23 | high | |
| F40 | Route LLM calls through a gateway (deployment option) | create | 22 | low | API field only |
| F41 | Queued after Submit; async provisioning; first deploy slower (DB) | lifecycle | 3; 7; 23 | high | |
| F42 | Plan gates: Cloud needs Plus or above; hybrid and self-hosted need Enterprise | gating | 3; 10 | high | |
| F43 | Detail header actions "+ New Revision" and gear "Agent Server Settings" (top right) | detail | 4; 6; 16 | high | |
| F44 | "Studio" button at top right of the detail page | detail | 25 | medium | snippet only |
| F45 | "Agent Server details" view with URL and copy | detail | 25; 22 | medium | snippet; API `url` |
| F46 | Detail tabs Overview, Monitoring, Logs, Assistants, Threads | detail | 12; 5; 9; 18 | medium | full set and order 待确认 |
| F47 | Revisions table in the Agent Server view | detail | 4; 5 | high | |
| F48 | "Stop": halt all in-flight runs (Workspace Admins by default) | detail | 12 | high | placement unknown |
| F49 | OOM warning with "Change database size" | detail | 12 | high | |
| F50 | "Deployment not responding" after 30 s, auto-retry (Assistants/Threads) | detail | 12 | high | |
| F51 | New Revision modal (config path or Image URL, shareable, env/secrets with "Unchanged") | revisions | 4; 23 | high | |
| F52 | Interrupt a revision (row menu, "Interrupt revision") | revisions | 4 | high | may be removed (vendor note) |
| F53 | Revision status values (13) | revisions | 21 | high | API enum; UI wording unknown |
| F54 | Failure reason text per revision | revisions | 21 | medium | API `status_message`; UI display 推断 |
| F55 | Commit SHA and commit title per revision | revisions | 21 | medium | API fields; UI display 推断 |
| F56 | Rapid pushes collapse: only the latest queued commit is built | revisions | 6 | high | |
| F57 | Roll back / redeploy an older revision in the UI | revisions | 23; 33 | low | not found; API "redeploy revision" title only; #23 advises versioned image tags for rollback |
| F58 | Revision details panel with "Build" (default) and "Server" tabs | logs | 5 | high | |
| F59 | Log time range picker, default "Last 7 days" | logs | 5 | high | |
| F60 | Log level filter, text search, live tail, download in the UI | logs | 5 | low | CLI only per source |
| F61 | Deployment-wide "Logs" tab | logs | 12 | medium | 待确认 vs F58 |
| F62 | Datadog log forwarding via env vars | logs | 5 | high | no UI |
| F63 | Monitoring tab, default "Last 15 minutes" | monitoring | 5 | high | |
| F64 | Charts: CPU, memory, restarts, replicas, Postgres CPU/memory/disk, queue pending/active, API success/error/latency | monitoring | 7; 12 | high | |
| F65 | "Postgres Out-of-Memory Restarts" chart | monitoring | 12 | high | Cloud SQL deployments |
| F66 | Workers per-priority charts (3) | monitoring | 12 | high | only with a priority callback |
| F67 | Monitoring hidden on agent-environment deployments; alert settings at the bottom of Overview | monitoring | 12 | high | |
| F68 | Alerts (create-alert pane; "Add alert" in the Get started checklist) | monitoring | 12 | medium | layout unknown |
| F69 | "Change repository" with validation; no revision on save | settings | 6 | high | |
| F70 | Git ref plus "Deploy on push" toggle | settings | 6 | high | |
| F71 | Preview Builds section fields | settings | 16 | high | public beta |
| F72 | Workload Identity section | settings | 12 | medium | fields not read |
| F73 | Scaling dialog: size, DB size, scale-down; change = new revision | settings | 19; 12 | high | |
| F74 | Secret masking `***` for users without update rights | settings | 12 | high | |
| F75 | Region inherited from the organization; no migration | settings | 19 | high | no picker in the UI |
| F76 | Static egress IPs per region | network | 19 | high | not shown in the UI per source |
| F77 | Request payload limit 25 MB (413 above) | limits | 19 | high | |
| F78 | Studio landing: "Build a new agent", "Connect a local server", "Select existing agent" | studio | 17 | high | |
| F79 | "Graph" / "Chat" tabs | studio | 8 | high | |
| F80 | Graph canvas; ToolNode wrench icon with tool count and hover card | studio | 8; 12; img05 | high | |
| F81 | Input panel: schema form, "View Raw", history arrows | studio | 8; img05 | high | |
| F82 | "Submit" split button (streaming toggle), "Cancel" | studio | 8; img05 | high | |
| F83 | Breakpoints ("Interrupt" before/after node), "Continue" | studio | 8 | high | |
| F84 | Thread pane: thread dropdown, "+ New Thread", detail slider, "Pretty"/"JSON" | studio | 8; img05 | high | |
| F85 | Fork via "Edit node state", then "Fork"; "Re-run from here" | studio | 8; img05 | high | |
| F86 | "Hide side panel" / "Show side panel" (persisted) | studio | 12 | high | |
| F87 | Chat mode: composer, "Show tool calls", retry, edit-to-fork, assistant dropdown | studio | 8 | high | |
| F88 | Tool approval cards (approve / edit / reject) | studio | 12 | high | |
| F89 | Chat thread list ordered by most recently updated | studio | 12 | high | |
| F90 | Manage Assistants modal: versions, "Active" toggle, create, delete | studio | 8; 9 | high | |
| F91 | Canvas "Memory" and "Interrupts" buttons | studio | img05 | medium | 2025 screenshot only |
| F92 | Assistants tab table with "+ Assistant" and per-row "Studio" | assistants | 9 | high | |
| F93 | Assistants table columns | assistants | — | low | not found |
| F94 | Create assistant form from the config schema; opens Studio | assistants | 9 | high | |
| F95 | Edit assistant pane; "Save" = new active version | assistants | 9 | high | |
| F96 | Delete rules: single select, confirm, default not deletable, crons deleted, runs interrupted, threads kept | assistants | 9 | high | |
| F97 | Threads tab: status filter idle/busy/interrupted/error; sortable thread_id/status/created_at/updated_at | threads | 18 | high | |
| F98 | "+ New thread" with metadata or initial state, then "Create thread" | threads | 18 | high | |
| F99 | Thread detail with "Open in Studio" | threads | 18 | high | layout unknown |
| F100 | Thread copy and thread text search | threads | 18; 12 | high | API/SDK only, no UI |
| F101 | Cron management UI | crons | 9; 19; 27 | low | none found; API only |
| F102 | GitHub app authorization (once per workspace, owner/admin) and repo access | integrations | 3 | high | |
| F103 | Azure create form: "GitHub connection" plus repository picker | integrations | 12 | high | |
| F104 | Preview builds per pull request (lifecycle) | integrations | 16 | high | |
| F105 | API auth with a LangSmith API key (`X-Api-Key`); control plane also needs a workspace ID | access | 26 | medium | snippet only |
| F106 | Per-environment service keys for external agents (agent settings "API keys") | access | 12 | medium | UI layout unknown |
| F107 | Deployment-scoped API keys | access | — | low | not found |
| F108 | Custom domain for Cloud Agent Servers | domains | 22; 26 | low | not found; API `custom_url` field only |
| F109 | Pricing: Developer N/A; Plus includes 1 Small serverless Agent Server; more billed on usage | billing | 10 | high | vendor price list |
| F110 | Billing units in LSU: runtime compute/memory, DB compute/memory per vCPU-hr / GiB-hr | billing | 10 | high | vendor price list (1 LSU = $1.00 per page) |
| F111 | Usage and billing UI for Agent Servers | billing | 1 | low | only admin API titles seen |

**Feature counts: high 83, medium 18, low 10 (111 rows).**

---

## 8. Unknowns

1. **Agent Servers list:** columns, status badge wording and colours, sort, filters, row layout. No public screenshot or doc text was found.
2. **Agent Server detail:**
   - the complete tab set and its order
   - whether "Revisions" is a tab or the default body
   - the fields in the details area (URL, type, size, region, image version, git ref, created/updated)
   - where the "Stop" control sits
3. **Create form:**
   - pane (#3) vs page (#12; full page in 2025) is 待确认
   - where size, agent and environment are chosen
   - which fields the self-hosted form has beyond Image URL, Listener/Compute ID and Namespace
4. **Status wording:** only API enums were read for deployments and revisions; how the UI words them is unknown. Run statuses were not read.
5. **Log viewer:**
   - controls beyond Build/Server tabs and the time range
   - how the "Logs" tab relates to the revision panel
6. **Monitoring:**
   - chart grid layout and grouping
   - the time-range presets other than the default
7. **Tables:**
   - assistants table columns
   - threads table columns beyond the four sortable ones
   - thread detail layout
8. **Not found at all:** crons UI, Cloud custom domains, deployment-scoped API keys, the API keys page layout, the usage/billing page for Agent Servers.
9. **Shell:**
   - sidebar order and icons
   - user menu and help menu
   - meaning of the top-bar "Chat" button and "LangSmith Cloud" label
   - Settings as a modal vs its own layout (待确认)
   - All agents as cards vs a table (待确认)
   - the Tracing default environment (#14 vs #12, 待确认)
10. **Naming:**
    - "Agent Server" (docs, pricing table) vs "LangSmith Deployment" (pricing FAQ, changelog) vs "Deployments" (#14 view name): 待确认
    - the rename date comes from a third-party snippet only (#29)
11. **Studio 2026 visuals:** only a 2025 screenshot was available; the content of the "Interact and Trace" panel is not described.
12. **Coverage gaps:**
    - changelog entries from Oct 2025 to mid-Oct 2026 not read (about 236k characters left)
    - the "Get started" docs sub-index could not be read
    - two docs screenshots in #17 not downloaded (TLS failure)
13. **Method limit:** pages were read through a summarizing fetch tool, so labels not confirmed by a screenshot may differ slightly from the live UI.
