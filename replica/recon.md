# Recon map：AgentOS Console 控制台原型（Web）

- 范围：Zorvex（自托管、兼容 LangGraph Agent Server API 的服务端）的管理控制台，整体 UI/UX 重做。参照两个产品的控制面：LangSmith Deployment（2026 年 11 月起叫 Agent Server）和 Agno AgentOS 控制面（os.agno.com）。
- 交付形态：**只有页面，没有逻辑**（用户要求）。所有数据是 `apps/web/src/samples.ts` 里的静态常量，按钮不触发任何请求。目录结构、页面骨架和视觉风格与 `E:\agentos\skillroute` 的 web 控制台一致（见 `design/components.md`）。
- 给谁用：管理 agent 部署的开发和运维人员，也就是原控制台的用户。
- 日期：2026-12-01
- 调研方式：只用公开资料。`srp check` 返回 4（没有登录态），没有打开浏览器看两边登录后的界面。截图来自对方公开文档和博客。

## 来源

完整来源表见 `sources.md`（L#1–L#33、A#1–A#33），原始调研笔记见 `research/`：
- `research/langsmith-deployment.md`：33 个界面（L01–L33），13 条流程
- `research/agno-control-plane.md`：42 个界面（A01–A42），14 条流程

两边的界面编号在本文和 `features.csv` 里直接引用。

## 核心流程

接入或创建一个部署 → 在 Playground 里跑 agent → 盯住对话、审批、链路追踪和监控 → 改配置或发新修订。原控制台的核心（管理 agent、看会话、编排定时任务、切换部署）保留，补上两个参照对象都有的部署生命周期（修订、构建日志、配置、预览部署）和观测面（链路追踪、评估、日志、审批）。

## 两个参照对象的共同模式（被采用的）

| 模式 | LangSmith | Agno | 采用到 |
|---|---|---|---|
| 主区域是带细边框的内嵌面板，有自己的顶栏 | img02/img03 | 2. Global shell，SS01–SS06 | 外壳 |
| 侧栏顶部是组织/工作区切换器，带套餐标识 | 2.2（#12） | A42 | 侧栏 |
| 当前实体切换器放在顶栏最左，后面跟面包屑 | L02（agent 切换器） | A03（OS 切换器 + 状态点） | 顶栏部署切换器 |
| 侧栏 ⌘K 搜索、带标题的分组导航 | 2.5 | build C（SS06） | 侧栏 |
| 列表 = 工具栏（新建、搜索、Columns、Filter）+ 带指标标签的表格 | L01（img02） | A24、A15 | Agents、Deployments、Traces |
| 指标用带色阈值的小标签（错误率、延迟带秒表图标） | 5.2 颜色规则 | — | Pill 组件 |
| 实体页头：名称 + ID 复制 + 标识/端点下拉 + 运行时标签 + 链接行 | L03（img03、img06） | — | Overview、Agent 详情 |
| 活动区：三张小图并排，右上角给汇总数字 | L03 | — | Overview、Agent 详情 |
| 模型/工具占比表（带占比条） | L03 | — | Overview |
| 右侧「需要处理」栏 | L03（Engine issues） | — | Overview（自定内容，不照搬 Engine） |
| 组件卡片带 Chat / Config 两个动作 | — | A04 | Overview agent 卡片 |
| 部署卡片：状态点、标签、数量、Switch to / Current | — | A04（ALL OSES） | Deployments 卡片视图 |
| 新建表单：左栏标题和说明，右栏字段 | L05（img04） | — | 所有长表单（Section 组件） |
| 修订表 + 构建/服务日志面板 + 新修订弹窗 | L07、L08、L10 | — | Revisions |
| 预览部署（每个 PR 一个） | L14 | — | Configuration |
| 调试台：Graph / Chat 两种模式，节点逐步记录、View state、Re-run from here | L22、L23（img05） | — | Playground |
| 对话：工具调用折叠条、工具确认卡片、待审批提示、右侧提问目录 | L22 审批卡片 | A06（SS05） | Playground、对话详情 |
| 审批列表：参数预览、拒绝/批准、时间线 | — | A23 | Approvals |
| 定时任务：表格内开关 + 右侧面板 Details / Runs，运行记录可展开看输入输出 | — | A24、A25 | Automations |
| 链路：span 树 + 详情面板（Info / Metadata，Input / Output 可切换 Text/JSON），按运行/按会话切换，结构化筛选 | — | A11、A12（SS03） | Traces |
| 知识库选择器（名称 + 存储表）+ 内容表（类型、状态、更新时间） | — | A15（SS04） | Knowledge |
| MCP 页：服务卡片、4 个参数块、工具卡片 + Inspect | — | A30（SS06） | Developer |
| 服务账号/API key：名称、过期、权限、只显示一次 | L27 | A32 | Settings › API keys |

