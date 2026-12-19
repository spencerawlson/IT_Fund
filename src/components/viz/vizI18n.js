// Visual Lab interior localization (Spencer, 2026-12-19): choosing FR or
// ES must translate the whole simulator/animation interior, not just the
// page chrome — the server-rack lab showed a French header over an English
// "Restore rack power" panel. French is France French (fr-FR).
//
// Pattern: components wrap every learner-visible string in tr('...').
// The English string itself is the key; per-area fragments map it to
// { fr, es }. {name} placeholders are substituted after translation, so
// template literals become tr('Feed {feed} tripped', { feed }).
// Only typed commands, code, protocol/brand names, IP addresses and
// other identifiers stay English in every locale. Unknown strings fall
// back to English, never to a raw key.
import { useLanguage } from '@/i18n/LanguageContext';
import hardware from './vizI18n.hardware';
import network from './vizI18n.network';
import cloud from './vizI18n.cloud';
import anim1 from './vizI18n.anim1';
import anim2 from './vizI18n.anim2';
import lab from './vizI18n.lab';
import tools3d from './vizI18n.tools3d';
import stage from './vizI18n.stage';

export const VIZ_MESSAGES = {
  ...hardware,
  ...network,
  ...cloud,
  ...anim1,
  ...anim2,
  ...lab,
  ...tools3d,
  ...stage,
};

export function translateViz(lang, text, vars) {
  if (typeof text !== 'string') return text;
  let entry = VIZ_MESSAGES[text];
  let captured = vars;
  if (!entry && lang !== 'en' && !vars) {
    // Data-driven strings with baked-in values (e.g. "PCIe slot 2" from a
    // scene builder): match a {placeholder} key as a pattern and reuse the
    // captured values in the translation.
    for (const [key, value] of Object.entries(VIZ_MESSAGES)) {
      if (!key.includes('{')) continue;
      const names = [...key.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
      const pattern = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
        .replace(/\\\{(\w+)\\\}/g, '(.+?)');
      const hit = text.match(new RegExp(`^${pattern}$`));
      if (hit) {
        entry = value;
        captured = Object.fromEntries(names.map((n, i) => [n, hit[i + 1]]));
        break;
      }
    }
  }
  let out = (lang !== 'en' && entry && entry[lang]) || text;
  vars = captured;
  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      out = out.split(`{${name}}`).join(String(value));
    }
  }
  return out;
}

/** tr('English string', { placeholder: value }) in the UI language. */
export function useVizT() {
  const { lang } = useLanguage();
  return (text, vars) => translateViz(lang, text, vars);
}
