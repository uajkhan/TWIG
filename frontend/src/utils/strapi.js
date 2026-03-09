/**
 * Normalize Strapi 5 API response.
 * Strapi 5 returns flattened docs with documentId; we expose id as documentId for routing.
 */
export function normalizeList(responseData) {
  const list = Array.isArray(responseData) ? responseData : responseData?.data ?? [];
  return list.map((doc) => ({
    ...doc,
    id: doc.documentId ?? doc.id,
  }));
}

export function normalizeOne(responseData) {
  const doc = responseData?.data ?? responseData;
  if (!doc) return null;
  return { ...doc, id: doc.documentId ?? doc.id };
}

/**
 * Get the full URL for a Strapi file (image).
 * Prepends the Strapi URL if the path is relative.
 */
export function getFileUrl(url) {
  if (!url) return null;
  if (url.startsWith('http')) return url;

  const strapiUrl =
    typeof process.env.REACT_APP_STRAPI_URL !== 'undefined' &&
      process.env.REACT_APP_STRAPI_URL !== ''
      ? process.env.REACT_APP_STRAPI_URL.replace(/\/$/, '')
      : 'http://192.168.100.116:1337'; // Fallback

  return `${strapiUrl}${url.startsWith('/') ? '' : '/'}${url}`;
}
