import { CalendarDays, Users } from 'lucide-react';

import type { AvailableRoom } from '@/entities/room';
import type { SearchParams } from '@/entities/search';
import { buildCheckoutUrl } from '@/features/reserve-room';
import { formatCurrency, formatShortDate, nightsBetween } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';
import { ButtonLink } from '@/shared/ui';

interface BookingCardProps {
  backUrl: string;
  room: AvailableRoom | undefined;
  search: SearchParams;
}

export function BookingCard({ backUrl, room, search }: BookingCardProps) {
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const guestSummary = t('search.summary', {
    adults: search.guests.adults,
    adultLabel: search.guests.adults === 1 ? t('search.adult_one') : t('search.adult_other'),
    children: search.guests.childAges.length,
    childLabel: search.guests.childAges.length === 1 ? t('search.child_one') : t('search.child_other'),
    rooms: search.guests.rooms,
    roomLabel: search.guests.rooms === 1 ? t('search.room_one') : t('search.room_other'),
  });

  return (
    <aside className="rounded-[1.5rem] border border-line bg-white p-6 shadow-[0_18px_50px_rgba(31,45,38,0.1)] lg:sticky lg:top-6">
      <h2 className="font-display text-2xl text-ink">{t('details.booking')}</h2>
      <dl className="mt-6 space-y-5 text-sm">
        <BookingFact
          icon={
            <CalendarDays
              aria-hidden="true"
              size={18}
            />
          }
          label={t('details.dates')}
          value={`${formatShortDate(search.checkIn)} – ${formatShortDate(search.checkOut)}`}
        />
        <BookingFact
          icon={
            <Users
              aria-hidden="true"
              size={18}
            />
          }
          label={t('details.guests')}
          value={guestSummary}
        />
      </dl>
      <div className="my-6 h-px bg-line" />
      {room ? (
        <AvailableBooking
          nights={nights}
          room={room}
          search={search}
        />
      ) : (
        <UnavailableBooking backUrl={backUrl} />
      )}
    </aside>
  );
}

interface BookingFactProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function BookingFact({ icon, label, value }: BookingFactProps) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 shrink-0 text-forest">{icon}</span>
      <div>
        <dt className="font-semibold text-ink">{label}</dt>
        <dd className="mt-1 text-muted">{value}</dd>
      </div>
    </div>
  );
}

function AvailableBooking({ nights, room, search }: { nights: number; room: AvailableRoom; search: SearchParams }) {
  return (
    <>
      <div className="flex items-end justify-between gap-4">
        <p className="text-sm font-semibold text-ink">{t('details.total')}</p>
        <div className="text-right">
          <p className="font-display text-3xl text-ink">{formatCurrency(room.totalPrice, room.currency)}</p>
          <p className="mt-1 text-xs text-muted">{t('room.perStay', { nights })}</p>
        </div>
      </div>
      <ButtonLink
        className="mt-6 w-full"
        href={buildCheckoutUrl(room, search)}
        rel="noreferrer"
        target="_blank"
      >
        {t('room.reserve')}
      </ButtonLink>
      <p className="mt-4 text-center text-xs text-muted">{t('footer.note')}</p>
    </>
  );
}

function UnavailableBooking({ backUrl }: { backUrl: string }) {
  return (
    <div className="rounded-2xl bg-mist p-4">
      <p className="font-semibold text-ink">{t('details.unavailableTitle')}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{t('details.unavailableBody')}</p>
      <ButtonLink
        className="mt-4 w-full"
        href={backUrl}
      >
        {t('details.back')}
      </ButtonLink>
    </div>
  );
}
