import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const PLACES = [128, 64, 32, 16, 8, 4, 2, 1];

/** Eight toggleable bits with live decimal, hex and binary readouts. */
export function BitsWidget({ color, onValue }) {
  const { t } = useLanguage();
  const [bits, setBits] = useState(Array(8).fill(0));
  const value = bits.reduce((sum, b, i) => sum + b * PLACES[i], 0);

  useEffect(() => onValue(value), [value, onValue]);

  return (
    <div className="glass-2 rounded-card p-4 sm:p-6">
      <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
        {PLACES.map((place, i) => (
          <div key={place} className="flex flex-col items-center gap-1.5">
            <span className="text-caption font-medium text-ink-2 sm:text-caption">{place}</span>
            <button
              type="button"
              aria-label={t('lesson.widget.bitAria', { place, state: bits[i] ? t('lesson.widget.on') : t('lesson.widget.off') })}
              aria-pressed={!!bits[i]}
              onClick={() => setBits((b) => b.map((v, j) => (j === i ? 1 - v : v)))}
              className="aspect-[3/4] w-full rounded-xl border text-lg font-bold transition active:scale-95 sm:text-2xl"
              style={
                bits[i]
                  ? { background: color, borderColor: 'rgba(255,255,255,0.35)', boxShadow: `0 6px 20px -6px ${color}, inset 0 1px 0 rgba(255,255,255,0.45)` }
                  : { background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.12)', color: 'rgb(147 161 161)' }
              }
            >
              {bits[i]}
            </button>
          </div>
        ))}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        <Readout label={t('lesson.widget.decimal')} value={value} big />
        <Readout label={t('lesson.widget.hex')} value={`0x${value.toString(16).toUpperCase().padStart(2, '0')}`} />
        <Readout label={t('lesson.widget.binary')} value={bits.join('')} mono />
      </div>
    </div>
  );
}

/** Prefix slider showing network vs host bits, the mask, and address counts. */
export function CidrWidget({ color, onValue }) {
  const { t, locale } = useLanguage();
  const [prefix, setPrefix] = useState(24);
  const hostBits = 32 - prefix;
  const total = 2 ** hostBits;
  const usable = prefix >= 31 ? (prefix === 31 ? 2 : 1) : total - 2;
  const maskInt = prefix === 0 ? 0 : (0xffffffff << hostBits) >>> 0;
  const mask = [24, 16, 8, 0].map((s) => (maskInt >>> s) & 255).join('.');

  useEffect(() => onValue(prefix), [prefix, onValue]);

  return (
    <div className="glass-2 rounded-card p-4 sm:p-6">
      <div className="flex items-baseline justify-between">
        <span className="text-4xl font-bold text-ink-1 sm:text-5xl">/{prefix}</span>
        <span className="font-mono text-sm text-ink-2 sm:text-base">{mask}</span>
      </div>
      <div className="mt-4 flex gap-[2px]" aria-hidden>
        {Array.from({ length: 32 }, (_, i) => (
          <div
            key={i}
            className={`h-6 flex-1 rounded-[3px] ${i % 8 === 7 && i < 31 ? 'mr-1' : ''}`}
            style={{ background: i < prefix ? color : 'rgba(255,255,255,0.12)' }}
          />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-caption text-ink-2">
        <span style={{ color }}>{t('lesson.widget.networkBits', { n: prefix })}</span>
        <span>{t('lesson.widget.hostBits', { n: hostBits })}</span>
      </div>
      <input
        type="range"
        min={8}
        max={30}
        value={prefix}
        onChange={(e) => setPrefix(Number(e.target.value))}
        aria-label={t('lesson.widget.prefixLength')}
        className="mt-5 h-8 w-full cursor-pointer"
        style={{ accentColor: color }}
      />
      <div className="mt-3 grid grid-cols-2 gap-2 text-center">
        <Readout label={t('lesson.widget.addresses')} value={total.toLocaleString(locale)} big />
        <Readout label={t('lesson.widget.usableHosts')} value={usable.toLocaleString(locale)} big />
      </div>
    </div>
  );
}

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Live SHA-256 of editable text, highlighting hex digits that changed from the original. */
export function HashWidget({ color, onValue }) {
  const { t } = useLanguage();
  const [seed] = useState(() => t('lesson.widget.hashSeed'));
  const [text, setText] = useState(seed);
  const [original, setOriginal] = useState('');
  const [hash, setHash] = useState('');

  useEffect(() => {
    sha256(seed).then(setOriginal);
  }, [seed]);
  useEffect(() => {
    let live = true;
    sha256(text).then((h) => live && setHash(h));
    return () => {
      live = false;
    };
  }, [text]);
  useEffect(() => onValue(text !== seed), [text, seed, onValue]);

  const changed = hash && original ? [...hash].filter((c, i) => c !== original[i]).length : 0;

  return (
    <div className="glass-2 rounded-card p-4 sm:p-6">
      <label className="text-caption font-semibold uppercase tracking-wider text-ink-2" htmlFor="hash-input">{t('lesson.widget.message')}</label>
      <input
        id="hash-input"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-3 font-mono text-base text-ink-1 shadow-inner outline-none focus:border-action/50"
      />
      <p className="mt-4 text-caption font-semibold uppercase tracking-wider text-ink-2">SHA-256</p>
      <p className="mt-1.5 break-all rounded-xl border border-terminal-border bg-terminal-bg p-3 font-mono text-small leading-relaxed sm:text-sm">
        {[...hash].map((c, i) => (
          <span key={i} style={{ color: original && c !== original[i] ? color : 'rgb(147 161 161)' }}>{c}</span>
        ))}
      </p>
      <p className="mt-2 text-caption text-ink-2">
        {text === seed ? t('lesson.widget.originalMessage') : t('lesson.widget.hexChanged', { changed })}
      </p>
    </div>
  );
}

function Readout({ label, value, big = false, mono = false }) {
  return (
    <div className="rounded-control border border-black/10 bg-black/[0.03] px-2 py-2.5">
      <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{label}</p>
      <p className={`mt-0.5 truncate font-bold text-ink-1 ${big ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base'} ${mono ? 'font-mono' : ''}`}>{value}</p>
    </div>
  );
}

export const WIDGETS = { bits: BitsWidget, cidr: CidrWidget, hash: HashWidget };

export function goalMet(widget, goal, value) {
  if (widget === 'bits') return value === goal.value;
  if (widget === 'cidr') return value === goal.prefix;
  if (widget === 'hash') return value === true;
  return false;
}
