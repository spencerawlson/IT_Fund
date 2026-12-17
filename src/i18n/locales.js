// French is France French (fr-FR) throughout, voices included (Spencer, 2026-12-17).
// Phase 1 localization (Spencer, 2026-12-17): core UI + SOC/missions in
// English, French and Spanish. Lesson bodies are phase 2 (see
// docs/LOCALIZATION.md) — keys fall back to English, never to a raw key
// shown to a learner, so a partially translated surface stays usable.
export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
  { code: 'fr', label: 'Français (France)', short: 'FR', htmlLang: 'fr-FR' },
  { code: 'es', label: 'Español', short: 'ES', htmlLang: 'es' },
];
export const LANGUAGE_CODES = LANGUAGES.map((l) => l.code);

export const MESSAGES = {
  en: {
    'nav.home': 'Home', 'nav.courses': 'Courses', 'nav.review': 'Review',
    'nav.labs': 'Labs', 'nav.pricing': 'Pricing', 'nav.main': 'Main',
    'nav.search': 'Search concepts', 'nav.closeSearch': 'Close search',
    'nav.askTutor': 'Ask the tutor', 'nav.signIn': 'Sign in',
    'nav.signInSync': 'Sign in to sync', 'nav.account': 'Your account',
    'nav.theme': 'Theme', 'nav.skip': 'Skip to content',
    'nav.language': 'Language',
    'mission.skipIntro': 'Skip intro',
    'mission.tapHear': 'Tap to hear the briefing',
    'mission.connecting': 'Connecting to the mission portal…',
    'mission.connected': 'Connection established',
    'mission.starting': 'Starting mission…',
    'mission.loadingSoc': 'Loading SOC room…',
    'mission.unavailable': 'Mission unavailable',
    'mission.signInStart': 'Sign in to start missions',
    'mission.backLabs': 'Back to Labs',
    'mission.replay': 'Replay briefing', 'mission.reset': 'Reset',
    'mission.lesson': 'Lesson', 'mission.exit': 'Exit',
    'mission.story': 'Mission story',
    'mission.briefingTitle': 'Mission Briefing · Road to CISSP',
  },
  fr: {
    'nav.home': 'Accueil', 'nav.courses': 'Cours', 'nav.review': 'Révision',
    'nav.labs': 'Labos', 'nav.pricing': 'Tarifs', 'nav.main': 'Principal',
    'nav.search': 'Rechercher un concept', 'nav.closeSearch': 'Fermer la recherche',
    'nav.askTutor': 'Demander au tuteur', 'nav.signIn': 'Se connecter',
    'nav.signInSync': 'Se connecter pour synchroniser', 'nav.account': 'Votre compte',
    'nav.theme': 'Thème', 'nav.skip': 'Aller au contenu',
    'nav.language': 'Langue',
    'mission.skipIntro': "Passer l'intro",
    'mission.tapHear': 'Touchez pour entendre le briefing',
    'mission.connecting': 'Connexion au portail de mission…',
    'mission.connected': 'Connexion établie',
    'mission.starting': 'Démarrage de la mission…',
    'mission.loadingSoc': 'Chargement de la salle SOC…',
    'mission.unavailable': 'Mission indisponible',
    'mission.signInStart': 'Connectez-vous pour commencer les missions',
    'mission.backLabs': 'Retour aux labos',
    'mission.replay': 'Réécouter le briefing', 'mission.reset': 'Réinitialiser',
    'mission.lesson': 'Leçon', 'mission.exit': 'Quitter',
    'mission.story': 'Histoire de la mission',
    'mission.briefingTitle': 'Briefing de mission · Road to CISSP',
  },
  es: {
    'nav.home': 'Inicio', 'nav.courses': 'Cursos', 'nav.review': 'Repaso',
    'nav.labs': 'Labs', 'nav.pricing': 'Precios', 'nav.main': 'Principal',
    'nav.search': 'Buscar conceptos', 'nav.closeSearch': 'Cerrar búsqueda',
    'nav.askTutor': 'Preguntar al tutor', 'nav.signIn': 'Iniciar sesión',
    'nav.signInSync': 'Inicia sesión para sincronizar', 'nav.account': 'Tu cuenta',
    'nav.theme': 'Tema', 'nav.skip': 'Saltar al contenido',
    'nav.language': 'Idioma',
    'mission.skipIntro': 'Saltar intro',
    'mission.tapHear': 'Toca para escuchar el briefing',
    'mission.connecting': 'Conectando al portal de la misión…',
    'mission.connected': 'Conexión establecida',
    'mission.starting': 'Iniciando misión…',
    'mission.loadingSoc': 'Cargando la sala SOC…',
    'mission.unavailable': 'Misión no disponible',
    'mission.signInStart': 'Inicia sesión para empezar misiones',
    'mission.backLabs': 'Volver a Labs',
    'mission.replay': 'Repetir briefing', 'mission.reset': 'Reiniciar',
    'mission.lesson': 'Lección', 'mission.exit': 'Salir',
    'mission.story': 'Historia de la misión',
    'mission.briefingTitle': 'Briefing de misión · Road to CISSP',
  },
};

export function translate(lang, key, vars) {
  let s = MESSAGES[lang]?.[key] ?? MESSAGES.en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

export function detectLanguage(stored, navigatorLanguage) {
  if (LANGUAGE_CODES.includes(stored)) return stored;
  const nav = String(navigatorLanguage || '').slice(0, 2).toLowerCase();
  return LANGUAGE_CODES.includes(nav) ? nav : 'en';
}
