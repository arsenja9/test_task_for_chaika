'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, ChevronDown, Search, Users, X } from 'lucide-react';

import { searchParamsSchema, serializeSearchParams, type SearchParams } from '@/entities/search';
import { addDays, getBookingWindow } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';
import { Button, Counter, FieldShell } from '@/shared/ui';

interface SearchFormProps {
  initialSearch: SearchParams;
}

type FormAges = Array<number | null>;

export function SearchForm({ initialSearch }: SearchFormProps) {
  const router = useRouter();
  const { today, yearFromToday } = getBookingWindow();
  const [checkIn, setCheckIn] = useState(initialSearch.checkIn);
  const [checkOut, setCheckOut] = useState(initialSearch.checkOut);
  const [rooms, setRooms] = useState(initialSearch.guests.rooms);
  const [adults, setAdults] = useState(initialSearch.guests.adults);
  const [childAges, setChildAges] = useState<FormAges>(initialSearch.guests.childAges);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);

  const updateChildCount = (count: number) => {
    setChildAges((current) =>
      count > current.length ? [...current, ...Array<null>(count - current.length).fill(null)] : current.slice(0, count),
    );
  };

  const submit = () => {
    const candidate = {
      checkIn,
      checkOut,
      guests: { rooms, adults, childAges },
    };
    const parsed = searchParamsSchema.safeParse(candidate);

    if (!parsed.success) {
      setInvalid(true);
      return;
    }

    setInvalid(false);
    setGuestsOpen(false);
    router.push(`/?${serializeSearchParams(parsed.data).toString()}`, { scroll: false });
  };

  const summary = t('search.summary', {
    adults,
    adultLabel: adults === 1 ? t('search.adult_one') : t('search.adult_other'),
    children: childAges.length,
    childLabel: childAges.length === 1 ? t('search.child_one') : t('search.child_other'),
    rooms,
    roomLabel: rooms === 1 ? t('search.room_one') : t('search.room_other'),
  });
  const maxCheckOut = checkIn ? [addDays(checkIn, 30), yearFromToday].sort()[0] : yearFromToday;

  return (
    <section className="relative z-20 mx-auto -mt-14 w-[min(1180px,calc(100%-2rem))] rounded-[1.75rem] border border-white/80 bg-white/95 p-4 shadow-[0_20px_70px_rgba(31,45,38,0.14)] backdrop-blur md:p-6">
      <div className="mb-4 flex items-center justify-between gap-4 px-1">
        <div>
          <h2 className="font-display text-2xl text-ink">{t('search.title')}</h2>
          <p className="mt-1 hidden text-xs text-muted sm:block">{t('search.dateRange')}</p>
        </div>
        <div className="hidden size-11 place-items-center rounded-full bg-mist text-forest md:grid">
          <Search aria-hidden="true" size={19} />
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.35fr_auto]">
        <FieldShell icon={<CalendarDays aria-hidden="true" size={18} />} invalid={invalid} label={t('search.checkIn')}>
          <input
            className="mt-1 w-full bg-transparent text-sm font-semibold text-ink outline-none"
            max={yearFromToday}
            min={today}
            type="date"
            value={checkIn}
            onChange={(event) => {
              const nextCheckIn = event.target.value;
              setCheckIn(nextCheckIn);
              if (checkOut <= nextCheckIn) setCheckOut(addDays(nextCheckIn, 1));
            }}
          />
        </FieldShell>

        <FieldShell icon={<CalendarDays aria-hidden="true" size={18} />} invalid={invalid} label={t('search.checkOut')}>
          <input
            className="mt-1 w-full bg-transparent text-sm font-semibold text-ink outline-none"
            max={maxCheckOut}
            min={checkIn ? addDays(checkIn, 1) : today}
            type="date"
            value={checkOut}
            onChange={(event) => setCheckOut(event.target.value)}
          />
        </FieldShell>

        <div className="relative">
          <button
            aria-expanded={guestsOpen}
            aria-label={t('search.openGuests')}
            className="flex min-h-18 w-full items-center gap-3 rounded-2xl border border-line bg-white px-4 text-left transition hover:border-sage"
            type="button"
            onClick={() => setGuestsOpen((open) => !open)}
          >
            <Users aria-hidden="true" className="text-forest" size={18} />
            <span className="min-w-0 flex-1">
              <span className="block text-[0.68rem] font-bold tracking-[0.1em] text-muted uppercase">
                {t('search.guests')}
              </span>
              <span className="mt-1 block truncate text-sm font-semibold text-ink">{summary}</span>
            </span>
            <ChevronDown aria-hidden="true" className="text-muted" size={17} />
          </button>

          {guestsOpen ? (
            <div className="absolute top-[calc(100%+0.6rem)] right-0 left-0 z-30 rounded-2xl border border-line bg-white p-4 shadow-[0_22px_60px_rgba(31,45,38,0.18)] md:left-auto md:w-[340px]">
              <div className="flex items-center justify-end md:hidden">
                <button className="grid size-8 place-items-center rounded-full bg-mist" type="button" onClick={() => setGuestsOpen(false)}>
                  <X aria-hidden="true" size={16} />
                </button>
              </div>
              <Counter label={t('search.rooms')} max={8} min={1} value={rooms} onChange={setRooms} />
              <div className="h-px bg-line" />
              <Counter label={t('search.adults')} max={16} min={1} value={adults} onChange={setAdults} />
              <div className="h-px bg-line" />
              <Counter
                description={t('search.childAgeHint')}
                label={t('search.children')}
                max={8}
                min={0}
                value={childAges.length}
                onChange={updateChildCount}
              />
              {childAges.length > 0 ? (
                <div className="grid grid-cols-2 gap-2 border-t border-line pt-4">
                  {childAges.map((age, index) => (
                    <label className="text-xs font-semibold text-muted" key={index}>
                      {t('search.childAge', { number: index + 1 })}
                      <select
                        className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-sage"
                        value={age ?? ''}
                        onChange={(event) => {
                          const next = [...childAges];
                          next[index] = event.target.value === '' ? null : Number(event.target.value);
                          setChildAges(next);
                        }}
                      >
                        <option value="">{t('search.childAgePlaceholder')}</option>
                        {Array.from({ length: 18 }, (_, value) => (
                          <option key={value} value={value}>
                            {value}
                          </option>
                        ))}
                      </select>
                    </label>
                  ))}
                </div>
              ) : null}
              <Button className="mt-4 w-full" onClick={() => setGuestsOpen(false)}>
                {t('search.done')}
              </Button>
            </div>
          ) : null}
        </div>

        <Button className="min-h-18 rounded-2xl px-7" onClick={submit}>
          <Search aria-hidden="true" size={17} />
          {t('search.submit')}
        </Button>
      </div>
      {invalid ? <p className="mt-3 px-1 text-sm font-medium text-error">{t('search.invalid')}</p> : null}
    </section>
  );
}
