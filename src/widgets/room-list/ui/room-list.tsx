import { DoorOpen } from 'lucide-react';

import type { AvailableRoom } from '@/entities/room';
import type { SearchParams } from '@/entities/search';
import { nightsBetween } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';

import { RoomCard } from './room-card';

interface RoomListProps {
  rooms: AvailableRoom[];
  search: SearchParams;
}

export function RoomList({ rooms, search }: RoomListProps) {
  const nights = nightsBetween(search.checkIn, search.checkOut);

  return (
    <section
      aria-live="polite"
      className="mx-auto w-[min(1180px,calc(100%-2rem))] py-16 transition duration-200 peer-data-[dirty=true]:pointer-events-none peer-data-[dirty=true]:opacity-45 peer-data-[pending=true]:pointer-events-none peer-data-[pending=true]:opacity-45 md:py-20"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-[0.18em] text-clay">{t('results.eyebrow')}</p>
          <h2 className="mt-2 font-display text-4xl text-ink md:text-5xl">
            {t('results.title', {
              count: rooms.length,
              roomLabel: rooms.length === 1 ? t('search.room_one') : t('search.room_other'),
            })}
          </h2>
        </div>
        <p className="text-sm text-muted">{t('results.subtitle', { nights })}</p>
      </div>

      {rooms.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              search={search}
            />
          ))}
        </div>
      ) : (
        <div className="grid min-h-72 place-items-center rounded-[1.75rem] border border-dashed border-line bg-white px-6 text-center">
          <div>
            <DoorOpen
              aria-hidden="true"
              className="mx-auto text-sage"
              size={36}
              strokeWidth={1.5}
            />
            <h3 className="mt-4 font-display text-2xl text-ink">{t('results.emptyTitle')}</h3>
            <p className="mt-2 text-sm text-muted">{t('results.emptyBody')}</p>
          </div>
        </div>
      )}
    </section>
  );
}
