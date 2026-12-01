# AgentOS Console（界面原型）

Zorvex（自托管、兼容 LangGraph Agent Server API 的服务端）管理控制台的**静态界面原型**。页面参照 LangSmith Deployment 和 Agno AgentOS 两个控制面设计；目录结构、页面骨架和视觉风格与 `E:\agentos\skillroute` 的 web 控制台保持一致。只有页面，没有业务逻辑：不请求接口、没有状态管理，内容来自 `apps/web/src/samples.ts` 的示例数据。

## 目录

pnpm 工作区，结构与 skillroute 相同：

```
apps/
└── web/                 控制台（@console/web），说明见 apps/web/README.md
packages/
├── shadcn/              基础组件和主题（shadcn-vue），从 skillroute 同步，另加 checkbox、progress、tags-input
├── components/          页面框架和数据展示：Page、Panel、Metric、Tag（色调）、Chart
├── composables/         组合式函数：语言切换（useLanguage）
├── i18n/                界面文案（简体中文、英文）和数字、日期格式
├── models/              占位
├── queries/             占位
└── schemas/             占位
replica/                 调研、设计令牌、功能清单、构建记录、冒烟测试
```

共享包按源码引用，不单独构建。`models`、`queries`、`schemas` 还是占位，只有 `package.json` 和空的 `src/index.ts`，接入逻辑时再按 skillroute 的分工填充：`models` 放实体，`schemas` 放接口表，`queries` 放请求和查询。

## 运行

在仓库根目录：

```
pnpm install
pnpm dev                       # 开发服务器：http://localhost:5190/
pnpm build                     # 构建到 apps/web/dist，并做类型检查
pnpm typecheck                 # 所有包的类型检查
node replica/test/smoke.mjs    # 在 Node 里用中、英文各服务端渲染一遍全部路由，报告错误、Vue 警告、缺失的文案、侧栏高亮和面包屑
node replica/test/smoke.mjs --english    # 另外列出中文页面上还是英文的文字，用来查漏翻
```

不需要环境变量，也不需要后端。

## 国际化

和 skillroute 一样用 vue-i18n（组合式 API）。默认简体中文，另有英文；顶栏的语言菜单切换，选择存在浏览器的 `console.language` 里，同时更新 `<html lang>`。

- 文案在 `packages/i18n/src/locales/`：`zh-CN.ts` 是类型来源，`en-US.ts` 标注为同一类型，两边的键对不上时 `pnpm typecheck` 会报错。
- 键按作用域分：`ui` 放多个页面共用的词，`app`、`shell`、`missing`、`copy`、`graph` 是外壳和公共组件，`status`、`env`、`role`、`plan`、`kind`、`cadence`、`chart` 是示例数据里的枚举，其余每个页面一个作用域（如 `overview`、`agents`、`keys`）。
- 示例数据只放枚举值和中性的时间（`MM-DD HH:mm`、`YYYY-MM-DD`），显示时再翻译；计数用 vue-i18n 的复数写法（英文区分单复数）。
- 不翻译的内容：客户自己的数据和标识，例如 agent 名称和描述、对话和记录、记忆、文档名和正文、图和工具的说明、提交信息、日志、评估器名称，以及模型名、文件路径、cron 表达式、时区名等技术标识。
- 加文案：两个语言文件同时加同一个键，页面里用 `t('作用域.键')`；需要把加粗数字嵌进句子时用 `I18nT`（见概览页）。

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

## 约定

- 页面里没有业务逻辑：不写 `ref`、`watch` 和请求。外壳和 skillroute 一样，有少量界面交互：用路由匹配结果算出当前区域和页面（`routes/_shell/-components/menu.ts`），命令面板的开关和 ⌘K，导航收起，页面标题，语言切换；`Chart` 里有图表库要求的取值函数。页面里唯一的 `computed` 在会话详情，让含译文的信息列表随语言切换。
- 深色模式按钮只有样子，只有浅色主题。
- 选中、展开、颜色等展示状态写在示例数据里，模板不做业务判断；模板里少数三元表达式只用来在译文和数据之间选一个（例如过期的密钥显示「已过期」）。
- 弹窗、抽屉、确认框用各自的 Trigger 打开；视图切换用 Tabs；单选卡片用原生 radio。
- 颜色用主题变量和色调（`Tag` 的 gray、orange、blue、green、red），不写颜色值。
- 界面文字都用 `t()` 从 `@console/i18n` 取，模板里不写死界面文字。

## 文档

- `replica/recon.md`：两个参照对象的共同模式、界面清单、流程、推断的数据模型
- `replica/sources.md`、`replica/research/`：公开资料来源和调研原稿
- `replica/features.csv`：功能清单（来源、置信度、界面是否已做）
- `replica/design/`：令牌和组件规格
- `replica/build-log.md`：构建记录

## 备份

- `.backup/console-before-prototype-20261201.zip`：最初带逻辑的版本
- `.backup/console-prototype-before-workspace-20261201.zip`：改成工作区之前的原型
