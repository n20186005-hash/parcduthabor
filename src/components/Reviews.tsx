import { useTranslations } from 'next-intl';
import { SITE } from '@/lib/site';

export default function Reviews() {
  const t = useTranslations('reviews');
  return (
    <section id="reviews" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display mb-4 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <a href={SITE.mapsShareUrl} className="font-medium underline" style={{ color: 'var(--accent)' }}>
          {t('moreReviews')} ↗
        </a>
      </div>
    </section>
  );
}
