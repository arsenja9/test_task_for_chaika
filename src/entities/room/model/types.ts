import type { TranslationKey } from '@/shared/lib/i18n/dictionary';

export type CancellationPolicy =
  | { type: 'non-refundable' }
  | { type: 'refundable'; refundableUntilDaysBefore: number };

export interface Room {
  id: string;
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  image: string;
  imagePosition?: string;
  capacity: number;
  size: number;
  beds: number;
  basePricePerNight: number;
  currency: 'EUR';
  mealPlan: 'breakfast' | null;
  cancellation: CancellationPolicy;
  inventory: number;
  featured?: boolean;
  amenityKeys: TranslationKey[];
}

export interface AvailableRoom extends Room {
  totalPrice: number;
}
