import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopicRelated from '@/components/TopicRelated';

const baseUrl = 'https://parcduthabor.com';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'fr' }];
}

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: 'Horaires du Parc du Thabor à Rennes | Calendrier saisonnier',
  description:
    "Horaires d'ouverture officiels du Parc du Thabor à Rennes par période de l'année, accès libre et gratuit et conseils pour planifier votre visite.",
  alternates: {
    canonical: `${baseUrl}/fr/horaires`,
    languages: {
      fr: `${baseUrl}/fr/horaires`,
      'x-default': `${baseUrl}/fr/horaires`,
    },
  },
  robots: { index: true, follow: true },
};

export default async function HorairesPage() {
  const t = await getTranslations({ locale: 'fr', namespace: 'hours' });
  const seasonal = t.raw('seasonal') as { period: string; time: string }[];

  return (
    <>
      <Header solid />
      <main>
        <section className="section-padding pt-28">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-medium mb-2" style={{ color: 'var(--accent)' }}>
              Parc du Thabor · Rennes
            </p>
            <h1
              className="font-display text-3xl sm:text-5xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              Horaires d’ouverture du Parc du Thabor
            </h1>
            <p className="text-lg mb-10" style={{ color: 'var(--text-secondary)' }}>
              {t('intro')}
            </p>

            <h2 className="font-medium text-lg mb-4" style={{ color: 'var(--text-primary)' }}>
              {t('tableTitle')}
            </h2>
            <div className="overflow-hidden rounded-xl border" style={{ borderColor: 'var(--border-color)' }}>
              <table className="w-full text-left">
                <thead>
                  <tr style={{ background: 'var(--bg-tertiary)' }}>
                    <th className="px-5 py-3 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {t('periodLabel')}
                    </th>
                    <th className="px-5 py-3 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                      {t('hoursLabel')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {seasonal.map((row) => (
                    <tr
                      key={row.period}
                      style={{
                        borderTop: '1px solid var(--border-color)',
                      }}
                    >
                      <td className="px-5 py-3 text-sm" style={{ color: 'var(--text-primary)' }}>
                        {row.period}
                      </td>
                      <td className="px-5 py-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {row.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
              className="rounded-xl p-5 mt-6 flex items-start gap-4"
              style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" className="flex-shrink-0 mt-0.5">
                <path d="M3 12h18M12 3v18" />
                <circle cx="12" cy="12" r="9" />
              </svg>
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {t('greenhouseTitle')}
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  {t('greenhouseTime')}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm" style={{ color: 'var(--text-muted)' }}>
              <a href="https://environnement-sante.metropole.rennes.fr/parcs-et-jardins-de-la-metropole/" className="underline">Horaires publiés par la Ville de Rennes</a> · {t('tip')}
            </p>
          </div>
        </section>

        <TopicRelated current="horaires" />
      </main>
      <Footer />
    </>
  );
}


