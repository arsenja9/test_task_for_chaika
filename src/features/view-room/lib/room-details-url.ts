import { serializeSearchParams, type SearchParams } from '@/entities/search';

export function buildRoomDetailsUrl(roomId: string, search: SearchParams): string {
  return `/rooms/${encodeURIComponent(roomId)}?${serializeSearchParams(search).toString()}`;
}
