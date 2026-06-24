import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarDays, CheckCircle2, Users } from 'lucide-react';

import { getAvailableRoomById } from '@/entities/room';
import { parseSearchParams, type SearchQuery } from '@/entities/search';
import { PaymentForm } from '@/features/mock-payment';
import { buildRoomDetailsUrl } from '@/features/view-room';
import { formatCurrency, formatShortDate, nightsBetween } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';

interface CheckoutPageProps {
  searchParams: Promise<SearchQuery>;
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const query = await searchParams;
  const roomId = first(query.roomId);

  if (!roomId) notFound();

  const search = parseSearchParams(query);
  const room = getAvailableRoomById(roomId, search);

  if (!room) notFound();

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
    <main className="grid min-h-screen place-items-center bg-paper px-4 py-12">
      <section className="w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-[0_22px_70px_rgba(31,45,38,0.12)]">
        <div className="bg-ink px-6 py-8 text-white md:px-9">
          <CheckCircle2
            aria-hidden="true"
            className="text-sage"
            size={32}
          />
          <p className="mt-5 text-xs font-bold tracking-[0.18em] text-white/55">{t('checkout.eyebrow')}</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl">{t('checkout.title')}</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/65">{t('checkout.subtitle')}</p>
        </div>

        <div className="grid md:grid-cols-[0.85fr_1.15fr]">
          <div className="border-b border-line bg-mist/55 p-6 md:border-r md:border-b-0 md:p-9">
            <dl className="grid gap-6">
              <div>
                <dt className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{t('checkout.room')}</dt>
                <dd className="mt-2 font-display text-2xl text-ink">{t(room.nameKey)}</dd>
              </div>
              <div>
                <dt className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{t('checkout.total')}</dt>
                <dd className="mt-2 font-display text-2xl text-ink">
                  {formatCurrency(room.totalPrice, room.currency)}
                </dd>
                <dd className="mt-1 text-xs text-muted">{t('room.perStay', { nights })}</dd>
              </div>
              <div className="flex gap-3">
                <CalendarDays
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-forest"
                  size={18}
                />
                <div>
                  <dt className="font-semibold text-ink">{t('checkout.stay')}</dt>
                  <dd className="mt-1 text-sm text-muted">
                    {formatShortDate(search.checkIn)} – {formatShortDate(search.checkOut)}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <Users
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-forest"
                  size={18}
                />
                <div>
                  <dt className="font-semibold text-ink">{t('checkout.party')}</dt>
                  <dd className="mt-1 text-sm text-muted">{guestSummary}</dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 rounded-2xl bg-white p-4 text-sm leading-6 text-muted">{t('checkout.notice')}</div>

            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-ink"
              href={buildRoomDetailsUrl(room.id, search)}
            >
              <ArrowLeft
                aria-hidden="true"
                size={16}
              />{' '}
              {t('checkout.back')}
            </Link>
          </div>

          <div className="p-6 md:p-9">
            <PaymentForm totalLabel={formatCurrency(room.totalPrice, room.currency)} />
          </div>
        </div>
      </section>
    </main>
  );
}
