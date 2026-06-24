import { BedDouble, Coffee, Maximize2, ShieldCheck, Users, Wifi } from 'lucide-react';

import type { Room } from '@/entities/room';
import type { SearchParams } from '@/entities/search';
import { addDays, formatShortDate } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';

interface RoomOverviewProps {
  room: Room;
  search: SearchParams;
}

export function RoomOverview({ room, search }: RoomOverviewProps) {
  const bedLabel = room.beds === 1 ? t('room.bed_one') : t('room.bed_other');
  const cancellation =
    room.cancellation.type === 'non-refundable'
      ? t('room.nonRefundable')
      : t('room.refundable', {
          date: formatShortDate(addDays(search.checkIn, -room.cancellation.refundableUntilDaysBefore)),
        });

  return (
    <section className="py-8 md:py-10">
      <p className="text-xs font-bold tracking-[0.18em] text-clay">{t('details.eyebrow')}</p>
      <h1 className="mt-3 font-display text-4xl tracking-[-0.02em] text-ink md:text-6xl">{t(room.nameKey)}</h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-muted">{t(room.descriptionKey)}</p>

      <ul className="mt-7 flex flex-wrap gap-3">
        <RoomFact
          icon={
            <Users
              aria-hidden="true"
              size={16}
            />
          }
          label={t('room.sleeps', { count: room.capacity })}
        />
        <RoomFact
          icon={
            <Maximize2
              aria-hidden="true"
              size={16}
            />
          }
          label={t('room.size', { size: room.size })}
        />
        <RoomFact
          icon={
            <BedDouble
              aria-hidden="true"
              size={16}
            />
          }
          label={t('room.bed', { count: room.beds, label: bedLabel })}
        />
      </ul>

      <div className="mt-10 border-t border-line pt-8">
        <h2 className="font-display text-2xl text-ink">{t('details.included')}</h2>
        <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <Amenity
            icon={
              <ShieldCheck
                aria-hidden="true"
                size={18}
              />
            }
            label={cancellation}
            tone="forest"
          />
          <Amenity
            icon={
              <Coffee
                aria-hidden="true"
                size={18}
              />
            }
            label={room.mealPlan === 'breakfast' ? t('room.breakfast') : t('room.roomOnly')}
          />
          {room.amenityKeys.map((key) => (
            <Amenity
              icon={
                <Wifi
                  aria-hidden="true"
                  size={18}
                />
              }
              key={key}
              label={t(key)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface LabeledIconProps {
  icon: React.ReactNode;
  label: string;
}

function RoomFact({ icon, label }: LabeledIconProps) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink">
      {icon}
      {label}
    </li>
  );
}

function Amenity({ icon, label, tone = 'ink' }: LabeledIconProps & { tone?: 'forest' | 'ink' }) {
  return (
    <p className={`flex items-start gap-3 rounded-2xl bg-white p-4 ${tone === 'forest' ? 'text-forest' : 'text-ink'}`}>
      <span className="mt-0.5 shrink-0">{icon}</span>
      {label}
    </p>
  );
}
