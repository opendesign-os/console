# 管理控制台

AgentOS Console 的界面原型：管理 Zorvex 部署，查看和调试 agent、对话、审批、定时任务、记忆、知识库，观测运行情况，管理修订、配置和工作区。页面只用 `src/utils/samples.ts` 里的示例数据，没有接口、没有业务逻辑。

主要的库：Vue 3、TanStack Router（按文件生成路由）、vue-i18n、Tailwind CSS 4、shadcn-vue（reka-ui）、Unovis（shadcn-vue 图表的底层）。

界面默认简体中文，顶栏的语言菜单可切到英文；文案在 `packages/i18n`，说明见仓库根目录 README 的「国际化」。

## 代码结构

```
vite.config.ts               构建配置
src/
├── main.ts                  创建应用：装上 i18n，挂载
├── router.ts                创建路由，注册路由和 staticData 的类型
├── styles.css               Tailwind 入口和主题
├── routeTree.gen.ts         路由树，由 TanStack Router 插件生成
├── routes/                  页面：x.ts 声明路由（区域、页面写在叶子路由上），x.component.vue 是页面
│   ├── __root.*             根路由（同步界面语言）和 404
│   ├── _shell.*             外壳：区域栏、页面导航、顶栏、命令面板
│   └── _shell/              各页面；-components/ 放外壳组件和菜单
├── components/              控制台自有组件：状态点、复制框、代码块、日志行、agent 图、两栏表单分节、空状态、标志
└── utils/
    ├── display.ts           显示规则：色调对应的圆点颜色
    └── samples.ts           示例数据：状态等写成枚举值，时间用中性格式，显示时再翻译
```

共享包在仓库根目录的 `packages/`：

| 包 | 内容 |
|---|---|
| `shadcn` | 基础组件和主题（shadcn-vue） |
| `components` | 页面框架、指标卡、标签、图表 |
| `composables` | 组合式函数：useLanguage（界面语言，存浏览器） |
| `i18n` | 文案（zh-CN、en-US）和数字、日期格式 |

## 运行

在仓库根目录：

```
pnpm install
pnpm dev          # 开发服务器：http://localhost:5190/
pnpm build        # 构建到 apps/web/dist，并做类型检查
pnpm typecheck    # 所有包的类型检查
```
