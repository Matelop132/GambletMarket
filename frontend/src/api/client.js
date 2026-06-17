const API_BASE = import.meta.env.VITE_API_URL || '/api';

function getToken() {
  return localStorage.getItem('predictly_token');
}

export function setToken(token) {
  if (token) {
    localStorage.setItem('predictly_token', token);
  } else {
    localStorage.removeItem('predictly_token');
  }
}

async function request(path, options = {}) {
  const headers = {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return null;
  }

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401) {
      setToken(null);
    }

    const firstFieldError = payload.errors
      ? Object.values(payload.errors).flat()[0]
      : null;
    const message = firstFieldError || payload.message || 'Une erreur est survenue.';
    throw new Error(message);
  }

  return payload;
}

export const api = {
  register: async (body) => {
    const response = await request('/register', { method: 'POST', body: JSON.stringify(body) });
    return response.data;
  },

  login: async (body) => {
    const response = await request('/login', { method: 'POST', body: JSON.stringify(body) });
    return response.data;
  },

  logout: () => request('/logout', { method: 'POST' }),

  getUser: async () => {
    const response = await request('/user');
    return response.data.user;
  },

  getCategories: async () => {
    const response = await request('/categories');
    return response.data;
  },

  getMarkets: async (category) => {
    const params = new URLSearchParams();
    if (category && category !== 'Tout') {
      params.set('category', category);
    }
    const query = params.toString();
    const response = await request(`/markets${query ? `?${query}` : ''}`);
    return {
      markets: response.data ?? [],
      meta: response.meta ?? null,
    };
  },

  getMarket: async (id) => {
    const response = await request(`/markets/${id}`);
    return response.data;
  },

  createMarket: async (body) => {
    const response = await request('/markets', { method: 'POST', body: JSON.stringify(body) });
    return response.data;
  },

  placeBet: async (marketId, body) => {
    const response = await request(`/markets/${marketId}/bets`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
    return response.data;
  },

  getRankings: async () => {
    const response = await request('/rankings');
    return response.data ?? [];
  },
};
