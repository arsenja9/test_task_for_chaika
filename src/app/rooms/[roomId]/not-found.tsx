import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import { t } from '@/shared/lib/i18n/dictionary';

export default function RoomNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-clay">{t('details.eyebrow')}</p>
        <h1 className="mt-4 font-display text-5xl text-ink">{t('details.notFoundTitle')}</h1>
        <p className="mt-4 text-muted">{t('details.notFoundBody')}</p>
        <Link
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest"
          href="/"
        >
          <ArrowLeft
            aria-hidden="true"
            size={16}
          />{' '}
          {t('details.back')}
        </Link>
      </div>
    </main>
  );
}
