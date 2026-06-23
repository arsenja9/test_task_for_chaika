import type { AvailableRoom } from '@/entities/room';
import { serializeSearchParams, type SearchParams } from '@/entities/search';

export function buildCheckoutUrl(room: AvailableRoom, search: SearchParams): string {
  const query = serializeSearchParams(search);
  query.set('roomId', room.id);
  query.set('totalPrice', String(room.totalPrice));
  query.set('currency', room.currency);

  return `/checkout?${query.toString()}`;
}
