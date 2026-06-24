import { ChevronDown, Users, X } from 'lucide-react';

import type { FormAge } from '../model/use-room-search';
import { t } from '@/shared/lib/i18n/dictionary';
import { Button, Counter } from '@/shared/ui';

interface GuestPickerProps {
  adults: number;
  childAges: FormAge[];
  incompleteChildAges: boolean;
  isOpen: boolean;
  isPending: boolean;
  rooms: number;
  summary: string;
  onAdultsChange: (value: number) => void;
  onChildAgeChange: (index: number, age: FormAge) => void;
  onChildCountChange: (value: number) => void;
  onClose: () => void;
  onOpen: () => void;
  onRoomsChange: (value: number) => void;
  onSubmit: () => void;
}

export function GuestPicker({
  adults,
  childAges,
  incompleteChildAges,
  isOpen,
  isPending,
  rooms,
  summary,
  onAdultsChange,
  onChildAgeChange,
  onChildCountChange,
  onClose,
  onOpen,
  onRoomsChange,
  onSubmit,
}: GuestPickerProps) {
  return (
    <div className="relative">
      <button
        aria-expanded={isOpen}
        aria-label={t('search.openGuests')}
        className="flex min-h-18 w-full items-center gap-3 rounded-2xl border border-line bg-white px-4 text-left transition hover:border-sage"
        type="button"
        onClick={isOpen ? onClose : onOpen}
      >
        <Users
          aria-hidden="true"
          className="text-forest"
          size={18}
        />
        <span className="min-w-0 flex-1">
          <span className="block text-[0.68rem] font-bold tracking-[0.1em] text-muted uppercase">
            {t('search.guests')}
          </span>
          <span className="mt-1 block truncate text-sm font-semibold text-ink">{summary}</span>
        </span>
        <ChevronDown
          aria-hidden="true"
          className="text-muted"
          size={17}
        />
      </button>

      {isOpen ? (
        <div className="absolute top-[calc(100%+0.6rem)] right-0 left-0 z-30 rounded-2xl border border-line bg-white p-4 shadow-[0_22px_60px_rgba(31,45,38,0.18)] md:left-auto md:w-[340px]">
          <div className="flex items-center justify-end md:hidden">
            <button
              className="grid size-8 place-items-center rounded-full bg-mist"
              type="button"
              onClick={onClose}
            >
              <X
                aria-hidden="true"
                size={16}
              />
            </button>
          </div>
          <Counter
            label={t('search.rooms')}
            max={8}
            min={1}
            value={rooms}
            onChange={onRoomsChange}
          />
          <div className="h-px bg-line" />
          <Counter
            label={t('search.adults')}
            max={16}
            min={rooms}
            value={adults}
            onChange={onAdultsChange}
          />
          <div className="h-px bg-line" />
          <Counter
            description={t('search.childAgeHint')}
            label={t('search.children')}
            max={8}
            min={0}
            value={childAges.length}
            onChange={onChildCountChange}
          />
          <ChildAgeFields
            childAges={childAges}
            onChange={onChildAgeChange}
          />
          {incompleteChildAges ? (
            <p className="mt-3 text-xs font-medium text-error">{t('search.completeChildAges')}</p>
          ) : null}
          <Button
            className="mt-4 w-full"
            disabled={incompleteChildAges || isPending}
            onClick={onSubmit}
          >
            {t('search.done')}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

interface ChildAgeFieldsProps {
  childAges: FormAge[];
  onChange: (index: number, age: FormAge) => void;
}

function ChildAgeFields({ childAges, onChange }: ChildAgeFieldsProps) {
  if (childAges.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-2 border-t border-line pt-4">
      {childAges.map((age, index) => (
        <label
          className="text-xs font-semibold text-muted"
          key={index}
        >
          {t('search.childAge', { number: index + 1 })}
          <select
            className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-sm text-ink outline-none focus:border-sage"
            value={age ?? ''}
            onChange={(event) => onChange(index, event.target.value === '' ? null : Number(event.target.value))}
          >
            <option value="">{t('search.childAgePlaceholder')}</option>
            {Array.from({ length: 18 }, (_, value) => (
              <option
                key={value}
                value={value}
              >
                {value}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}
