import { addDays, getBookingWindow } from '@/shared/lib/dates/dates';

import { searchParamsSchema } from '../model/search-schema';
import type { SearchParams, SearchQuery } from '../model/types';

export function getDefaultSearchParams(): SearchParams {
  const { today } = getBookingWindow();

  return {
    checkIn: addDays(today, 7),
    checkOut: addDays(today, 10),
    guests: { rooms: 1, adults: 2, childAges: [] },
  };
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export function parseSearchParams(query: SearchQuery): SearchParams {
  const fallback = getDefaultSearchParams();
  const rawAges = first(query.childAges);
  const candidate = {
    checkIn: first(query.checkIn) ?? fallback.checkIn,
    checkOut: first(query.checkOut) ?? fallback.checkOut,
    guests: {
      rooms: Number(first(query.rooms) ?? fallback.guests.rooms),
      adults: Number(first(query.adults) ?? fallback.guests.adults),
      childAges: rawAges ? rawAges.split(',').map(Number) : [],
    },
  };

  const parsed = searchParamsSchema.safeParse(candidate);
  return parsed.success ? parsed.data : fallback;
}

export function serializeSearchParams(params: SearchParams): URLSearchParams {
  const query = new URLSearchParams({
    checkIn: params.checkIn,
    checkOut: params.checkOut,
    rooms: String(params.guests.rooms),
    adults: String(params.guests.adults),
  });

  if (params.guests.childAges.length > 0) {
    query.set('childAges', params.guests.childAges.join(','));
  }

  return query;
}
