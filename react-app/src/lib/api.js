const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

async function request(path, { body, ...options } = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    ...options,
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw Object.assign(new Error(data.error || 'İstek başarısız'), { status: res.status });
  }

  return data;
}

export const api = {
  // Auth
  sendMagicLink: (email) => request('/auth/magic-link', { method: 'POST', body: { email } }),
  verifyToken: (token) => request(`/auth/verify?token=${encodeURIComponent(token)}`),
  getMe: () => request('/auth/me'),
  logout: () => request('/auth/logout', { method: 'POST' }),

  // Stocks
  getStocks: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return request(`/stocks${qs ? '?' + qs : ''}`);
  },
  getStock: (ticker) => request(`/stocks/${encodeURIComponent(ticker)}`),
  getStockStats: () => request('/stocks/stats'),

  // Articles
  getArticles: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return request(`/articles${qs ? '?' + qs : ''}`);
  },
  getArticle: (slug) => request(`/articles/${encodeURIComponent(slug)}`),

  // Watchlist
  getWatchlist: () => request('/watchlist'),
  addToWatchlist: (ticker) => request('/watchlist', { method: 'POST', body: { ticker } }),
  removeFromWatchlist: (ticker) => request(`/watchlist/${encodeURIComponent(ticker)}`, { method: 'DELETE' }),

  // Newsletter
  subscribe: (email) => request('/newsletter/subscribe', { method: 'POST', body: { email } }),
};

export function formatDate(isoString) {
  return new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(isoString));
}

export function formatViews(count) {
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K görüntüleme`;
  return `${count} görüntüleme`;
}