## 不照搬的

- 名字：LangSmith、Studio、Agent Server、Engine、Agno、os.agno.com 的产品名都不用。功能名用通用词（Playground、Deployments、Revisions、Traces、Approvals…）。
- Agno 的标志性风格：全大写等宽字体的按钮、表头、标签，加上暖色强调色，这是它的 trade dress。我们用句首大写的 Inter 和项目原有的蓝色（作为 `brand` 角色）。
- LangSmith 的「Engine」问题归类（Hallucination、Release Regression 之类）是它的专有分析功能；我们只做通用的「Needs attention」列表。
- 所有文案重写，图标用 Lucide（开源），图片和插画一张没用。

## 复刻品界面清单

全部是静态页面，「状态」一列写页面上展示的那一种；空、加载、错误三种状态集中在 S28 UI kit 里展示（没有逻辑就无法在同一页切换状态）。

| ID | 界面 | 路由 | 用途 | 主要组件 | 展示的状态 | 参照 |
|---|---|---|---|---|---|---|
| G1 | 侧栏 | 全局 | 工作区切换、搜索、分组导航、用量、用户菜单 | Navigation、Palette | 展开 / 折叠为图标 | A42、A40、L 2.2 |
| G2 | 顶栏 | 全局 | 部署切换器（状态点）+ 面包屑、刷新、通知、帮助 | Topbar、Inbox | 正常 | A03、L02 |
| S01 | Overview | `/` | 当前部署首页 | 实体页头、Endpoints 弹层、三张活动图、agent 卡片、模型/工具占比、需要处理、下次运行 | 有数据 | L03、A04 |
| S02 | Playground | `/playground` | 调试 agent：对话和图两种模式 | agent/线程选择器、Chat/Graph 切换、配置抽屉、工具调用折叠、确认卡片、待审批提示、图 + 逐步记录 + 当前状态 | 等待审批 | L22、L23、A06 |
| S03 | Agents | `/agents` | agent 列表 | 状态标签页、搜索、Columns、Filter、指标表、已注册 graph | 有数据 | L01、L16 |
| S04 | New agent | `/agents/new` | 从 graph 新建 agent | 两栏分节表单、graph 单选卡片、模型、提示词、工具 | 填写中 | L17、L05 |
| S05 | Agent 详情 | `/agents/:id` | 单个 agent | 页头芯片、版本下拉、删除确认；标签页 Overview / Configuration / Versions / Conversations / API | 有数据 | L03、L18、L24、A21 |
| S06 | Conversations | `/conversations` | 线程列表 | 状态标签页、agent 和时间筛选、批量操作条、分页 | 两行已选中 | L19、A09 |
| S07 | 对话详情 | `/conversations/:id` | 读一个线程 | 消息流（工具调用可展开）、暂停提示、Details / Runs / State 标签 | 需要输入 | L20、A10、A12 |
| S08 | Approvals | `/approvals` | 处理暂停的工具调用 | 待审/已批/已拒、审批卡片（提问、参数、时间线、备注、拒绝/改参数/批准）、规则栏 | 3 条待审 | A23 |
| S09 | Automations | `/automations` | 定时运行 agent | 新建抽屉、统计、表格内开关、右侧 Details / Runs 面板 | 选中一行 | A24、A25 |
| S10 | 定时任务详情 | `/automations/:id` | 单个定时任务 | 启用开关、立即运行、计划、输入、graph、运行历史 | 有数据 | A24 |
| S11 | Memory | `/memory` | 用户长期记忆 | 用户记忆 / Store 浏览两个标签、新增记忆弹窗 | 选中一个用户 | A13 |
| S12 | Knowledge | `/knowledge` | 知识库内容 | 知识库选择器、新增内容弹窗（文件/网页/文本）、内容表、试搜 | Ready / Processing / Failed | A15、A16 |
| S13 | Monitoring | `/monitoring` | 运行、延迟、token、成本、队列、worker | 时间范围、6 个指标块、6 张图、按 agent 拆分、告警规则 | 有数据 | L11、A19、L03 |
| S14 | Traces | `/traces` | 找出要排查的运行 | 运行/按线程切换、结构化筛选、状态标签页、链路表 | 有数据 | A11、L01 |
| S15 | Trace 详情 | `/traces/:id` | 看 span 树和输入输出 | span 树 + 瀑布条、详情面板 Info / Metadata、Input / Output 折叠和 Text/JSON 切换 | 中断 | A12 |
| S16 | Evaluations | `/evaluations` | 离线评估和在线评分 | 新建评估抽屉、3 个在线评分图、评估运行表、数据集 | Passed / Failed / Running | A17、L03 |
| S17 | Logs | `/logs` | 服务端日志 | 修订选择、级别多选、来源、时间范围、文本过滤、实时跟随 | 实时跟随中 | L08、L09 |
| S18 | Revisions | `/revisions` | 构建和发布历史 | 新修订弹窗、当前修订概要、修订表（回滚、中断）、构建日志/服务日志面板 | Building / Live / Build failed / Superseded | L07、L08、L10 |
| S19 | Configuration | `/configuration` | 部署设置 | 两栏分节：General、Source、Preview deployments、Runtime、环境变量、Access、Danger zone（输入名称确认删除） | 有数据 | L12、L13、L14、L28 |
| S20 | Developer | `/developer` | API 和 MCP 接入 | 服务卡片、4 个参数块、cURL / TypeScript / MCP 示例、MCP 工具卡片 | 有数据 | A30、L27 |
| S21 | Deployments | `/deployments` | 工作区里所有部署 | 连接服务器弹窗、新建、表格/卡片两种视图、指标标签、Switch | 6 个部署，含构建中、失败、暂停 | L04、L01、A04、A02 |
| S22 | New deployment | `/deployments/new` | 新建部署 | 来源（仓库 / 镜像 / 连接已有服务器）、仓库、名称、分支、配置文件、自动部署、资源标签、类型、区域、环境变量 | 填写中 | L05、A02 |
| S23 | 设置 · General | `/settings` | 工作区信息、默认值、安全 | 两栏分节表单 | 有数据 | L31、A35–A37 |
| S24 | 设置 · Members | `/settings/members` | 成员和角色 | 邀请弹窗（多邮箱）、成员表（角色下拉、两步验证）、角色说明 | 含一个待接受邀请 | A33、A36 |
| S25 | 设置 · API keys | `/settings/keys` | 访问密钥 | 新建弹窗（部署范围、过期、权限、只显示一次）、密钥表 | 含一个已过期 | A32、L27 |
| S26 | 设置 · Integrations | `/settings/integrations` | 源码、模型供应商、通知和遥测 | 分组卡片、Connected / Connect | 部分已连接 | L26 |
| S27 | 设置 · Billing & usage | `/settings/billing` | 套餐、用量、发票 | 用量条、本期预估、付款方式、发票表 | 有数据 | A38、L30 |
| S28 | UI kit | `/design` | 设计系统和页面状态 | 颜色角色、字号、按钮、状态、表单、空/加载/错误、指标块 | 全部状态 | 自定 |
| S29 | 404 | 任意未知路径 | 找不到页面 | Empty | — | 自定 |

