// Client for the interactive-lab backend (backend/labs). Uses the hosted backend target
// (VITE_API_BASE_URL) when set, same-origin /api fallback for local dev (Vite proxy).
// credentials:include keeps the lab session on the same backend that owns the account
// session cookie (api.road2cissp.com in production).
// TOKEN_KEY is the legacy demo bearer token, still accepted by the backend as a fallback.
const TOKEN_KEY = 'it_fund_access_token';
const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function labRequest(path, { method = 'GET', body, keepalive = false } = {}) {
  const token = (() => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  })();
  const res = await fetch(`${API_BASE}/labs${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    // keepalive lets the request survive the navigation that unmounts the
    // page — destroy is the one call that must not be cancelled by leaving.
    keepalive,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 204) return null;
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const err = new Error(data?.detail || data?.message || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const labsApi = {
  // ?lang=fr|es overlays translated lab catalogue text server-side,
  // all-or-nothing per lab (backend/labs/i18n.py); the response carries
  // `lang` + per-lab `translated`. English (the default) sends no query.
  listDefinitions: (lang = 'en') =>
    labRequest(`/definitions${lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : ''}`),
  history: () => labRequest('/history'),
  start: (labId) => labRequest(`/${labId}/start`, { method: 'POST' }),
  // ?lang=fr|es renders validator messages server-side in that language
  // (backend/labs/validators_i18n.py); English sends no query, like
  // listDefinitions above. Stored progress stays language-neutral.
  getSession: (id, lang = 'en') =>
    labRequest(`/sessions/${id}${lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : ''}`),
  recordFindings: (id, findings) => labRequest(`/sessions/${id}/findings`, { method: 'POST', body: { findings } }),
  exec: (id, command, lang = 'en') =>
    labRequest(`/sessions/${id}/exec${lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : ''}`, { method: 'POST', body: { command } }),
  validate: (id, lang = 'en') =>
    labRequest(`/sessions/${id}/validate${lang && lang !== 'en' ? `?lang=${encodeURIComponent(lang)}` : ''}`, { method: 'POST' }),
  reset: (id) => labRequest(`/sessions/${id}/reset`, { method: 'POST' }),
  destroy: (id) => labRequest(`/sessions/${id}`, { method: 'DELETE', keepalive: true }),
};
