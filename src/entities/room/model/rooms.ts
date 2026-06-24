import type { SearchParams } from '@/entities/search';
import { nightsBetween } from '@/shared/lib/dates/dates';

import type { AvailableRoom, Room } from './types';

const rooms: Room[] = [
  {
    id: 'sunlit-king',
    nameKey: 'room.deluxe.name',
    descriptionKey: 'room.deluxe.description',
    image: '/rooms/sunlit-king.svg',
    capacity: 2,
    size: 29,
    beds: 1,
    basePricePerNight: 148,
    currency: 'EUR',
    mealPlan: 'breakfast',
    cancellation: { type: 'refundable', refundableUntilDaysBefore: 2 },
    inventory: 4,
    featured: true,
    amenityKeys: ['amenity.wifi', 'amenity.ac'],
  },
  {
    id: 'terrace-studio',
    nameKey: 'room.terrace.name',
    descriptionKey: 'room.terrace.description',
    image: '/rooms/terrace-studio.svg',
    capacity: 3,
    size: 36,
    beds: 2,
    basePricePerNight: 186,
    currency: 'EUR',
    mealPlan: 'breakfast',
    cancellation: { type: 'non-refundable' },
    inventory: 2,
    amenityKeys: ['amenity.wifi', 'amenity.terrace'],
  },
  {
    id: 'two-bedroom-suite',
    nameKey: 'room.family.name',
    descriptionKey: 'room.family.description',
    image: '/rooms/two-bedroom-suite.svg',
    capacity: 6,
    size: 58,
    beds: 3,
    basePricePerNight: 264,
    currency: 'EUR',
    mealPlan: null,
    cancellation: { type: 'refundable', refundableUntilDaysBefore: 5 },
    inventory: 3,
    amenityKeys: ['amenity.wifi', 'amenity.lounge'],
  },
];

export function getRoomById(roomId: string): Room | undefined {
  return rooms.find((room) => room.id === roomId);
}

export function getRoomIds(): string[] {
  return rooms.map((room) => room.id);
}

export function getAvailableRooms(search: SearchParams): AvailableRoom[] {
  const guests = search.guests.adults + search.guests.childAges.length;
  const requiredCapacity = Math.ceil(guests / search.guests.rooms);
  const nights = nightsBetween(search.checkIn, search.checkOut);
  const weekendFactor = new Date(`${search.checkIn}T12:00:00Z`).getUTCDay() % 6 === 0 ? 1.08 : 1;

  return rooms
    .filter((room) => room.capacity >= requiredCapacity && room.inventory >= search.guests.rooms)
    .map((room) => ({
      ...room,
      totalPrice: Math.round(room.basePricePerNight * nights * search.guests.rooms * weekendFactor),
    }));
}

export function getAvailableRoomById(roomId: string, search: SearchParams): AvailableRoom | undefined {
  return getAvailableRooms(search).find((room) => room.id === roomId);
}
