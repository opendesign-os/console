# Build log

2026-12-01，一次性重做全部页面。按用户要求只做页面、不要逻辑，所以下面的「完成」都指界面。

验证：`pnpm typecheck` 通过；`pnpm build` 通过；`node replica/test/smoke.mjs` 在 Node 里服务端渲染全部 29 个路由，无报错、无 Vue 警告；侧栏高亮和面包屑在详情页指向正确的父级。
没做：浏览器截图和 390px / 1440px 两种宽度的目测（`srp check` 返回 4，按会话闸不开浏览器），所以 `clone-screens/` 为空，replica-diff 的截图比对还不能跑。

| ID | 日期 | 状态 | 缺什么 | 比预想难的地方 |
|---|---|---|---|---|
| G1 侧栏 | 2026-12-01 | done | 折叠后的部署状态只在顶栏 | 嵌套路由的高亮要靠空路径子路由 |
| G2 顶栏 | 2026-12-01 | done | — | 面包屑父级写在路由 meta 里 |
| S01 Overview | 2026-12-01 | done | — | — |
| S02 Playground | 2026-12-01 | done | 图是静态 SVG，不能拖动 | 原来用 Vue Flow + dagre 自动布局，属于逻辑，改成手排坐标 |
| S03 Agents | 2026-12-01 | done | — | — |
| S04 New agent | 2026-12-01 | done | 字段固定，不随 graph 的 schema 变化 | — |
| S05 Agent 详情 | 2026-12-01 | done | — | — |
| S06 Conversations | 2026-12-01 | done | 批量操作条常驻展示 | — |
| S07 对话详情 | 2026-12-01 | done | — | — |
| S08 Approvals | 2026-12-01 | done | — | — |
| S09 Automations | 2026-12-01 | done | 右侧面板固定显示第一条 | — |
| S10 定时任务详情 | 2026-12-01 | done | — | — |
| S11 Memory | 2026-12-01 | done | — | — |
| S12 Knowledge | 2026-12-01 | done | — | 模板里用对象下标取图标会让 vue-tsc 报错，改成 v-if 分支 |
| S13 Monitoring | 2026-12-01 | done | — | — |
| S14 Traces | 2026-12-01 | done | — | — |
| S15 Trace 详情 | 2026-12-01 | done | 瀑布条的偏移量直接写在数据里 | — |
| S16 Evaluations | 2026-12-01 | done | — | — |
| S17 Logs | 2026-12-01 | done | — | — |
| S18 Revisions | 2026-12-01 | done | — | — |
| S19 Configuration | 2026-12-01 | done | — | — |
| S20 Developer | 2026-12-01 | done | — | — |
| S21 Deployments | 2026-12-01 | done | — | 表格/卡片切换用 Tabs 实现，不写脚本 |
| S22 New deployment | 2026-12-01 | done | 三种来源的字段没有联动 | 单选卡片用原生 radio + has-checked 样式，不写脚本 |
| S23–S27 设置 | 2026-12-01 | done | — | — |
| S28 UI kit | 2026-12-01 | done | — | — |
| S29 404 | 2026-12-01 | done | — | — |

## 2026-12-01 改成与 skillroute 一致的工作区

