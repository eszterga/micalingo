import AppLink from './AppLink';
import { useI18n } from '../I18nContext';
import ArticleBody from './ArticleBody';
import {
  getLearnGuide,
  guideBody,
  guideTitle,
  previewMarkdown,
  type LearnLang,
} from '../lib/learnContent';

export default function StudyGuide({
  slug,
  variant = 'full',
}: {
  slug?: string;
  variant?: 'full' | 'preview';
}) {
  const { t, language } = useI18n();
  if (!slug) return null;
  const guide = getLearnGuide(slug);
  if (!guide) return null;
  const lang = language as LearnLang;
  const body = guideBody(guide, lang);
  const markdown = variant === 'preview' ? previewMarkdown(body) : body;

  return (
    <article className="bg-white/80 backdrop-blur-xl border border-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 md:p-10">
      <h2 className="text-2xl md:text-3xl font-extrabold text-blue-950 mb-4">{guideTitle(guide, lang)}</h2>
      <ArticleBody markdown={markdown} />
      <p className="mt-6">
        <AppLink to={`/learn/${guide.slug}`} className="text-blue-700 font-bold underline underline-offset-2 hover:text-blue-900">
          {variant === 'preview' ? (t('learn_read_full') || 'Read the full lesson') : (t('learn_open_page') || 'Open this lesson on its own page')}
        </AppLink>
      </p>
    </article>
  );
}
