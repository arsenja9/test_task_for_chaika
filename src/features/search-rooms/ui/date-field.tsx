import { CalendarDays } from 'lucide-react';

import { FieldShell } from '@/shared/ui';

interface DateFieldProps {
  invalid: boolean;
  label: string;
  max: string;
  min: string;
  value: string;
  onChange: (value: string) => void;
}

export function DateField({ invalid, label, max, min, value, onChange }: DateFieldProps) {
  return (
    <FieldShell
      icon={
        <CalendarDays
          aria-hidden="true"
          size={18}
        />
      }
      invalid={invalid}
      label={label}
    >
      <input
        className="mt-1 w-full bg-transparent text-sm font-semibold text-ink outline-none"
        max={max}
        min={min}
        type="date"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </FieldShell>
  );
}
