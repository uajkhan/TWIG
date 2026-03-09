/**
 * Strapi API client.
 * Base URL: when behind Nginx use '' (relative /api). In dev use REACT_APP_STRAPI_URL.
 * Cache buster: v2
 */
import axios from 'axios';

const baseURL =
  typeof process.env.REACT_APP_STRAPI_URL !== 'undefined' &&
  process.env.REACT_APP_STRAPI_URL !== ''
    ? process.env.REACT_APP_STRAPI_URL.replace(/\/$/, '')
    : '';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

/**
 * GET /api/events (published only)
 */
export async function getEvents() {
  const { data } = await api.get('/api/events', {
    params: { publicationState: 'live', sort: 'date:desc', populate: '*' },
  });
  return data.data || data;
}

/**
 * GET /api/events/:documentId (Strapi 5 uses documentId in URLs)
 */
export async function getEvent(documentId) {
  const { data } = await api.get(`/api/events/${documentId}`, {
    params: { publicationState: 'live', populate: '*' },
  });
  return data.data || data;
}

/**
 * GET /api/board-members (published, ordered)
 */
export async function getBoardMembers() {
  const { data } = await api.get('/api/board-members', {
    params: { publicationState: 'live', sort: 'order:asc', populate: '*' },
  });
  return data.data || data;
}

/**
 * GET /api/pages (published)
 */
export async function getPages() {
  const { data } = await api.get('/api/pages', {
    params: { publicationState: 'live' },
  });
  return data.data || data;
}

/**
 * GET /api/pages?filters[slug][$eq]=:slug
 */
export async function getPageBySlug(slug) {
  const { data } = await api.get('/api/pages', {
    params: { publicationState: 'live', 'filters[slug][$eq]': slug },
  });
  const list = data.data || data;
  return Array.isArray(list) ? list[0] ?? null : null;
}

/**
 * GET /api/partners (published, ordered)
 */
export async function getPartners() {
  const { data } = await api.get('/api/partners', {
    params: { publicationState: 'live', sort: 'order:asc', populate: '*' },
  });
  return data.data || data;
}

/**
 * POST /api/contact-submissions (public submit)
 */
export async function submitContact(formData) {
  const { data } = await api.post('/api/contact-submissions', {
    data: formData,
  });
  return data;
}

export default api;
