import type { Work } from './types';

const work: Work = {
  slug: 'new-harness',
  title: 'New Harness',
  latin: 'AGENT HARNESS',
  claim: 'Agent 长什么样，不该由框架替他决定',
  year: '2026',
  role: '独立设计与开发',
  status: '持续开发',
  summary:
    '把 Agent 的运行形态和界面都做成契约上的可选项。模式只声明需要哪几类能力、按什么方式组织，不出现模型名和工具名；界面按对话路由出的动作动态提供表面，对话是唯一常驻入口，其余能力按需出现、用完收起。',
  facts: [
    { label: '做了什么', value: '一个可组合 Agent 运行形态的宿主，以及 Studio 与 TUI 两个界面壳' },
    { label: '现在到哪', value: '对话、表面路由、插件加载、会话中换模式都能跑通；还没有公开可访问的部署' },
    { label: '我负责', value: '全部：模式契约、插件平台、两个壳、交互设计' },
  ],
  evidence: [],
  conclusion: [
    '用户说「打开文件」「看用量」时，输入的是一次路由，返回 ui.open-surface，界面直接打开对应表面，而不是把这句话当成一个 coding 任务交给模型。',
    '模式只回答三件事：需要哪些能力类型、这些能力按什么组织（single / tool-loop / sequence）、默认受哪些策略约束。契约里不出现 provider、模型名或工具名。',
    '会话空闲时能换模式：宿主释放当前 harness，用同一个 sessionId 和新模式重建，历史继续，能力组织随之改变。',
    '能力生命周期写在 record 里，由 foldCapabilityEvents() 从事件算出 activation、lease、结算与状态；三个壳只做投影，不各自保存一份激活状态。',
  ],
  judgment: [
    {
      title: '不把 ReAct 写成运行时',
      body: '如果循环写死在运行时里，单次推理、先规划再执行这些运行方式就只能靠提示词近似，能力实现、模型名和工具名也会顺着循环漏进「模式」，换一种组织方式得改运行时。代价已经付过：模式没有热重载，因为它在组装期就被读进系统提示词，改文件要从下一次 createHarness() 才生效。',
    },
    {
      title: '表面不是页面',
      body: '很多产品把能力做成侧边栏或面板：能力只能被看见，不能被对话寻址，UI 一改能力就散。所以除对话外的一切都是表面，只有 panel / sheet / stage / command 四种形态，表面是状态与动作的渲染结果，不是一页固定界面。',
    },
    {
      title: '把选择放回问题空间',
      body: '可选项不是一张固定功能清单，而是一组抽象位：模式选的是能力类型与组织方式，UI 行只声明 slot，profile 决定挂哪些 bundle 行、打什么补丁。替换的单位始终是契约里的一个类型，动一处不牵动别处。代价是配置面变大，第一次用的人必须先理解这些抽象位。',
    },
  ],
  process: [
    {
      title: '路由：一次真实模型调用决定界面',
      body: '每次空闲发送时，输入区把消息、一小段最近对话与可召唤表面清单发到 POST /api/session/route，宿主用一次真实的模型调用返回 { mode, reason?, ui? }。界面据此打开表面或保持极简，路由结果本身也是可读的决策。',
    },
    {
      title: '模式：能力组织契约',
      body: '@new-harness/mode 把模式定义成能力类型加组织方式，内置 chat、react 与 plan-execute，<home>/modes/<id>.md 同名文件可以覆盖。会话空闲时 POST /api/session/mode 让宿主释放当前 harness，用同一个 sessionId 重建。',
    },
    {
      title: '插件：两条供给线',
      body: '宿主插件是 <home>/plugins/<name>/plugin.json 加一个入口模块，工件按内容哈希校验，安装升级删除走可恢复事务，注册了没声明的能力会被卸载。UI 插件是 <home>/ui-plugins/<dir>/ 下的 package.json 与 client.js，宿主把目录合成启动图，页面按行惰性 import，每个插件的 apply(api) 跑在自己的 Cordis fiber 上，卸载时级联撤回服务。',
    },
    {
      title: '事实只有一份',
      body: '能力生命周期写在 record 里，session 只是 record 上的视图。布局、键位、焦点归壳，active 与预览状态归宿主，壳之间不互相结算。仓库是 npm workspaces，组装只有一个点：@new-harness/base 的 createHarness(options)。',
    },
  ],
  boundary: [
    'UI 插件是本地受信代码，加载即执行，协议里没有沙箱——威胁模型是「会犯错的 agent」，不是恶意敌手。',
    '后端没暴露的操作，界面上就不存在：单条会话改名与删除、轮次重试、终端、设置写入都还没有。',
    '三个壳里 TUI 仍是半客户端，自己在本进程写 session，它消费同一套 capability 事实，却不进壳候选那条路。',
  ],
  categories: ['产品'],
  featured: true,
  order: 3,
};

export default work;
