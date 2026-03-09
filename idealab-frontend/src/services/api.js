/**
 * IdeaLab Sri Lanka — API Service
 * Connects React frontend to Flask backend.
 * Handles JWT refresh automatically.
 */

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/* ===============================
   TOKEN HELPERS
================================ */
function getToken() {
  return localStorage.getItem('idealab_access_token');
}

function getRefreshToken() {
  return localStorage.getItem('idealab_refresh_token');
}

function setTokens(access, refresh) {
  localStorage.setItem('idealab_access_token', access);
  if (refresh) localStorage.setItem('idealab_refresh_token', refresh);
}

function clearTokens() {
  localStorage.removeItem('idealab_access_token');
  localStorage.removeItem('idealab_refresh_token');
}

/* ===============================
   TOKEN REFRESH
================================ */
async function refreshAccessToken() {
  const refresh = getRefreshToken();
  if (!refresh) throw new Error('No refresh token');

  const res = await fetch(`${BASE}/auth/refresh`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${refresh}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    clearTokens();
    throw new Error('Session expired. Please log in again.');
  }

  const data = await res.json();
  setTokens(data.access_token, refresh);
  return data.access_token;
}

/* ===============================
   REQUEST WRAPPER
================================ */
async function request(method, path, body, retry = true) {
  const headers = { 'Content-Type': 'application/json' };
  const token = getToken();

  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 401 && retry) {
    try {
      await refreshAccessToken();
      return request(method, path, body, false);
    } catch {
      clearTokens();
      clearCachedUser();
      window.location.href = '/login';
      throw new Error('Session expired');
    }
  }

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const msg =
      data.message ||
      data.error ||
      (data.errors
        ? Object.values(data.errors).flat().join(' ')
        : `Request failed (${res.status})`);

    const err = new Error(msg);
    err.status = res.status;
    err.data = data;
    throw err;
  }

  return data;
}

/* ===============================
   AUTH CACHE HELPERS
================================ */
function getCachedUser() {
  const user = localStorage.getItem('idealab_user');
  return user ? JSON.parse(user) : null;
}

function setCachedUser(user) {
  localStorage.setItem('idealab_user', JSON.stringify(user));
}

function clearCachedUser() {
  localStorage.removeItem('idealab_user');
}

/* ===============================
   AUTH API
================================ */
export const auth = {
  register: async ({ name, email, password }) => {
    const data = await request('POST', '/auth/register', { name, email, password });

    setTokens(data.access_token, data.refresh_token);

    const user = {
      id: data.user?.id || null,
      name: data.user?.name || name,
      email: data.user?.email || email,
      initials: data.user?.initials || (name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
    };

    setCachedUser(user);
    return user;
  },

  login: async ({ email, password }) => {
    const data = await request('POST', '/auth/login', { email, password });

    setTokens(data.access_token, data.refresh_token);

    const name = data.user?.name || email.split('@')[0];
    const user = {
      id: data.user?.id || null,
      name,
      email: data.user?.email || email,
      initials: data.user?.initials || (name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
    };

    setCachedUser(user);
    return user;
  },

  me: async () => {
    const data = await request('GET', '/auth/me'); // { user: {...} }
    const u = data.user;

    if (!u) throw new Error('Failed to load user profile');

    setCachedUser(u);
    return u;
  },

  logout: () => {
    clearTokens();
    clearCachedUser();
  },

  clearTokens,
  getCachedUser,
  setCachedUser,
  clearCachedUser,
};

/* ===============================
   IDEAS API
================================ */
export const ideas = {
  list: () => request('GET', '/ideas/'),
  create: (payload) => request('POST', '/ideas/', payload),
  get: (id) => request('GET', `/ideas/${id}`),
  update: (id, payload) => request('PATCH', `/ideas/${id}`, payload),
  delete: (id) => request('DELETE', `/ideas/${id}`),
};

/* ===============================
   EVALUATION API
================================ */
export const evaluate = {
  run: (id) => request('POST', `/evaluate/run/${id}`),
  result: (id) => request('GET', `/evaluate/result/${id}`),
};

/* ===============================
   PLANNING API
================================ */
export const planning = {
  generate: (id) => request('POST', `/planning/generate/${id}`),
  get: (id) => request('GET', `/planning/${id}`),
  exportPDF: (id) => `${BASE}/planning/export/pdf/${id}`,
  exportDOCX: (id) => `${BASE}/planning/export/docx/${id}`,
};

/* ===============================
   GUIDANCE API
================================ */
export const guidance = {
  generate: (id) => request('POST', `/guidance/generate/${id}`),
  get: (id) => request('GET', `/guidance/${id}`),
  resources: () => request('GET', '/guidance/resources'),
};

/* ===============================
   PROFILE API
================================ */
export const profile = {
  get: () => request('GET', '/profile/'),
  update: (payload) => request('PATCH', '/profile/', payload),
  dashboardStats: () => request('GET', '/profile/dashboard-stats'),
};

/* ===============================
   NLP API
================================ */
export const NLPAPI = {
  hint: (payload) => request('POST', '/ideas/nlp-hint', payload),
};

/* ===============================
   API ALIASES
================================ */
export const AuthAPI = auth;
export const IdeasAPI = ideas;
export const EvaluationAPI = evaluate;
export const PlanningAPI = planning;
export const GuidanceAPI = guidance;
export const ProfileAPI = profile;