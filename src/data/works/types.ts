export type Evidence = {
  /** /media/<slug>/<file>.webp */
  src: string;
  alt: string;
  /** 图片下方的 mono 说明 */
  caption: string;
};

export type Fact = { label: string; value: string };

export type Block = {
  title: string;
  body: string;
};

export type Work = {
  slug: string;
  title: string;
  /** mono kicker，全大写英文，例如 CONVERSATION CANVAS */
  latin: string;
  /** 一句话判断，首页与详情页的大标题。要求能被作品印证，不是描述 */
  claim: string;
  year: string;
  role: string;
  status: string;
  /** 60–90 字，详情页顶部的一段 */
  summary: string;
  /** 3 条事实：做了什么 / 现在到哪 / 你负责哪块 */
  facts: Fact[];
  /** 证据数组，第一项是主视觉；没有就留空数组 */
  evidence: Evidence[];
  /** 结论层：3–4 条结果，每条一句话 */
  conclusion: string[];
  /** 判断层：3 条，写为什么这么做、放弃了什么 */
  judgment: Block[];
  /** 过程层：3–5 条，写怎么做的，落到具体机制 */
  process: Block[];
  /** 边界层：1–3 条，写没做好的地方 */
  boundary: string[];
  /** 分类维度：首页按类聚焦用 */
  categories: string[];
  /** 首页「从这里开始」的推荐位，全站只标一件 */
  pick?: boolean;
  /** 不走进详情页模板时，直接指定的地址（例如可交互的效果页） */
  href?: string;
  /** 尚未成形的占位条目：索引里照常出现，但不能点进详情 */
  placeholder?: boolean;
  featured: boolean;
  order: number;
};
