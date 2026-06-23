import { z } from 'zod';

import { getBookingWindow, nightsBetween } from '@/shared/lib/dates/dates';

const isoDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);

export const searchParamsSchema = z
  .object({
    checkIn: isoDateSchema,
    checkOut: isoDateSchema,
    guests: z.object({
      rooms: z.number().int().min(1).max(8),
      adults: z.number().int().min(1).max(16),
      childAges: z.array(z.number().int().min(0).max(17)).max(8),
    }),
  })
  .superRefine((value, context) => {
    const { today, yearFromToday } = getBookingWindow();
    const nights = nightsBetween(value.checkIn, value.checkOut);

    if (value.checkIn < today || value.checkIn > yearFromToday) {
      context.addIssue({ code: 'custom', path: ['checkIn'], message: 'Check-in is outside the booking window.' });
    }

    if (value.checkOut <= value.checkIn || nights > 30 || value.checkOut > yearFromToday) {
      context.addIssue({ code: 'custom', path: ['checkOut'], message: 'Stay must be between 1 and 30 nights.' });
    }

    if (value.guests.adults < value.guests.rooms) {
      context.addIssue({
        code: 'custom',
        path: ['guests', 'adults'],
        message: 'Each room needs at least one adult.',
      });
    }
  });

export type ValidSearchParams = z.infer<typeof searchParamsSchema>;
