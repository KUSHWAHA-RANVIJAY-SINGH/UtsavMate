export const getStoredToken = () => {
         try {
                  const raw = localStorage.getItem('user');
                  if (!raw) return null;
                  const parsed = JSON.parse(raw);
                  return parsed?.token || null;
         } catch {
                  return null;
         }
};

export const getAuthHeaders = (extraHeaders = {}) => {
         const token = getStoredToken();
         return {
                  ...(token ? { Authorization: `Bearer ${token}` } : {}),
                  ...extraHeaders,
         };
};

export const authFetch = (url, options = {}) => {
         const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
         const defaultHeaders = isFormData ? {} : { 'Content-Type': 'application/json' };
         return fetch(url, {
                  ...options,
                  headers: getAuthHeaders({
                           ...defaultHeaders,
                           ...(options.headers || {}),
                  }),
         });
};
