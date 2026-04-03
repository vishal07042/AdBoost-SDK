const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8788'

async function request(path, init) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'content-type': 'application/json', ...(init?.headers || {}) },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`API ${res.status}: ${text}`)
  }
  return res.json()
}

export const api = {
  bootstrap: () => request('/v1/bootstrap'),
  metrics: () => request('/v1/metrics'),
  campaigns: () => request('/v1/campaigns'),
  creatives: () => request('/v1/creatives'),
  placements: () => request('/v1/placements'),
  createCampaign: (payload) =>
    request('/v1/campaigns', { method: 'POST', body: JSON.stringify(payload) }),
}
