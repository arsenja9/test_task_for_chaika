import { Check, LoaderCircle, Search } from 'lucide-react';

import { t } from '@/shared/lib/i18n/dictionary';
import { Button } from '@/shared/ui';

interface SearchActionProps {
  disabled: boolean;
  isDirty: boolean;
  isPending: boolean;
  onSubmit: () => void;
}

export function SearchAction({ disabled, isDirty, isPending, onSubmit }: SearchActionProps) {
  return (
    <Button
      className="min-h-18 rounded-2xl px-7"
      disabled={disabled}
      onClick={onSubmit}
    >
      {isPending ? (
        <LoaderCircle
          aria-hidden="true"
          className="animate-spin"
          size={17}
        />
      ) : isDirty ? (
        <Search
          aria-hidden="true"
          size={17}
        />
      ) : (
        <Check
          aria-hidden="true"
          size={17}
        />
      )}
      {isPending ? t('search.checking') : isDirty ? t('search.submit') : t('search.upToDate')}
    </Button>
  );
}