## 流程

```
F01 从仓库新建部署（参照 LF01）
    S21 New deployment → S22 选来源、选仓库、填名称、选类型 → Create → S18 修订构建中 → S01
    点击：5 次（加上输入）
    边界：仓库没授权（S26 GitHub 连接）、名称重复、首次构建较慢

F02 连接一台自己运行的服务器（参照 A02、AF 连接 OS）
    S21 Connect a server → 弹窗：本机/远程、地址、名称、标签、可选 API key → Connect
    点击：3 次
    边界：/ok 和 /info 检查不通过、远程需要 HTTPS

F03 切换当前部署（参照 A03、L02）
    G2 部署切换器 → 选一项；或 S21 某行 Switch
    点击：2 次

F04 发布一次改动并在需要时回滚（参照 LF03、LF04）
    S18 New revision → 分支、配置文件 → Deploy → 看构建日志 → 出问题时在旧修订上 Roll back，构建卡住时 Interrupt
    点击：3 次

F05 新建并测试一个 agent（参照 LF07、A06）
    S03 New agent → S04 选 graph、填写 → Create → S02 发消息 → S05 Versions
    点击：4 次

F06 批准一个暂停的工具调用（参照 A23）
    侧栏 Approvals 角标或 S02/S07 的待审提示 → S08 → Approve and resume → S07 继续
    点击：2 次

F07 排查一次失败（参照 LF04、A11、A12）
    S01 Needs attention → S14 Errors → S15 看 span 输入输出 → S17 查同一时间的日志 → S07 看对话
    点击：4 次

F08 定时运行一个 agent（参照 A24、A25）
    S09 New automation → 填名称、agent、cron、时区、消息 → Create → 表格开关、Run now、右侧 Runs
    点击：3 次

F09 给接入方发密钥、邀请同事（参照 A32、A36）
    S25 Create key → 选范围、过期、权限 → 复制（只显示一次）；S24 Invite → 多邮箱、角色 → Send
    点击：各 3 次
```

