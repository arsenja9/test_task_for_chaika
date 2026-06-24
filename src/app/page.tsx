import Image from 'next/image';
import { MapPin } from 'lucide-react';

import { getAvailableRooms } from '@/entities/room';
import { parseSearchParams, type SearchQuery } from '@/entities/search';
import { SearchForm } from '@/features/search-rooms';
import { t } from '@/shared/lib/i18n/dictionary';
import { RoomList } from '@/widgets/room-list';

interface HomePageProps {
  searchParams: Promise<SearchQuery>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const search = parseSearchParams(await searchParams);
  const rooms = getAvailableRooms(search);

  return (
    <main className="min-h-screen overflow-hidden">
      <section className="relative min-h-[500px] bg-ink text-white md:min-h-[560px]">
        <Image
          fill
          priority
          alt=""
          aria-hidden="true"
          className="object-cover opacity-45"
          sizes="100vw"
          src="/rooms/terrace-studio.svg"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,35,29,.94)_0%,rgba(15,35,29,.72)_45%,rgba(15,35,29,.16)_100%)]" />
        <div className="relative mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-col">
          <nav className="flex h-24 items-center justify-between border-b border-white/15">
            <div>
              <p className="font-display text-2xl tracking-wide">{t('nav.brand')}</p>
              <p className="mt-0.5 flex items-center gap-1 text-[0.65rem] tracking-[0.15em] text-white/65 uppercase">
                <MapPin
                  aria-hidden="true"
                  size={11}
                />{' '}
                {t('nav.location')}
              </p>
            </div>
            <span className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white/85">
              {t('footer.note')}
            </span>
          </nav>

          <div className="max-w-3xl py-16 md:py-20">
            <p className="text-xs font-bold tracking-[0.2em] text-white/65">{t('app.eyebrow')}</p>
            <h1 className="mt-5 max-w-2xl font-display text-5xl leading-[1.02] tracking-[-0.03em] text-balance md:text-7xl">
              {t('app.title')}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/72 md:text-lg">{t('app.subtitle')}</p>
          </div>
        </div>
      </section>

      <SearchForm initialSearch={search} />
      <RoomList
        rooms={rooms}
        search={search}
      />

      <footer className="border-t border-line bg-white py-8">
        <div className="mx-auto flex w-[min(1180px,calc(100%-2rem))] flex-col gap-2 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg text-ink">{t('nav.brand')}</p>
          <p>{t('footer.note')}</p>
        </div>
      </footer>
    </main>
  );
}
