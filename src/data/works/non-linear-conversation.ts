import type { Work } from './types';

const work: Work = {
  slug: 'non-linear-conversation',
  title: '非线性对话',
  latin: 'CONVERSATION CANVAS',
  claim:
    '持续阅读和全局浏览不该是两种界面，它们是同一个视野的远近，中间没有第二个页面。',
  year: '2026',
  role: '产品判断、交互设计与前端实现',
  status: '持续开发',
  summary:
    '把长对话从一条时间线改成一张持续画布：每个讨论是画布上的真实会话窗口，靠近是阅读，退远是总览，中间不换页面；草稿、阅读位置和来源接点都留在原对象上。',
  facts: [
    {
      label: '做了什么',
      value:
        '一个主讨论一张持续画布：会话节点就是阅读窗口，聚焦、退远和对照都只移动同一台摄像机。',
    },
    {
      label: '现在到哪',
      value:
        '画布、来源、嵌入协议和界面检查可用，整体 UI 仍未验收；执行内核已拆到独立的 harness 仓库。',
    },
    {
      label: '我负责',
      value:
        '画布、来源关系与前端实现由我推进；模型和执行能力按公开协议交给适配器。',
    },
  ],
  evidence: [
    {
      src: '/media/non-linear-conversation/continuous-overview.webp',
      alt: '拉远的画布：五张讨论卡连同它们之间的来源连线，左侧是讨论索引树，底部是缩放工具与当前视野。',
      caption: '五个讨论，挂在一张画布上',
    },
    {
      src: '/media/non-linear-conversation/continuous-focused.webp',
      alt: '聚焦后的单个讨论：正文、消息刻度和输入框，输入框里留着画布缩放前写下的草稿。',
      caption: '缩到哪，草稿都还在原处',
    },
    {
      src: '/media/non-linear-conversation/host-request.webp',
      alt: '会话里嵌着一张宿主请求卡，标题为「选择内容展示方式」，带阅读布局与补充说明，右上角状态是等待确认。',
      caption: 'AI 反过来向你提要求',
    },
    {
      src: '/media/non-linear-conversation/continuous-light.webp',
      alt: '浅色主题下的同一张讨论，正文与输入器保持原位置，右下角浮出「已撤销上一次操作」回执。',
      caption: '浅色主题与撤销回执',
    },
    {
      src: '/media/non-linear-conversation/continuous-mobile.webp',
      alt: '390 宽下的讨论卡：顶部是聚焦讨论与拉远全貌，正文、来源引用和输入器依次排下。',
      caption: '手机上还是那张讨论卡',
    },
  ],
  conclusion: [
    '退远再靠近，同一份正文、编辑器和滚动位置都没重建，还能接着刚才的草稿写。',
    '拖入、拖出、收起只改包含和位置，分支来源与上下文不变，整理不再悄悄改写讨论。',
    '没接宿主时只保存本地记录并说明原因，界面不生成假回复，也不暗示能执行本机命令。',
    '外部程序按公开类型接入，嵌入包和独立入口共用同一套画布与领域规则。',
  ],
  judgment: [
    {
      title: '视野，不是模式',
      body:
        '我把聚焦和全貌做成摄像机动作，而不是两套界面。一旦拆成画布摘要卡加独立阅读页，滚动位置、草稿和来源接点就要各存一份，返回时回来的已经是另一个对象。150px 外层摘要卡和 210px 固定内部讨论栏已经删除，也不允许用 CSS 隐藏后继续留着。代价是所有会话窗口要持续挂载，未激活的内容改用惰性和 Tab 隔离，不能靠「进一个页面才渲染一个」省事。',
    },
    {
      title: '来源、包含、来路各存一份',
      body:
        'parentId 只表示放在哪里，source 只表示从哪条消息分出，visits 只记录这次沿关系进入的路径。混用很省事，一棵树就能同时当来源和包含，但拖动一个箱子就会改写它从哪里分出，历史被悄悄改掉。所以我宁可多存两个字段，也不让整理动作获得上下文权限；侧栏直接选择不算进入，沿原句进入才留来路。',
    },
    {
      title: '不假装能跑',
      body:
        '没有宿主时不生成假回复，权限入口按适配器真实能力命名：纯文字连接显示「仅文字对话」，只读工具连接显示「读取与搜索」，那一轮只开放 read、glob、grep，修改和终端明确不做。我放弃了用假流式、假工具卡把演示填满的做法，代价是没接宿主时界面看起来功能很少，但每个能按的控件都真有作用。2026-11-05 之后执行内核整体迁出，作品只保留前端和通用接入。',
    },
  ],
  process: [
    {
      title: '一台摄像机管所有窗口',
      body:
        '所有会话窗口挂在同一个 scene-world 的 transform 下，摄像机按主聊天存在 spaceViewport 里。点击聚焦用约 420ms 缓动到目标，滚轮以指针为中心缩放，范围 0.06 到 6；用户在动画中滚轮或拖动会立刻打断，减少动态效果时直接落到同一落点。',
    },
    {
      title: '嵌套走同一份投影',
      body:
        '包含关系按 NEST_SCALE 0.72 逐层缩小，视觉下限 0.6。拖动时临时位置并入同一份递归几何投影，窗口、包含后代和来源线两端共用，松手才提交 parentId；局部坐标用逆投影换算，落点不会被父级缩放带走。',
    },
    {
      title: '三种关系分开存',
      body:
        'source 存 quote、messageId、occurrence 和到起点的 history 快照；visits 存这次进入的 boxId 与 scrollTop；parentId 只管包含。selectBox 从目标开始，enterBox 保留来路并折叠循环。',
    },
    {
      title: '文字连接按未完成处理',
      body:
        '内置适配器走 Chat Completions：SSE 和普通 JSON 共用同一套完成原因检查，断流、长度截断、内容过滤都报失败，并保留已经收到的部分文字。密钥只留在适配器私有内存，不进领域状态、localStorage、备份或错误日志。',
    },
    {
      title: '宿主协议的事件边界',
      body:
        '接入方实现 ConversationHost，send 用 text、activity、request、error、done 事件推进一轮。审批绑定发起它的轮次，只接受 allow-once 和 deny；停止、断开、刷新后未处理请求失效，迟到响应不能复活。离开讨论不中止执行。',
    },
  ],
  boundary: [
    '整体 UI 仍未验收。旧测试通过、代理复核的 ship 和已完成的 Goal 都不算数，这条写在仓库的 AGENTS.md 里。',
    '320×400 这类短窗里，画布适配把输入按钮压到约 34px，触控尺寸没解决；真机软键盘、触屏选区和屏幕阅读器都没验收。',
    '执行内核已在 2026-11-05 迁到独立仓库，这件作品保留画布、非线性逻辑、通用宿主接入和界面测试，不再承载完整的 Agent 循环与权限执行。',
  ],
  categories: ['产品', '界面'],
  pick: true,
  featured: true,
  order: 1,
};

export default work;
