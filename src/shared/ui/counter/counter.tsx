import { Minus, Plus } from 'lucide-react';

import { t } from '@/shared/lib/i18n/dictionary';

interface CounterProps {
  label: string;
  description?: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}

export function Counter({ label, description, value, min, max, onChange }: CounterProps) {
  return (
    <div className="flex items-center justify-between gap-6 py-3">
      <div>
        <p className="text-sm font-semibold text-ink">{label}</p>
        {description ? <p className="mt-0.5 text-xs text-muted">{description}</p> : null}
      </div>
      <div className="flex items-center gap-3">
        <button
          aria-label={t('search.decrease', { label })}
          className="grid size-9 place-items-center rounded-full border border-line text-ink transition hover:border-sage disabled:opacity-35"
          disabled={value <= min}
          type="button"
          onClick={() => onChange(value - 1)}
        >
          <Minus
            aria-hidden="true"
            size={15}
          />
        </button>
        <output className="w-5 text-center text-sm font-semibold text-ink">{value}</output>
        <button
          aria-label={t('search.increase', { label })}
          className="grid size-9 place-items-center rounded-full border border-line text-ink transition hover:border-sage disabled:opacity-35"
          disabled={value >= max}
          type="button"
          onClick={() => onChange(value + 1)}
        >
          <Plus
            aria-hidden="true"
            size={15}
          />
        </button>
      </div>
    </div>
  );
}
