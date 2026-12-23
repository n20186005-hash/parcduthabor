import { useTranslations } from 'next-intl';

export default function WeatherSection() {
  const t = useTranslations('weather');

  return (
    <section id="weather" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display mb-3 text-3xl font-semibold sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <p className="mb-4" style={{ color: 'var(--text-secondary)' }}>{t('subtitle')}</p>
        <a
          href="https://meteofrance.com/previsions-meteo-france/rennes/35000"
          className="font-semibold underline"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('officialForecast')}
        </a>
      </div>
    </section>
  );
}
