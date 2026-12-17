// Catalogue structure overlays (paths/courses/modules/tracks/skills),
// fr-FR + es. AUTHORING SOURCE ONLY: read by scripts/export-content.mjs,
// which validates completeness and emits `catalogueI18n` into the public
// bundle (already-public structure). The app reads it via src/data/catalog.
import fr from './catalogue.fr.js';
import es from './catalogue.es.js';

export const CATALOGUE_I18N_LANGS = ['fr', 'es'];
export const CATALOGUE_I18N = { fr, es };
