export const site = {
  name: '李孝在',
  latin: 'LI XIAOZAI',
  /** 全站主张：这句话决定所有页面的语气，改之前先确认作品能印证它 */
  claim: '它凭什么长这样',
  title: '李孝在 — 它凭什么长这样',
  description:
    '每个界面、每个 Agent 的运行方式，我都先问它凭什么成立，再动手。作品与判断的记录。',
  email: 'lxz233556@gmail.com',
  github: 'https://github.com/lvlc233',
  location: '广州',
  /** 首页三条判断，每条指向一件作品 */
  stances: [
    {
      title: '对话不该是一条往下滚的时间线',
      body: '它是一张可以站远看的地图：讨论是画布上的对象，缩远看全貌，拉近读一条。',
      slug: 'non-linear-conversation',
      label: '非线性对话',
    },
    {
      title: '组件不该被当成页面的一部分',
      body: '它应该能被单独拿出来、单独演示、单独看状态——所以先做演示台，再做产品。',
      slug: 'agent-ui-lab',
      label: '组件演示台',
    },
    {
      title: 'Agent 的形态不该由框架替人决定',
      body: '把运行方式做成契约上的可选项，而不是把 ReAct 写死进运行时。',
      slug: 'new-harness',
      label: 'New Harness',
    },
  ],
};
