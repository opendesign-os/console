# AgentOS Console（界面原型）

Zorvex（自托管、兼容 LangGraph Agent Server API 的服务端）管理控制台的**静态界面原型**。页面参照 LangSmith Deployment 和 Agno AgentOS 两个控制面设计；目录结构、页面骨架和视觉风格与 `E:\agentos\skillroute` 的 web 控制台保持一致。只有页面，没有业务逻辑：不请求接口、没有状态管理，内容来自 `apps/web/src/utils/samples.ts` 的示例数据。

## 目录

pnpm 工作区，结构与 skillroute 相同：

```
apps/
└── web/                 控制台（@console/web），说明见 apps/web/README.md
packages/
├── shadcn/              基础组件和主题（shadcn-vue），按需从 shadcn-vue 添加
├── components/          页面框架和数据展示：Page、Panel、Metric、Tag（色调）、Chart
├── composables/         组合式函数：语言切换（useLanguage）
└── i18n/                界面文案（简体中文、英文）和数字、日期格式
```

## 运行

在仓库根目录：

```
pnpm install
pnpm dev          # 开发服务器：http://localhost:5190/
pnpm build        # 构建到 apps/web/dist，并做类型检查
pnpm typecheck    # 所有包的类型检查
```

不需要环境变量，也不需要后端。

## 国际化

和 skillroute 一样用 vue-i18n（组合式 API）。默认简体中文，另有英文；顶栏的语言菜单切换，选择存在浏览器的 `console.language` 里，同时更新 `<html lang>`。文案的写法见 [AGENTS.md](AGENTS.md#国际化)。

## 页面骨架

与 skillroute 相同：
- 最左是区域图标栏：上面四个区域，下面是帮助、通知和标志。
- 右侧是圆角卡片面板，里面依次是二级导航、顶栏、内容区。
  - 二级导航：区域名、搜索和收起按钮、分组页面和角标、底部快捷操作、部署健康卡片。
  - 顶栏：「区域 / 当前页」面包屑、搜索框、语言、账号、深色模式、快捷操作。
- 命令面板由搜索框、导航搜索按钮、帮助菜单和 ⌘K 打开。

内容区每页用 `Page`（标题、说明、右侧操作）包起来，分块用 `Panel`，指标用 `Metric`，状态用 `Tag`。

区域和页面：

| 区域 | 页面 |
|---|---|
| Runtime | Overview、Playground、Agents、Conversations、Approvals、Automations、Memory、Knowledge |
| Observability | Monitoring、Traces、Evaluations、Logs |
| Deployment | Revisions、Configuration、Developer |
| Workspace | Deployments、Settings（General、Members、API keys、Integrations、Billing & usage）、UI kit |

前三个区域属于当前部署，二级导航标题下方是部署切换器；Workspace 不属于任何部署，不显示切换器。

## 规范

代码和文档的规范见 [AGENTS.md](AGENTS.md)：编码、文档、目录结构、路由、国际化，以及原型自己的约定。
