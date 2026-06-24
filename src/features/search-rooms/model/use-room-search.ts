'use client';

import { useCallback, useEffect, useMemo, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { searchParamsSchema, serializeSearchParams, type SearchParams } from '@/entities/search';
import { addDays, getBookingWindow } from '@/shared/lib/dates/dates';
import { t } from '@/shared/lib/i18n/dictionary';

export type FormAge = number | null;

export function useRoomSearch(initialSearch: SearchParams) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { today, yearFromToday } = getBookingWindow();
  const [checkIn, setCheckIn] = useState(initialSearch.checkIn);
  const [checkOut, setCheckOut] = useState(initialSearch.checkOut);
  const [rooms, setRooms] = useState(initialSearch.guests.rooms);
  const [adults, setAdults] = useState(initialSearch.guests.adults);
  const [childAges, setChildAges] = useState<FormAge[]>(initialSearch.guests.childAges);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);

  const completeChildAges = useMemo(() => childAges.filter((age): age is number => age !== null), [childAges]);
  const draftSearch = useMemo<SearchParams | null>(
    () =>
      completeChildAges.length === childAges.length
        ? { checkIn, checkOut, guests: { rooms, adults, childAges: completeChildAges } }
        : null,
    [adults, checkIn, checkOut, childAges.length, completeChildAges, rooms],
  );
  const datesDirty = checkIn !== initialSearch.checkIn || checkOut !== initialSearch.checkOut;
  const guestsDirty =
    rooms !== initialSearch.guests.rooms ||
    adults !== initialSearch.guests.adults ||
    childAges.map(String).join(',') !== initialSearch.guests.childAges.join(',');
  const isDirty = datesDirty || guestsDirty;

  const applySearch = useCallback(
    (nextSearch: SearchParams) => {
      setInvalid(false);
      startTransition(() => {
        router.replace(`/?${serializeSearchParams(nextSearch).toString()}`, { scroll: false });
      });
    },
    [router, setInvalid, startTransition],
  );

  useEffect(() => {
    if (!datesDirty) return;

    const candidate = searchParamsSchema.safeParse({ checkIn, checkOut, guests: initialSearch.guests });
    if (!candidate.success) return;

    const timeout = window.setTimeout(() => applySearch(candidate.data), 450);
    return () => window.clearTimeout(timeout);
  }, [applySearch, checkIn, checkOut, datesDirty, initialSearch.guests]);

  const submit = () => {
    const parsed = searchParamsSchema.safeParse(draftSearch);

    if (!parsed.success) {
      setInvalid(true);
      return;
    }

    setGuestsOpen(false);
    applySearch(parsed.data);
  };

  const closeGuestEditor = () => {
    setRooms(initialSearch.guests.rooms);
    setAdults(initialSearch.guests.adults);
    setChildAges(initialSearch.guests.childAges);
    setInvalid(false);
    setGuestsOpen(false);
  };

  const changeCheckIn = (value: string) => {
    setInvalid(false);
    setCheckIn(value);
    if (checkOut <= value) setCheckOut(addDays(value, 1));
  };

  const changeRooms = (value: number) => {
    setInvalid(false);
    setRooms(value);
    setAdults((current) => Math.max(current, value));
  };

  const changeChildCount = (count: number) => {
    setInvalid(false);
    setChildAges((current) =>
      count > current.length
        ? [...current, ...Array<null>(count - current.length).fill(null)]
        : current.slice(0, count),
    );
  };

  const changeChildAge = (index: number, age: FormAge) => {
    setInvalid(false);
    setChildAges((current) => current.map((currentAge, currentIndex) => (currentIndex === index ? age : currentAge)));
  };

  const summary = t('search.summary', {
    adults,
    adultLabel: adults === 1 ? t('search.adult_one') : t('search.adult_other'),
    children: childAges.length,
    childLabel: childAges.length === 1 ? t('search.child_one') : t('search.child_other'),
    rooms,
    roomLabel: rooms === 1 ? t('search.room_one') : t('search.room_other'),
  });

  return {
    adults,
    changeAdults: (value: number) => {
      setInvalid(false);
      setAdults(value);
    },
    changeCheckIn,
    changeCheckOut: (value: string) => {
      setInvalid(false);
      setCheckOut(value);
    },
    changeChildAge,
    changeChildCount,
    changeRooms,
    checkIn,
    checkOut,
    childAges,
    closeGuestEditor,
    guestsOpen,
    incompleteChildAges: completeChildAges.length !== childAges.length,
    invalid,
    isDirty,
    isPending,
    maxCheckOut: checkIn ? [addDays(checkIn, 30), yearFromToday].sort()[0] : yearFromToday,
    openGuestEditor: () => setGuestsOpen(true),
    rooms,
    submit,
    summary,
    today,
    yearFromToday,
  };
}
