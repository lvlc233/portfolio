import type { Work } from './types';

const work: Work = {
  slug: 'deep-paper-researcher',
  title: 'DeepPaperResearcher',
  latin: 'PAPER WORKBENCH',
  claim: '论文工具的最小单位是一篇已解析的原文，不是一次能出报告的提问',
  year: '2026',
  role: '独立开发',
  status: '持续开发',
  summary:
    '上传一篇论文后，阅读、笔记、总结、脑图与追问都挂在这篇论文和它的分块上，Agent 每一步输出都要能指回具体位置。后端按四层切开，上传不阻塞请求，AI 任务统一成 Job 加 SSE。',
  facts: [
    { label: '做了什么', value: '上传与解析、阅读页的笔记与脑图、统一的 Job 与 SSE 契约' },
    { label: '现在到哪', value: '外围能跑通；Agent 的规划、检索、报告三个节点还是占位返回' },
    { label: '我负责', value: '全部：后端分层、解析任务链、Agent 骨架与前端阅读页' },
  ],
  evidence: [],
  conclusion: [
    '上传只写一条记录就把解析任务投给 arq，后台依次做 PDF 解析、语义切分与向量化，进度靠状态字段推进。',
    '所有 AI 任务走同一套 Job：创建、轮询状态、订阅 SSE 拿进度与结果，事件固定为 start、progress、end、error 四种。',
    '鉴权、解析、检索与收藏、阅读页的笔记、脑图与报告分页、按层拆开的测试文件都能跑；Agent 层的结论目前是写死的。',
  ],
  judgment: [
    {
      title: '解析产物是所有 Agent 的公共输入',
      body: '让每个 Agent 各自去抓 PDF，等于每个节点都要重新解决文件在哪、块怎么切、页码怎么对齐。所以先把「上传—解析—分块」做实，Agent 只认分块，不认 PDF。代价是多 Agent 的并行推进被这条前置链路卡住，解析不动的时候上面什么都做不了。',
    },
    {
      title: 'Controller 不直接摸数据库',
      body: '按 Controller、Service、Infrastructure、business_model 四层切开，Service 返回 DTO 而不是实体，改表结构不至于牵动路由。代价是 schema 概念散在 controller 和 service 两处，加一个 Agent 之前得先猜 DTO 该放哪一层。',
    },
    {
      title: '先立契约再填能力',
      body: 'Job 与 SSE 的四种事件、Agent 的目录约定、人工介入的强弱两档，都先用占位实现把形状定下来，功能后接。代价是这一次交付里很多链路看着通、实际返回的是假数据，验收只能停在契约层面。',
    },
  ],
  process: [
    {
      title: '上传不阻塞请求',
      body: '先写论文记录，再把解析任务投进 Redis 交给 arq，后台任务链负责 PDF 解析、语义切分与向量化，用状态字段标记停在哪一步，失败了可以从那一步重来。',
    },
    {
      title: 'Job 加 SSE 收敛所有 AI 调用',
      body: '创建 job 拿到 id，之后既可以轮询状态，也可以订阅 SSE 事件流拿进度与结果。四种事件 start、progress、end、error 是前后端唯一约定，换掉后端实现不用改前端。',
    },
    {
      title: 'Agent 一个目录一套约定',
      body: '每个 Agent 独立目录：schema 用 TypedDict 装 messages 与业务上下文，node 是纯处理单元，agent.py 负责编译图与路由。人工介入分强弱两种，强中断走 LangGraph 的 interrupt，恢复靠 Postgres checkpointer。',
    },
  ],
  boundary: [
    'Agent 层只有骨架：子主题是拼字符串拼出来的，检索返回的是 arxiv 假条目，报告是把模板填满；公共工具里的论文读取与 arxiv 搜索还只回 TODO 文本。',
    'Job 的进度是假的：SSE 里五段 progress 由定时 sleep 推出来，前端看到的百分比不对应任何真实解析步骤。',
  ],
  categories: ['产品'],
  featured: false,
  order: 5,
};

export default work;
