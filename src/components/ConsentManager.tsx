'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  readStoredPrefs,
  storePrefs,
  syncAnalytics,
  watchConsent,
  type ConsentPrefs,
} from '@/lib/analytics';

type Copy = {
  title: string;
  message: string;
  accept: string;
  reject: string;
  manage: string;
  settingsPath: string;
  saveError: string;
};

const COPY: Record<string, Copy> = {
  fr: {
    title: 'Respect de votre vie privée',
    message:
      "Nous utilisons des cookies pour mesurer l’audience du site avec Google Analytics, si vous l’acceptez.",
    accept: 'Tout accepter',
    reject: 'Tout refuser',
    manage: 'Personnaliser',
    settingsPath: '/fr/cookie-settings',
    saveError: 'Le choix n’a pas pu être enregistré. La mesure d’audience est désactivée sur cette page.',
  },
  en: {
    title: 'Your privacy matters',
    message:
      'We use Google Analytics cookies to measure site traffic if you consent.',
    accept: 'Accept all',
    reject: 'Reject all',
    manage: 'Customise',
    settingsPath: '/en/cookie-settings',
    saveError: 'Your choice could not be saved. Analytics is off on this page.',
  },
  zh: {
    title: '我们尊重您的隐私',
    message:
      '经你同意后，本站使用 Google Analytics Cookie 统计访问数据。',
    accept: '全部接受',
    reject: '全部拒绝',
    manage: '自定义设置',
    settingsPath: '/zh/cookie-settings',
    saveError: '无法保存你的选择。此页面的访问统计已关闭。',
  },
  de: {
    title: 'Ihre Privatsphäre ist uns wichtig',
    message:
      'Mit Ihrer Zustimmung verwenden wir Google-Analytics-Cookies zur Messung der Besuche.',
    accept: 'Alle akzeptieren',
    reject: 'Alle ablehnen',
    manage: 'Einstellungen',
    settingsPath: '/de/cookie-settings',
    saveError: 'Ihre Auswahl konnte nicht gespeichert werden. Die Reichweitenmessung ist auf dieser Seite deaktiviert.',
  },
  it: {
    title: 'La tua privacy conta',
    message:
      'Con il tuo consenso usiamo i cookie di Google Analytics per misurare il traffico del sito.',
    accept: 'Accetta tutto',
    reject: 'Rifiuta tutto',
    manage: 'Personalizza',
    settingsPath: '/it/cookie-settings',
    saveError: 'Non è stato possibile salvare la scelta. L’analisi del traffico è disattivata su questa pagina.',
  },
  es: {
    title: 'Tu privacidad importa',
    message:
      'Con tu consentimiento, usamos cookies de Google Analytics para medir el tráfico del sitio.',
    accept: 'Aceptar todo',
    reject: 'Rechazar todo',
    manage: 'Personalizar',
    settingsPath: '/es/cookie-settings',
    saveError: 'No se ha podido guardar tu elección. La medición de visitas está desactivada en esta página.',
  },
};

const LANG_HINTS = ['fr', 'en', 'zh', 'de', 'it', 'es'];

function resolveLang(pathname: string): string {
  const first = pathname.split('/').filter(Boolean)[0];
  if (first && LANG_HINTS.includes(first)) return first;
  if (typeof document !== 'undefined') {
    const htmlLang = document.documentElement.lang?.split('-')[0];
    if (htmlLang && LANG_HINTS.includes(htmlLang)) return htmlLang;
  }
  return 'fr';
}

export default function ConsentManager() {
  const pathname = usePathname();
  const lang = resolveLang(pathname);
  const copy = COPY[lang] ?? COPY.fr;
  const [visible, setVisible] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    if (window.parent !== window) return;
    const refresh = () => {
      const stored = readStoredPrefs();
      setVisible(!stored && !window.location.pathname.endsWith('/cookie-settings'));
      syncAnalytics();
    };
    const unwatch = watchConsent(refresh);
    refresh();
    return unwatch;
  }, []);

  useEffect(() => {
    if (window.parent === window) syncAnalytics();
  }, [pathname]);

  function choose(prefs: ConsentPrefs) {
    const saved = storePrefs(prefs);
    setSaveError(!saved);
    if (saved) setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-4"
      role="dialog"
      aria-label={copy.title}
      aria-live="polite"
    >
      <div
        className="max-w-3xl mx-auto rounded-2xl p-5 sm:p-6"
        style={{
          background: 'var(--card-bg)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.18)',
        }}
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              {copy.title}
            </p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {copy.message}
            </p>
            {saveError && <p role="status" className="mt-2 text-sm" style={{ color: 'var(--text-primary)' }}>{copy.saveError}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => choose({ analytics: false, marketing: false })}
              className="px-4 py-2 rounded-full text-sm font-medium border transition-colors"
              style={{
                color: 'var(--text-primary)',
                borderColor: 'var(--border-color)',
              }}
            >
              {copy.reject}
            </button>
            <a
              href={copy.settingsPath}
              className="px-4 py-2 rounded-full text-sm font-medium border transition-colors"
              style={{
                color: 'var(--text-primary)',
                borderColor: 'var(--border-color)',
              }}
            >
              {copy.manage}
            </a>
            <button
              type="button"
              onClick={() => choose({ analytics: true, marketing: false })}
              className="px-4 py-2 rounded-full text-sm font-medium text-white transition-colors"
              style={{ background: 'var(--accent)' }}
            >
              {copy.accept}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
