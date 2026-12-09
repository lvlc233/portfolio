import type { Work } from './types';
import nonLinearConversation from './non-linear-conversation';
import agentUiLab from './agent-ui-lab';
import newHarness from './new-harness';
import noetikos from './noetikos';
import deepPaperResearcher from './deep-paper-researcher';
import videoMashupSkill from './video-mashup-skill';

export const works: Work[] = [
  nonLinearConversation,
  agentUiLab,
  newHarness,
  noetikos,
  deepPaperResearcher,
  videoMashupSkill,
].sort((a, b) => a.order - b.order);

export const featured = works.filter((work) => work.featured);
export const archive = works.filter((work) => !work.featured);

export function workBySlug(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export type { Work };
