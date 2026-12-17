import React, { useEffect, useState } from 'react';
import { fetchSeats } from '@/api/seats';
import { useLanguage } from '@/i18n/LanguageContext';

// The live seats pill for the hero (above the CTAs): "N of 10,000 seats taken" with
// the number bold, on a plain slate pill (2026-12-05 restyle: no violet).
// Reads GET /public/seats. Renders nothing until the fetch resolves, and nothing
// if it fails — never a hardcoded or stale number. At the cap the pill fills
// dark ("full").
//
// `seats` is optional: when a parent already holds the fetched value (the
// landing page fetches it for its own seats-full logic), pass it in and no
// second request is made; otherwise the pill fetches itself.
export default function SeatsPill({ seats: seatsProp }) {
  const { t, locale } = useLanguage();
  const [seats, setSeats] = useState(seatsProp ?? null);
  useEffect(() => {
    if (seatsProp !== undefined) {
      setSeats(seatsProp);
      return undefined;
    }
    let live = true;
    fetchSeats().then((s) => { if (live) setSeats(s); });
    return () => { live = false; };
  }, [seatsProp]);

  if (seats === null) return null;
  const full = seats.totalAccounts >= seats.cap;
  const fmt = (n) => n.toLocaleString(locale);

  return (
    <span
      data-testid="seats-counter-pill"
      role="status"
      className={full
        ? 'inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-transparent bg-slate-900 px-2.5 py-1.5 text-caption font-medium text-white sm:px-3 sm:text-small'
        : 'inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-slate-300 bg-white px-2.5 py-1.5 text-caption font-medium text-slate-900 sm:px-3 sm:text-small'}
    >
      <span className="font-bold">{fmt(seats.totalAccounts)}</span>
      {/* The {' '} is dropped by flex layout (whitespace-only flex items
          don't render), so the visible gap is the pill's gap-1, not this
          space — it only keeps the DOM text readable. */}
      {' '}{t('common.seatsTaken', { cap: fmt(seats.cap) })}
    </span>
  );
}