## 组件

组件规格见 `design/components.md`。

| 组件 | 变体 | 状态 | 用在 |
|---|---|---|---|
| Navigation（侧栏） | 展开、图标折叠、移动端抽屉 | 当前项高亮、角标 | 全局 |
| Topbar | — | 部署状态点 | 全局 |
| Palette（⌘K） | — | 打开、无结果 | 全局 |
| Inbox（通知） | — | 有未读 | 全局 |
| Heading（页头） | 普通、带返回、带图标和芯片 | — | 所有页面 |
| Section（两栏分节） | — | — | S04、S05、S19、S22、S23 |
| Status（状态） | badge、dot（可脉冲） | success、info、warning、danger、neutral | 所有列表 |
| Pill（指标标签） | 中性、带色阈值、带图标 | 同上 | S03、S13、S14、S21 |
| Stat（指标块） | 带涨跌、带提示 | — | S05、S09、S10、S13 |
| Copyable（可复制值） | — | — | S01、S07、S19、S20 |
| Snippet（代码块） | 带标题 | — | S05、S20 |
| Stream（日志行） | 带级别、来源、步骤 | 错误行高亮 | S17、S18 |
| Chart（图表） | area、line、bar | 带十字线提示 | S01、S05、S13、S16 |
| Graph（agent 图） | 普通、高亮当前节点 | — | S02、S10 |
| 表格、标签页、弹窗、抽屉、确认框、下拉、选择器、开关、勾选框、标签输入 | shadcn-vue 原语 | 见 UI kit | 全部 |

## 推断的数据模型

原型不连后端，下面是页面上出现的字段，作为以后接真实接口的对照。依据写界面编号和参照来源。

