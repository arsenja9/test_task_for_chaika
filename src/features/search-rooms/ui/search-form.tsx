'use client';

import { Search } from 'lucide-react';

import type { SearchParams } from '@/entities/search';
import { addDays } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';

import { useRoomSearch } from '../model/use-room-search';
import { DateField } from './date-field';
import { GuestPicker } from './guest-picker';
import { SearchAction } from './search-action';

interface SearchFormProps {
  initialSearch: SearchParams;
}

export function SearchForm({ initialSearch }: SearchFormProps) {
  const search = useRoomSearch(initialSearch);

  return (
    <section
      className="peer relative z-20 mx-auto -mt-14 w-[min(1180px,calc(100%-2rem))] rounded-[1.75rem] border border-white/80 bg-white/95 p-4 shadow-[0_20px_70px_rgba(31,45,38,0.14)] backdrop-blur md:p-6"
      data-dirty={search.isDirty}
      data-pending={search.isPending}
    >
      {search.isPending ? <div className="absolute inset-x-6 top-0 h-1 animate-pulse rounded-full bg-sage" /> : null}
      <SearchHeader />

      <div className="grid gap-3 md:grid-cols-[1fr_1fr_1.35fr_auto]">
        <DateField
          invalid={search.invalid}
          label={t('search.checkIn')}
          max={search.yearFromToday}
          min={search.today}
          value={search.checkIn}
          onChange={search.changeCheckIn}
        />
        <DateField
          invalid={search.invalid}
          label={t('search.checkOut')}
          max={search.maxCheckOut}
          min={search.checkIn ? addDays(search.checkIn, 1) : search.today}
          value={search.checkOut}
          onChange={search.changeCheckOut}
        />
        <GuestPicker
          adults={search.adults}
          childAges={search.childAges}
          incompleteChildAges={search.incompleteChildAges}
          isOpen={search.guestsOpen}
          isPending={search.isPending}
          rooms={search.rooms}
          summary={search.summary}
          onAdultsChange={search.changeAdults}
          onChildAgeChange={search.changeChildAge}
          onChildCountChange={search.changeChildCount}
          onClose={search.closeGuestEditor}
          onOpen={search.openGuestEditor}
          onRoomsChange={search.changeRooms}
          onSubmit={search.submit}
        />
        <SearchAction
          disabled={!search.isDirty || search.isPending || search.incompleteChildAges}
          isDirty={search.isDirty}
          isPending={search.isPending}
          onSubmit={search.submit}
        />
      </div>

      <p
        aria-live="polite"
        className="mt-3 min-h-5 px-1 text-sm font-medium text-muted"
      >
        {search.isPending ? t('search.checking') : search.isDirty ? t('search.unsavedChanges') : ''}
      </p>
      {search.invalid ? <p className="mt-3 px-1 text-sm font-medium text-error">{t('search.invalid')}</p> : null}
    </section>
  );
}

function SearchHeader() {
  return (
    <div className="mb-4 flex items-center justify-between gap-4 px-1">
      <div>
        <h2 className="font-display text-2xl text-ink">{t('search.title')}</h2>
        <p className="mt-1 hidden text-xs text-muted sm:block">{t('search.dateRange')}</p>
      </div>
      <div className="hidden size-11 place-items-center rounded-full bg-mist text-forest md:grid">
        <Search
          aria-hidden="true"
          size={19}
        />
      </div>
    </div>
  );
}
