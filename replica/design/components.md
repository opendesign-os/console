# 设计系统：令牌和组件

2026-12-01 起，视觉风格与 `E:\agentos\skillroute` 的 web 控制台保持一致：主题和基础组件从它的 `packages/shadcn` 同步，页面框架和数据展示组件从它的 `packages/components` 同步。原先自定的深色令牌已作废。

- 主题：`packages/shadcn/src/theme.css`（浅色，没有深色）。正文 13px，Inter 加系统中文字体；主色蓝色；`--good`、`--bad` 表示好坏；图表 5 色。
- 色调：`packages/components/src/data/tone.ts`，gray、orange、blue、green、red 五种，用于 `Tag`、导航角标和状态点。
- 令牌镜像：`tokens.json` 把上面两处的取值写成十六进制，供对比度检查用。
- 对比度：`python contrast.py replica/design/tokens.json`，18 组里 4 组没到 AA（2026-12-01）：
  - 次要文字在灰底和背景上：4.43、4.39，标准 4.5
  - `--good` 绿字在白底上：3.30
  - 输入框边框对白底：1.26，界面元素的标准是 3
  
  这几处来自 skillroute 共用的主题，两边要一起改，所以这次没有动。页面里原来用来表示警告的橙字已从 orange-600 改为 orange-700（5.18，达标）。
- 图标：Lucide。没有使用 LangSmith 或 Agno 的任何图标、标志、配色和文案。

## 外壳（apps/web/src/routes/_shell.component.vue）

与 skillroute 2026-12-01 下午的版本逐项对齐。

```
Rail（_shell/-components/Rail.vue）
  内容      顶部四个区域图标（Runtime、Observability、Deployment、Workspace）；底部依次是帮助菜单
            （文档、命令面板 ⌘K、联系支持）、通知（「N unread」标签、全部已读、列表）、标志
  状态      当前区域淡蓝底蓝色图标；通知红点
  a11y      区域图标带 tooltip 和 aria-label

Navigation（_shell/-components/Navigation.vue）
  内容      区域名 + 搜索（打开命令面板）+ 收起；部署切换器（仅部署内的三个区域，console 特有）；
            分组标题（11px 大写）；页面链接 + 角标（色调）；底部「Quick actions」和命令面板行（⌘K）；
            最下方部署健康卡片（待处理数、24 小时运行成功数、Review 链接），窗口矮于 760px 时隐藏
  状态      当前页 data-status=active：淡蓝底、蓝色图标；收起后顶栏出现展开按钮
  数据      menu.ts 里的静态菜单和快捷操作；当前区域和页面取路由匹配结果里最后一个 staticData（area、page）

Topbar（_shell/-components/Topbar.vue）
  内容      面包屑只有「区域 / 当前页」，当前页是灰底标签 → 搜索框（⌘+K）→ 右侧：语言、账号
            （角色、工作区单选、退出）、深色模式、快捷操作（深色闪电按钮）
  说明      语言菜单可切换简体中文 / English（useLanguage，选择存在浏览器）；深色模式按钮只有样子，只有浅色主题

Switcher（_shell/-components/Switcher.vue）
  内容      导航标题下方的整行按钮：部署名、健康点；下拉列出全部部署（状态点、环境、地址）、全部部署、新建、连接已有服务器

Palette、Commands（_shell/-components/）
  内容      外壳统一打开：顶栏搜索框、导航搜索按钮、导航命令面板行、帮助菜单、⌘K；
            按区域分组的页面、agent、快捷操作，选中后跳转
```

## 页面组件（packages/components）

```
Page        标题（18 半粗）、说明、右侧 #actions；正文 p-6、块间距 16px
Panel       卡片标题（15 半粗）+ #actions；flush 时正文贴边，用于表格
Metric      图标 + 标签、24 半粗数值、可选单位、涨跌（好坏色）、明细行
Tag         色调标签，可带圆点
Chart       面积 + 折线（Unovis），图例、十字线提示；序列用 { key, label, color }
```

## 控制台自有组件（apps/web/src/components）

```
Dot         色调圆点（大小由调用处给）
Section     两栏表单分节：左标题和说明，右字段；放在 rounded-xl 卡片里，分节之间 1px 分隔
Copyable    等宽值 + 复制按钮
Snippet     带标题栏的代码块
Stream      日志行：行号、时间、级别（INFO 蓝、WARN 橙、ERROR 红）、来源或构建步骤
Graph       agent 图（静态 SVG），可高亮一个节点
Notice      空状态和错误状态（与 skillroute 相同）
Logo        标志
```

## 表格

不用 skillroute 的 DataTable（它需要列定义），直接用 shadcn 的 Table，但样式与 DataTable 一致：表头行 `bg-muted/60`，表头 `h-9 text-xs font-normal text-muted-foreground`，单元格 `h-10`，首尾列 `pl-5` / `pr-5`。

## 页面状态

没有逻辑，页面没法在空、加载、错误之间切换，三种状态集中放在 `/design`（UI kit）：空状态和错误用 Notice，加载用 Skeleton。
