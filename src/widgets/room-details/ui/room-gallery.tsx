import Image from 'next/image';
import { Sparkles } from 'lucide-react';

import type { Room } from '@/entities/room';
import { t } from '@/shared/lib/i18n/dictionary';

interface RoomGalleryProps {
  room: Room;
}

export function RoomGallery({ room }: RoomGalleryProps) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-mist">
      <Image
        fill
        priority
        alt={t(room.nameKey)}
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 70vw"
        src={room.image}
      />
      {room.featured ? (
        <span className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-2 text-xs font-bold text-ink shadow-sm backdrop-blur">
          <Sparkles
            aria-hidden="true"
            size={13}
          />
          {t('room.featured')}
        </span>
      ) : null}
    </div>
  );
}
