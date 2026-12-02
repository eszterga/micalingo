import { publicPrivateGuide } from './publicPrivateGuide';
import { derDieDasGuide } from './guides/derDieDas';
import { germanCasesGuide } from './guides/germanCases';
import { germanTensesGuide } from './guides/germanTenses';
import { germanVerbsGuide } from './guides/germanVerbs';
import { modalVerbsGuide } from './guides/modalVerbs';
import { adjectiveEndingsGuide } from './guides/adjectiveEndings';
import { germanPrepositionsGuide } from './guides/germanPrepositions';
import { germanWordOrderGuide } from './guides/germanWordOrder';
import { nounPluralsGuide } from './guides/nounPlurals';
import { germanVocabularyGuide } from './guides/germanVocabulary';
import { germanPhrasesGuide } from './guides/germanPhrases';
import { lookalikesGuide } from './guides/lookalikes';

export type LearnLang = 'en' | 'de' | 'hu';

export type LearnGuide = {
  slug: string;
  published: string;
  minutes: number;
  title: Record<LearnLang, string>;
  description: Record<LearnLang, string>;
  body: Record<LearnLang, string>;
};

function pick<T>(map: Record<LearnLang, T>, lang: LearnLang): T {
  return map[lang] || map.en;
}

/** Original lessons, then the one page about how the library works. */
export const LEARN_GUIDES: LearnGuide[] = [
  derDieDasGuide,
  germanCasesGuide,
  germanTensesGuide,
  germanVerbsGuide,
  modalVerbsGuide,
  adjectiveEndingsGuide,
  germanPrepositionsGuide,
  germanWordOrderGuide,
  nounPluralsGuide,
  germanVocabularyGuide,
  germanPhrasesGuide,
  lookalikesGuide,
  publicPrivateGuide,
] as unknown as LearnGuide[];

export function getLearnGuide(slug: string): LearnGuide | undefined {
  const mapped = slug === 'german-exam-prep' ? 'public-and-private' : slug;
  return LEARN_GUIDES.find((g) => g.slug === mapped);
}

export function guideTitle(guide: LearnGuide, lang: LearnLang) {
  return pick(guide.title, lang);
}

export function guideDescription(guide: LearnGuide, lang: LearnLang) {
  return pick(guide.description, lang);
}

export function guideBody(guide: LearnGuide, lang: LearnLang) {
  return pick(guide.body, lang);
}

/** First blocks of a lesson, for quiz pages that link to the full text. */
export function previewMarkdown(markdown: string, blocks = 8): string {
  return markdown.replace(/\r\n/g, '\n').split(/\n\n+/).slice(0, blocks).join('\n\n');
}