- 目录：pnpm 工作区，`apps/web` + `packages/*`。`packages/shadcn`、`packages/components` 从 skillroute 同步（包名改为 @console/*，shadcn 另加 checkbox、progress、tags-input）；`composables`、`i18n`、`models`、`queries`、`schemas` 按要求只做占位。
- 路由：vue-router 换成 TanStack Router 按文件生成，页面写成 `routes/_shell/x.ts` + `x.component.vue`；详情页用路径参数（`$agent`、`$thread`、`$automation`、`$trace`）。
- 外壳：区域图标栏 + 圆角卡片面板（二级导航、顶栏面包屑和搜索、内容区），与 skillroute 相同；原侧栏的部署切换器移到顶栏面包屑最前面，工作区切换移到账号菜单，用量卡片去掉；设置页的子导航并入二级导航。
- 页面：29 个页面的内容和布局保留，外框换成 Page / Panel / Metric / Tag / Chart，主题换成 skillroute 的浅色主题，表格样式对齐 DataTable，色调改为 gray / orange / blue / green / red。
- 验证：`pnpm typecheck`（三个有代码的包）通过；`pnpm build` 通过；`node replica/test/smoke.mjs` 服务端渲染 29 个路由，无报错、无 Vue 警告，侧栏高亮和面包屑正确。仍未在浏览器里看过（会话闸未通过）。
- 对比度：沿用 skillroute 主题后 18 组里 4 组没到 AA，见 `design/components.md`。

## 2026-12-01 外壳对齐 skillroute 下午的新版

- 图标栏：标志移到底部；底部加帮助菜单（文档、命令面板、联系支持）；通知改成带「N unread」标签的列表。
- 二级导航：标题右侧加搜索按钮；底部加「Quick actions」和命令面板行；最下方加部署健康卡片。部署切换器从顶栏移到导航标题下方。
- 顶栏：面包屑只保留「区域 / 当前页」；搜索框换成 skillroute 的样式；右侧加语言、深色模式和快捷操作按钮（语言和深色模式只有样子）。
- 命令面板：外壳统一打开（搜索框、导航、帮助菜单、⌘K），选中后跳转。
- 路由：区域和页面写到叶子路由上，删掉各目录的 route.ts；页面键 `new` 拆成 `create`（新建 agent）和 `launch`（新建部署）。
- 组件：同步 skillroute 新的 Tag（无边框）和色调（固定色值）。
- 验证：类型检查、构建通过；冒烟测试 29 个路由全部 OK，面包屑为「区域 / 当前页」。

## 2026-12-01 国际化

- 依赖：catalog 加 vue-i18n；`@console/i18n` 放文案和数字、日期格式，`@console/composables` 放 `useLanguage`，结构照 skillroute。默认简体中文，另有英文。
- 接入：`main.ts` 创建 i18n（组合式 API，回退到 zh-CN）；根路由调用 `useLanguage()`，把浏览器里存的 `console.language` 同步到 i18n 和 `<html lang>`；顶栏语言菜单改成可切换。
- 文案：28 个页面、外壳（图标栏、导航、顶栏、部署切换器、命令面板、页面标题）、404 和公共组件（复制框、代码块、agent 图）的界面文字都换成 `t()`。中英文各 915 条，键和占位符一一对应。
- 示例数据：状态、环境、角色、套餐、评估类型、计划频率改成枚举值，显示时翻译；英文相对时间（"2 min ago"）改成中性时间（`MM-DD HH:mm`）；通知、提醒规则、调试步骤、审批时间线等句子改成「键 + 参数」。
- 不翻译：客户数据和技术标识（agent 名称和描述、对话、记忆、文档、提交信息、日志、模型名、路径、cron、时区名等），规则写在 README 的「国际化」。
- 验证：`pnpm typecheck`（五个包）通过；`pnpm build` 通过；冒烟测试改成中英文各渲染一遍，58 项全部 OK，无报错、无 Vue 警告、无缺失文案；生成语言文件时检查了两边键一致、占位符一致、每条消息都能被 vue-i18n 编译。中文页面上剩下的英文逐条看过，都是客户数据或技术标识。仍未在浏览器里看过（会话闸未通过），切换语言的实际效果、中文下的排版宽度没有验证。

## 2026-12-01 修复：开发时页面报 Failed to fetch dynamically imported module

- 现象：`pnpm dev` 开着时，页面报 `Failed to fetch dynamically imported module: …/node_modules/.vite/deps/TooltipContentHoverable-….js`，服务器对这些文件返回 504 Outdated Optimize Dep。
- 原因：冒烟测试另起一个 Vite 服务器，和 `pnpm dev` 共用 `apps/web/node_modules/.vite`。测试启动时重新预打包依赖，换掉了开发服务器还在引用的分块文件。
- 处理：冒烟测试改用单独的缓存目录 `node_modules/.vite-smoke`；更新 `vite.config.ts` 的修改时间（内容不变），让开发服务器原地重启、重新预打包。
- 验证：从开发服务器按浏览器的方式请求整张模块图（含各页面懒加载的部分），335 个模块全部 200，连续两次结果一致；之后再跑冒烟测试（58 项 OK），开发服务器的缓存没有变化。没有在浏览器里看。
