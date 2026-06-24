import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getAvailableRoomById, getRoomById, getRoomIds } from '@/entities/room';
import { parseSearchParams, serializeSearchParams, type SearchQuery } from '@/entities/search';
import { t } from '@/shared/lib/i18n/dictionary';
import { RoomDetails } from '@/widgets/room-details';

interface RoomDetailsPageProps {
  params: Promise<{ roomId: string }>;
  searchParams: Promise<SearchQuery>;
}

export function generateStaticParams() {
  return getRoomIds().map((roomId) => ({ roomId }));
}

export async function generateMetadata({ params }: Pick<RoomDetailsPageProps, 'params'>): Promise<Metadata> {
  const room = getRoomById((await params).roomId);
  return room
    ? { title: `${t(room.nameKey)} · ${t('nav.brand')}`, description: t(room.descriptionKey) }
    : { title: t('details.notFoundTitle') };
}

export default async function RoomDetailsPage({ params, searchParams }: RoomDetailsPageProps) {
  const [{ roomId }, query] = await Promise.all([params, searchParams]);
  const room = getRoomById(roomId);

  if (!room) notFound();

  const search = parseSearchParams(query);
  const backUrl = `/?${serializeSearchParams(search).toString()}`;

  return (
    <RoomDetails
      availableRoom={getAvailableRoomById(roomId, search)}
      backUrl={backUrl}
      room={room}
      search={search}
    />
  );
}