```
Workspace   id, name, plan, region, retention_days, require_2fa
            依据：S23；A42、L 2.2              置信度：中
Member      name, email, role (Owner | Admin | Developer | Viewer), status (Active | Invited), mfa, last_active
            依据：S24；A33、A36                置信度：中（角色名为自定）
ApiKey      name, prefix, scope, deployment?, owner, created_at, last_used_at, expires_at
            依据：S25；A32、L27                置信度：中
Deployment  id, name, env (Production | Development | Self-hosted), status (Healthy | Building | Failed | Paused | Connected),
            url, region, source (repo@ref | image | connected endpoint), live_revision, version, tags, min/max workers
            依据：S19、S21、S22；L04 + L#22 字段、A02  置信度：高（字段）/ 中（状态名为自定）
Revision    id, commit_sha, message, branch, author, status (Queued | Building | Live | Build failed | Superseded | Interrupted),
            created_at, build_duration, image
            依据：S18；L07 + L#21 状态枚举          置信度：高
EnvVar      key, value, secret, updated_at        依据：S19、S22；L28   置信度：高
Graph       id, file, nodes                        依据：S03、S04；zorvex.json   置信度：高（原项目已有）
Agent       id, name, description, graph_id, model, temperature, system_prompt, tools[], knowledge[], approval_rule,
            status (Active | Draft | Paused | Error), version
            依据：S03–S05；L16–L18、A21，原项目 assistant 的 context/metadata   置信度：高
AgentVersion id, note, author, created_at, current 依据：S05；L18、L24、A21   置信度：高
Thread      id, agent_id, user, status (idle | busy | interrupted | error → Completed | Running | Needs input | Failed),
            metadata, messages[], tokens, cost     依据：S06、S07；L19（状态枚举）   置信度：高
Run         id, thread_id, status, started_at, duration, tokens, stopped_at_node   依据：S07、S15；L22   置信度：中
Approval    id, run_id, agent, tool, args, status (pending | approved | rejected), note, timeline[]   依据：S08；A23   置信度：高
Automation  id, name, agent_id, cron, timezone, payload, enabled, next_run, last_run_status   依据：S09、S10；A24、A25，原项目 cron   置信度：高
Memory      user_id, text, topics[], agent, thread_id, updated_at   依据：S11；A13   置信度：中
StoreItem   namespace, key, value, updated_at       依据：S11；LangGraph store（推断）   置信度：低
KnowledgeBase name, store table, embedder           依据：S12；A15   置信度：高
Document    name, type (URL | PDF | CSV | DOCX | Text), source, status (Ready | Processing | Failed), chunks, size, updated_at
            依据：S12；A15、A16（PROCESSING / COMPLETED / FAILED）   置信度：高
Trace/Span  trace_id, span_id, parent, kind (graph | node | llm | tool | retriever | interrupt), name, start, duration, status, tokens, input, output
            依据：S14、S15；A11、A12   置信度：高
Evaluation  id, name, kind (Accuracy | Reliability | Performance | Judge), agent, version, dataset, score, delta, status
            依据：S16；A17（评估类型）   置信度：中
LogLine     time, level, source, text               依据：S17、S18；L08   置信度：中（级别和来源筛选是推断）
AlertRule   condition, target, enabled              依据：S13；L#12（Add alert）   置信度：低
Invoice/Meter id, period, amount, status / name, used, limit   依据：S27；A38、L30   置信度：低
```

关系：Workspace 1-n Deployment、Member、ApiKey；Deployment 1-n Revision、EnvVar、Graph、Agent、Thread、Automation、KnowledgeBase；Agent 1-n AgentVersion、Thread、Automation；Thread 1-n Run；Run 0-1 Approval、1 Trace；Trace 1-n Span。

## 功能清单

见 `features.csv`。这个原型只交付界面，所以 `clone` 一列的意思是「界面做了没有」：`yes` = 页面上有这个功能的完整界面；`partial` = 只有部分界面；`skip` = 不该做或不适用。逻辑一律没有，这一点不重复写在每行里。

## 不做的（不能或不该照做）

- **所有逻辑**：数据读取、提交、校验、实时流、搜索筛选、分页、登录鉴权、主题切换。用户明确要求只要页面。
- **两边的品牌**：名称、图标、配色、文案、Agno 的全大写等宽标签风格、LangSmith 的 Engine 问题归类。
- **Agno build C 新增的区域**：Company、Learning、File System、Queue、Primitives、OS Manager。和这个控制台的范围无关，而且只在侧栏看到名字，没有界面证据。
- **无代码搭建器**（Agno Studio 画布、LangSmith Agent Builder）：Zorvex 的 agent 是代码里的 graph，控制台只配置不搭建。
- **LangSmith 以 agent 为中心的环境模型**（每个 agent 有 Production / Staging / Development / Local）：Zorvex 以部署为单位，环境作为部署的属性展示。
- **主题切换**：与 skillroute 一致，只有浅色主题。

## 规模

页面 29 个（另有侧栏和顶栏两个全局区域），流程 9 条，实体约 20 个。真正难的部分都推迟到接逻辑时：流式对话和中断恢复、日志实时跟随、链路数据量、权限模型、计费。原型本身规模为 S。
