---
title: "New Harness"
slug: "new-harness"
tagline: "一个由使用现场决定界面与 Agent 形态的宿主"
year: "2026"
role: "独立设计与开发"
status: "持续开发"
featured: true
order: 1
tags: ["Agent", "Harness", "交互", "插件"]
stack: ["TypeScript", "React", "Node.js", "Vite"]
links: [{ label: "GitHub", url: "https://github.com/lvlc233/harness" }]
---

## 为什么做这个

项目起点是一个判断：harness 之间的差别不在能力清单，而在体验。`docs/Philosophy.md` 把 harness 定义成「关于 Agent 以何种方式向其他存在提供某种交互体验的系统」，只有体验与别的 harness 不同，它才有独立存在的充分含义。

另一条线是 Agent 形态。仓库没把 ReAct 当成默认真理，而是把它归为一种模式，组织方式是工具循环。循环若写死在运行时里，单次推理、先规划再执行只能靠提示词近似，能力实现与模型名也会漏进「模式」。

## 解决什么问题

`docs/能力系统设计.md` 列出四类不成立的做法：

- 能力等于侧边栏：只能被看见，不能被对话寻址，UI 一改就散。
- 每个壳各自保存激活状态：Studio、TUI 与原生 app 各有一份真相。
- 能力生命周期写进第二份状态文件：重启、fork、删除都对不上。
- 组装被复制到每个入口。

对应的回答是 record-first：事实是事件，能力生命周期写在 record 里，`foldCapabilityEvents()` 从事件算出 activation、lease、结算与状态，session 只是 record 上的视图。壳只做投影，布局与焦点归壳，active 与预览状态归宿主。

## 核心设计

两个特点：动态的交互体验，Agent 形态不预设。

**动态交互**。对话是唯一常驻入口，UI 是动作空间的投影。Studio 静止时只有一个输入框；除对话外的一切都是表面（`SurfaceDef`），只有四种：`panel`、`sheet`、`stage`、`command`。每次空闲发送，输入区把消息、一段最近对话与可召唤表面清单发到 `POST /api/session/route`，宿主用一次真实模型调用返回 `{ mode, reason?, ui? }`。用户说「打开文件」「看用量」，返回 `ui.open-surface`，界面直接打开对应表面，而不是把这句话当成 coding 任务交给模型。

**形态不预设**。`@new-harness/mode` 把模式定义成能力组织契约，只回答三件事：需要哪些能力类型、这些能力按什么方式组织（`single` / `tool-loop` / `sequence`）、默认受哪些策略约束（目前只有 `planning`）。模式里不出现 provider、模型名或工具名，出现未知字段直接失败。内置 `chat`、`react` 与 `plan-execute`，`<home>/modes/<id>.md` 同名文件可以覆盖。会话空闲时能换模式：宿主释放当前 harness，用同一个 sessionId 和新模式重建，历史继续，能力组织随之改变。

支撑这两点的是两个机制。

插件化有两条供给线。宿主插件是 `<home>/plugins/<name>/plugin.json` 加一个入口模块，提供工具与服务：工件按内容哈希校验，安装、升级、删除走可恢复事务，权限声明在注册点强制，注册了没声明的插件会被卸载。UI 插件是 `<home>/ui-plugins/<dir>/` 下的 `package.json` 与 `client.js`，宿主把目录合成启动图 `GET /ui-plugins/boot.json`，页面按行惰性 `import()`，每个插件的 `apply(api)` 跑在自己的 Cordis fiber 上，卸载时级联撤回服务、执行 effect cleanup。入口只调用 `createHarness`，装配与能力开关由 profile 的 `bundles`、`compose`、`rows` 覆盖。

另一个机制是把选择放回问题空间。可选项不是一张固定功能清单，而是一组抽象位：模式选的是能力类型与组织方式，不是某个 provider；UI 行只声明 `slot`，`resolveRows(defaults, overrides)` 按 id 覆盖、禁用、换成另一行、排序；profile 决定挂哪些 bundle 行、打什么补丁。替换的单位是契约里的一个类型，动一处不牵动其它。

## 实现与交互

仓库是 npm workspaces：`packages/` 放能力与契约，`apps/` 放入口与组装。关键的包是 `packages/agent/mode`（模式契约）、`packages/plugin/plugin`（插件平台）、`packages/capability/runtime`（record、fold、租约与手势），以及 `packages/client-ui/*` 一组浏览器包：`core`、`kit`、`shell`、`chat`、`inspector`、`files`、`tasks`、`insights`、`extensions`、`settings`、`terminal`、`palette`、`plugin-host`。

能跑的壳有三个。`apps/cli` 是管道与 REPL 入口；`apps/tui` 是全屏终端，拆成纯函数 `reduce()`、`renderFrame()`、`Terminal` 接口与 capability 客户端四层，不依赖真实终端也能测；`apps/studio` 是对话优先的 Web 界面，React 19 + Vite。`apps/web` 是宿主本身，服务 `/api`、SSE 与 `/ui-plugins/*`。组装只有一个点：`@new-harness/base` 的 `createHarness(options)`。

对话走 SSE：`POST /api/chat` 推 `delta`、`assistant-blocks`、`tool`、`tool-result`、`approval`、`error`、`done`。运行中按 Enter 是排队，`⌘↵` 把当前输入注入正在跑的一轮；TUI 里审批显示成输入行上方的 `approve? <command> [y/N]`，并发工具按到达顺序逐个询问。

组件按任务动态提供，靠的就是上面两条供给线：内建表面来自 studio 的注册表，插件行来自 `boot.json`（`stage` 变舞台、`overlay` 变纸页、`inspector` 变面板）；`/ui-plugins/events` 推 revision，页面按插件 id 与 `rev` 做 diff，变更的插件先 `dispose` 再重新应用。

## 结果与反思

项目当前是持续开发状态，README、`docs/` 与各包 README 是它现在的说明书；能跑的入口是 `npm run chat`、`npm run tui`、`npm run web` 与 `npm run studio`。

几个已经付过代价的取舍：模式没有热重载，因为模式在组装期就被读进系统提示词，改文件从下一次 `createHarness()` 生效，换模式走的是重建 harness 而不是运行时打补丁。UI 插件是本地受信代码，加载模块即执行，协议不含沙箱，这里的威胁模型是「会犯错的 agent」，不是恶意敌手。TUI 仍是半客户端，自己在本进程写 session，所以它消费同一套 capability 事实，却不进壳候选那条路。

也有明确的缺口：后端没有暴露的操作（单条会话改名与删除、轮次重试、终端、设置写入）在界面上就不存在；studio 的 README 把这称作数据诚实，错误显示服务端原文，空态说明缺什么。
