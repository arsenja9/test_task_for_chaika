'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, CreditCard, LoaderCircle, LockKeyhole } from 'lucide-react';

import { t } from '@/shared/lib/i18n/dictionary';
import { Button } from '@/shared/ui';

interface PaymentFormProps {
  totalLabel: string;
}

type PaymentStatus = 'idle' | 'processing' | 'success';

const inputClassName =
  'mt-2 h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink outline-none transition placeholder:text-muted/55 focus:border-sage focus:ring-3 focus:ring-sage/15';

function formatCardNumber(value: string): string {
  return value
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim();
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

export function PaymentForm({ totalLabel }: PaymentFormProps) {
  const [status, setStatus] = useState<PaymentStatus>('idle');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  useEffect(() => {
    if (status !== 'processing') return;

    const timeout = window.setTimeout(() => setStatus('success'), 700);
    return () => window.clearTimeout(timeout);
  }, [status]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('processing');
  };

  if (status === 'success') {
    return (
      <div
        aria-live="polite"
        className="grid min-h-[28rem] place-items-center rounded-2xl bg-mist p-6 text-center"
      >
        <div>
          <span className="mx-auto grid size-16 place-items-center rounded-full bg-forest text-white">
            <CheckCircle2
              aria-hidden="true"
              size={30}
            />
          </span>
          <h2 className="mt-6 font-display text-3xl text-ink">{t('payment.successTitle')}</h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-muted">{t('payment.successBody')}</p>
          <p className="mt-5 text-xs font-bold tracking-[0.12em] text-forest uppercase">{t('payment.reference')}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl text-ink">{t('payment.title')}</h2>
          <p className="mt-2 text-sm leading-6 text-muted">{t('payment.subtitle')}</p>
        </div>
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-mist text-forest">
          <CreditCard
            aria-hidden="true"
            size={20}
          />
        </span>
      </div>

      <div className="mt-7 space-y-5">
        <label className="block text-sm font-semibold text-ink">
          {t('payment.cardholder')}
          <input
            required
            autoComplete="cc-name"
            className={inputClassName}
            placeholder={t('payment.cardholderPlaceholder')}
          />
        </label>

        <label className="block text-sm font-semibold text-ink">
          {t('payment.cardNumber')}
          <div className="relative">
            <input
              required
              autoComplete="cc-number"
              className={`${inputClassName} pr-12`}
              inputMode="numeric"
              minLength={19}
              placeholder={t('payment.cardNumberPlaceholder')}
              value={cardNumber}
              onChange={(event) => setCardNumber(formatCardNumber(event.target.value))}
            />
            <CreditCard
              aria-hidden="true"
              className="absolute top-1/2 right-4 -translate-y-1/2 text-muted"
              size={18}
            />
          </div>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="block text-sm font-semibold text-ink">
            {t('payment.expiry')}
            <input
              required
              autoComplete="cc-exp"
              className={inputClassName}
              inputMode="numeric"
              minLength={5}
              placeholder={t('payment.expiryPlaceholder')}
              value={expiry}
              onChange={(event) => setExpiry(formatExpiry(event.target.value))}
            />
          </label>
          <label className="block text-sm font-semibold text-ink">
            {t('payment.cvc')}
            <input
              required
              autoComplete="cc-csc"
              className={inputClassName}
              inputMode="numeric"
              maxLength={4}
              minLength={3}
              placeholder={t('payment.cvcPlaceholder')}
              value={cvc}
              onChange={(event) => setCvc(event.target.value.replace(/\D/g, '').slice(0, 4))}
            />
          </label>
        </div>
      </div>

      <Button
        className="mt-7 w-full"
        disabled={status === 'processing'}
        type="submit"
      >
        {status === 'processing' ? (
          <LoaderCircle
            aria-hidden="true"
            className="animate-spin"
            size={17}
          />
        ) : (
          <LockKeyhole
            aria-hidden="true"
            size={16}
          />
        )}
        {status === 'processing' ? t('payment.processing') : t('payment.submit', { total: totalLabel })}
      </Button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <LockKeyhole
          aria-hidden="true"
          size={13}
        />{' '}
        {t('payment.secure')}
      </p>
    </form>
  );
}
