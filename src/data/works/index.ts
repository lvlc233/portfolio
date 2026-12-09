import type { Work } from './types';
import nonLinearConversation from './non-linear-conversation';
import frontendEffects from './frontend-effects';
import agentUiLab from './agent-ui-lab';
import newHarness from './new-harness';
import noetikos from './noetikos';
import deepPaperResearcher from './deep-paper-researcher';
import videoMashupSkill from './video-mashup-skill';
import aigc from './aigc';

export const works: Work[] = [
  nonLinearConversation,
  frontendEffects,
  agentUiLab,
  newHarness,
  noetikos,
  deepPaperResearcher,
  videoMashupSkill,
  aigc,
].sort((a, b) => a.order - b.order);

/** 有独立页面的作品（占位条目与自定义 href 的不走详情模板） */
export const detailWorks = works.filter((work) => !work.href && !work.placeholder);

export const featured = works.filter((work) => work.featured);
export const archive = works.filter((work) => !work.featured);

/** 分类从数据里长出来，不在页面里写死 */
export const categories = [...new Set(works.flatMap((work) => work.categories))];

export function workBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export type { Work };
