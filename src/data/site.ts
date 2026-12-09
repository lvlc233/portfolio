import raw from '../../portfolio.config.json';

export interface SiteConfig {
  name: string;
  latin: string;
  title: string;
  description: string;
  email: string;
  github: string;
  location: string;
  school: string;
  status: string;
  intent: string[];
  siteUrl: string;
}

export const site: SiteConfig = raw;

export const researchDirections = [
  {
    title: 'Agent 形态不该被预设',
    body: '多数框架默认 Agent 走泛 ReAct：固定循环、固定工具集。但任务对形态的要求差别很大，把运行方式交给使用者组合，比替他选一个更接近真实需求。',
    link: '/work/new-harness',
    linkLabel: '在 New Harness 里怎么做',
  },
  {
    title: '交互应该跟着任务走',
    body: '复杂任务需要专用组件才处理得动，简单任务只需要一个输入框。让界面随任务动态提供能力、用完即收起，比让人在一套固定 UI 里将就更有价值。',
    link: '/work/new-harness',
    linkLabel: '见动态交互设计',
  },
  {
    title: '上下文是工程问题，不是容量问题',
    body: '上下文窗口变大不等于该塞更多。哪些信息该在什么时候进入、以什么结构进入、什么时候压缩，决定了同一模型能跑出什么结果。',
    link: '/work/new-harness',
    linkLabel: '相关实现',
  },
];
