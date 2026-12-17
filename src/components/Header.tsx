'use client';

import { useTranslations } from 'next-intl';
import { useLocale } from 'next-intl';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { nearbyUI } from '@/lib/nearby/ui';
import type { NearbyLocale } from '@/lib/nearby/types';
import { useState, useEffect } from 'react';

export default function Header({ solid = false }: { solid?: boolean }) {
  const t = useTranslations('header');
  const locale = useLocale();
  const standalone = ['de', 'it', 'es'].includes(locale);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const showBackground = solid || scrolled;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: showBackground ? 'var(--bg-secondary)' : 'transparent',
        borderBottom: showBackground ? '1px solid var(--border-color)' : 'none',
        backdropFilter: showBackground ? 'blur(12px)' : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href={`/${locale}`} className="font-display text-lg font-semibold tracking-tight" style={{ color: showBackground ? 'var(--text-primary)' : '#fff' }}>
          Parc du Thabor
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {(standalone ? ['horaires', 'plan', 'map'] : ['gallery', 'reviews', 'map']).map((section) => (
            <a
              key={section}
              href={standalone && section !== 'map' ? `/${locale}/${section}` : `/${locale}#${section}`}
              className="text-sm font-medium transition-colors"
              style={{ color: showBackground ? 'var(--text-secondary)' : 'rgba(255,255,255,0.85)' }}
            >
              {t(section)}
            </a>
          ))}
          <a href={`/${locale}/alentours`} className="text-sm font-medium"
            style={{ color: showBackground ? 'var(--text-secondary)' : 'rgba(255,255,255,0.85)' }}>
            {nearbyUI[locale as NearbyLocale].explore}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>
      </div>
    </header>
  );
}
