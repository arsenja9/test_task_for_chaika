export interface GuestComposition {
  rooms: number;
  adults: number;
  childAges: number[];
}

export interface SearchParams {
  checkIn: string;
  checkOut: string;
  guests: GuestComposition;
}

export type SearchQuery = Record<string, string | string[] | undefined>;
