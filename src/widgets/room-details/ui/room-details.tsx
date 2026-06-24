import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

import type { AvailableRoom, Room } from '@/entities/room';
import type { SearchParams } from '@/entities/search';
import { t } from '@/shared/lib/i18n/dictionary';

import { BookingCard } from './booking-card';
import { RoomGallery } from './room-gallery';
import { RoomOverview } from './room-overview';

interface RoomDetailsProps {
  availableRoom: AvailableRoom | undefined;
  backUrl: string;
  room: Room;
  search: SearchParams;
}

export function RoomDetails({ availableRoom, backUrl, room, search }: RoomDetailsProps) {
  return (
    <main className="min-h-screen bg-paper">
      <header className="border-b border-white/10 bg-ink text-white">
        <div className="mx-auto flex h-20 w-[min(1180px,calc(100%-2rem))] items-center justify-between">
          <Link
            className="font-display text-2xl tracking-wide"
            href={backUrl}
          >
            {t('nav.brand')}
          </Link>
          <p className="text-xs tracking-[0.16em] text-white/60 uppercase">{t('nav.location')}</p>
        </div>
      </header>

      <div className="mx-auto w-[min(1180px,calc(100%-2rem))] py-8 md:py-12">
        <Link
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-ink"
          href={backUrl}
        >
          <ArrowLeft
            aria-hidden="true"
            size={16}
          />
          {t('details.back')}
        </Link>

        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,.7fr)] lg:items-start">
          <div>
            <RoomGallery room={room} />
            <RoomOverview
              room={room}
              search={search}
            />
          </div>
          <BookingCard
            backUrl={backUrl}
            room={availableRoom}
            search={search}
          />
        </div>
      </div>
    </main>
  );
}
