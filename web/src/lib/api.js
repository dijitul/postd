import axios from 'axios'

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'https://api.postd.uk') + '/api'

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  },
  withCredentials: true,
  timeout: 30000
})

// Request interceptor — inject auth token from localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('postd_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('postd_token')
      localStorage.removeItem('postd_user')
      // Let the auth store handle the redirect
      window.dispatchEvent(new CustomEvent('postd:auth:expired'))
    }
    return Promise.reject(error)
  }
)

// ─── Auth endpoints ───────────────────────────────────────────────────────────
export const authApi = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/user'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  googleRedirect: () => api.get('/auth/google/redirect')
}

// ─── Onboarding endpoints ─────────────────────────────────────────────────────
export const onboardingApi = {
  createBusiness: (data) => api.post('/onboarding/business', data),
  updateBusiness: (data) => api.put('/onboarding/business', data),
  scrapeWebsite: (url) => api.post('/onboarding/scrape', { url }),
  setGoogleReviews: (url) => api.post('/onboarding/google-reviews', { url }),
  connectPlatform: (platform) => api.post(`/onboarding/platforms/${platform}/connect`),
  complete: () => api.post('/onboarding/complete'),
  gbpLocations: () => api.get('/onboarding/gbp-locations')
}

// ─── Posts endpoints ──────────────────────────────────────────────────────────
// Broadcast when a post's status changes, so the sidebar badge can recount
// without every page needing to reach into the layout.
export const POSTS_CHANGED_EVENT = 'postd:posts-changed'

export const postsApi = {
  getPending: (params) => api.get('/posts/inbox', { params }),
  getAll: (params) => api.get('/posts', { params }),
  approve: (id) => api.post(`/posts/${id}/approve`),
  reject: (id) => api.post(`/posts/${id}/reject`),
  update: (id, data) => api.put(`/posts/${id}`, data),
  generate: (data) => api.post('/posts/generate', data),
  submitIdea: (data) => api.post('/posts/idea', data),
  retry: (id) => api.post(`/posts/${id}/retry`),
  // Takes the picture off one post that has not gone out yet.
  removeImage: (id) => api.put(`/posts/${id}`, { media_urls: [] }),
}

// ─── Photo library endpoints ──────────────────────────────────────────────────
export const imagesApi = {
  getAll: (params) => api.get('/images', { params }),
  setEnabled: (id, isEnabled) => api.patch(`/images/${id}`, { is_enabled: isEnabled }),
  // Deletes, or switches off if an upcoming post still uses it; the response says which.
  remove: (id) => api.delete(`/images/${id}`),
  // The multipart header matters: with the instance's JSON default, axios would
  // turn the FormData into JSON and the file would never arrive. In the browser
  // axios then removes it again so the browser can add the boundary itself.
  // A phone photo on a slow connection needs longer than the usual 30s.
  upload: (file, onUploadProgress) => {
    const form = new FormData()
    form.append('image', file)
    return api.post('/images', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 120000,
      onUploadProgress,
    })
  },
  refresh: () => api.post('/images/refresh'),
}

// ─── Platforms endpoints ──────────────────────────────────────────────────────
export const platformsApi = {
  getAll: () => api.get('/social/connections'),
  connect: (platform) => api.post(`/social/connect/${platform}`),
  disconnect: (connectionId) => api.delete(`/social/connections/${connectionId}`),
  refreshToken: (connectionId) => api.post(`/social/connections/${connectionId}/refresh`),
  // Re-fetches pages/profiles from the platform, then returns them
  getAccounts: (connectionId) => api.get(`/social/connections/${connectionId}/accounts`),
  // Which page/profile this connection posts to
  selectAccount: (connectionId, accountId) =>
    api.put(`/social/connections/${connectionId}/account`, { account_id: accountId }),
}

// ─── Billing endpoints ────────────────────────────────────────────────────────
export const billingApi = {
  getSubscription: () => api.get('/billing/subscription'),
  // Plans, current plan, and usage against the plan's limits
  getPlans: () => api.get('/billing/plans'),
  // Free-access code for dijitul's retainer clients.
  redeemCode: (code) => api.post('/billing/redeem', { code }),
  // New subscribers get a Stripe Checkout { url }; existing ones are switched
  // straight away and get { message, subscription }.
  createCheckout: (plan, interval = 'monthly') => api.post('/billing/checkout', { plan, interval }),
  createPortal: () => api.post('/billing/portal'),
  getInvoices: () => api.get('/billing/invoices')
}

// ─── Locations (businesses) ───────────────────────────────────────────────────
// Adding a location goes through onboardingApi.createBusiness with new_location.
export const businessesApi = {
  getAll: () => api.get('/businesses'),
  switchTo: (id) => api.post(`/businesses/${id}/switch`),
}

// ─── Settings endpoints ───────────────────────────────────────────────────────
// Push notifications for this device, keyed on the subscription endpoint.
export const pushApi = {
  status: (endpoint) => api.get('/push', { params: endpoint ? { endpoint } : {} }),
  subscribe: (data) => api.post('/push', data),
  setLevel: (endpoint, level) => api.put('/push', { endpoint, level }),
  unsubscribe: (endpoint) => api.delete('/push', { data: { endpoint } }),
  test: (endpoint) => api.post('/push/test', { endpoint }),
}

export const settingsApi = {
  get: () => api.get('/settings'),
  update: (data) => api.put('/settings', data),
  updateBusiness: (data) => api.put('/onboarding/business', data),
  updateNotifications: (data) => api.put('/settings/notifications', data),
  deleteAccount: () => api.delete('/settings/account')
}

// ─── Admin endpoints ──────────────────────────────────────────────────────────
export const adminApi = {
  getOverview: (params) => api.get('/admin/overview', { params }),
  getAtRisk: () => api.get('/admin/at-risk'),
  getActivity: (params) => api.get('/admin/activity', { params }),
  getSystemHealth: () => api.get('/admin/health'),
  getAiCosts: (params) => api.get('/admin/ai-costs', { params }),

  getCustomers: (params) => api.get('/admin/customers', { params }),
  getCustomer: (id) => api.get(`/admin/customers/${id}`),
  compCustomer: (id, data) => api.post(`/admin/customers/${id}/comp`, data),
  uncompCustomer: (id) => api.delete(`/admin/customers/${id}/comp`),
  extendTrial: (id, days) => api.post(`/admin/customers/${id}/extend-trial`, { days }),
  impersonate: (id) => api.post(`/admin/customers/${id}/impersonate`),

  getBusinesses: (params) => api.get('/admin/businesses', { params }),
  getBusiness: (id) => api.get(`/admin/businesses/${id}`)
}

export default api
