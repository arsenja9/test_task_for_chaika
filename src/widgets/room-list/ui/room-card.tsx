import Image from 'next/image';
import { BedDouble, ChevronRight, Coffee, Maximize2, ShieldCheck, Sparkles, Users, Wifi } from 'lucide-react';

import type { AvailableRoom } from '@/entities/room';
import type { SearchParams } from '@/entities/search';
import { buildRoomDetailsUrl } from '@/features/view-room';
import { addDays, formatCurrency, formatShortDate, nightsBetween } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';
import { ButtonLink } from '@/shared/ui';

interface RoomCardProps {
  room: AvailableRoom;
  search: SearchParams;
}

export function RoomCard({ room, search }: RoomCardProps) {
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const cancellation =
    room.cancellation.type === 'non-refundable'
      ? t('room.nonRefundable')
      : t('room.refundable', {
          date: formatShortDate(addDays(search.checkIn, -room.cancellation.refundableUntilDaysBefore)),
        });
  const bedLabel = room.beds === 1 ? t('room.bed_one') : t('room.bed_other');

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(31,45,38,0.12)]">
      <div className="relative aspect-[4/3] shrink-0 overflow-hidden bg-mist">
        <Image
          fill
          priority={room.featured}
          alt={t(room.nameKey)}
          className="object-cover transition duration-700 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          src={room.image}
        />
        {room.featured ? (
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-bold text-ink shadow-sm backdrop-blur">
            <Sparkles
              aria-hidden="true"
              size={13}
            />
            {t('room.featured')}
          </span>
        ) : null}
      </div>

      <div className="flex min-h-[25rem] flex-1 flex-col p-5">
        <div>
          <h3 className="font-display text-[1.65rem] leading-tight text-ink">{t(room.nameKey)}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{t(room.descriptionKey)}</p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-ink/80">
          <li className="flex items-center gap-1.5">
            <Users
              aria-hidden="true"
              size={14}
            />{' '}
            {t('room.sleeps', { count: room.capacity })}
          </li>
          <li className="flex items-center gap-1.5">
            <Maximize2
              aria-hidden="true"
              size={14}
            />{' '}
            {t('room.size', { size: room.size })}
          </li>
          <li className="flex items-center gap-1.5">
            <BedDouble
              aria-hidden="true"
              size={14}
            />{' '}
            {t('room.bed', { count: room.beds, label: bedLabel })}
          </li>
        </ul>

        <div className="my-5 h-px bg-line" />

        <div className="space-y-2.5 text-sm">
          <p className="flex items-start gap-2 text-forest">
            <ShieldCheck
              aria-hidden="true"
              className="mt-0.5 shrink-0"
              size={16}
            />
            <span>{cancellation}</span>
          </p>
          <p className="flex items-center gap-2 text-ink/80">
            <Coffee
              aria-hidden="true"
              size={16}
            />
            {room.mealPlan === 'breakfast' ? t('room.breakfast') : t('room.roomOnly')}
          </p>
          <p className="flex items-center gap-2 text-ink/80">
            <Wifi
              aria-hidden="true"
              size={16}
            />
            {room.amenityKeys.map((key) => t(key)).join(' · ')}
          </p>
        </div>

        <div className="mt-auto pt-6">
          <div className="mb-2 min-h-4">
            {room.inventory <= 2 ? (
              <p className="text-xs font-semibold text-clay">{t('room.onlyLeft', { count: room.inventory })}</p>
            ) : null}
          </div>
          <div className="flex items-end justify-end gap-4">
            <div className="text-right">
              <p className="font-display text-2xl text-ink">{formatCurrency(room.totalPrice, room.currency)}</p>
              <p className="text-[0.68rem] text-muted">{t('room.perStay', { nights })}</p>
            </div>
          </div>
          <ButtonLink
            className="mt-4 w-full"
            href={buildRoomDetailsUrl(room.id, search)}
          >
            {t('room.details')}
            <ChevronRight
              aria-hidden="true"
              size={16}
            />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
