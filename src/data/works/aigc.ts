import type { Work } from './types';

/** 占位条目：AIGC 这一类还没有成形作品，先占住位置，别装作有。 */
const work: Work = {
  slug: 'aigc',
  title: 'AIGC 生成',
  latin: 'GENERATIVE',
  claim: '图与视频这一类还在攒，攒够了再上',
  year: '待补',
  role: '占位',
  status: '占位',
  summary:
    '这一类目前只有一个视频混剪的 Agent Skill（已归档在下面），图片生成还没有能拿出来的作品。先把位置留着，等有东西再填。',
  facts: [
    { label: '已有', value: '视频混剪与特效复刻（Agent Skill，失败案例在归档里）' },
    { label: '还缺', value: '图片生成、视频生成各一件能独立看的成品' },
    { label: '为什么留着', value: '缺的那一类不能靠别的类型补位' },
  ],
  evidence: [],
  conclusion: [],
  judgment: [],
  process: [],
  boundary: [],
  categories: ['生成'],
  placeholder: true,
  featured: false,
  order: 8,
};

export default work;
