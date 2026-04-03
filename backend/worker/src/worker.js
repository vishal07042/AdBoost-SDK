const defaultAds = [
  {
    id: 'cr_1',
    kind: 'image',
    headline: 'Recover Revenue With First-Party Ads',
    imageUrl:
      'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=960&q=80',
    targetUrl: 'https://example.com/product',
    sponsor: 'Acme Ads',
  },
  {
    id: 'cr_2',
    kind: 'text',
    headline: 'High-performance ad serving with Cloudflare',
    body: 'Deploy fast edge ads with transparent reporting.',
    targetUrl: 'https://example.com/docs',
    sponsor: 'Acme Ads',
  },
]

function json(data, init = 200) {
  const response = new Response(JSON.stringify(data), {
    status: typeof init === 'number' ? init : init.status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...(typeof init === 'number' ? {} : init.headers),
    },
  })
  return response
}

function pickAd(ads, placementId) {
  if (!ads.length) return null
  const seed = placementId ? placementId.length : Date.now()
  return ads[seed % ads.length]
}

async function readAdsFromKv(env) {
  if (!env.ADS_KV) return defaultAds
  const raw = await env.ADS_KV.get('ads:active')
  if (!raw) return defaultAds
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : defaultAds
  } catch {
    return defaultAds
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    const { pathname, searchParams } = url

    if (pathname === '/health') {
      return json({ ok: true, service: 'adsdk-worker', at: new Date().toISOString() })
    }

    if (pathname === '/ad') {
      const ads = await readAdsFromKv(env)
      const placementId = searchParams.get('placementId') || 'default'
      const ad = pickAd(ads, placementId)
      if (!ad) return json({ error: 'No ad available' }, 404)

      return json({
        placementId,
        ad: {
          id: ad.id,
          kind: ad.kind,
          headline: ad.headline,
          body: ad.body || null,
          imageUrl: ad.imageUrl || null,
          sponsor: ad.sponsor || null,
          clickUrl: `/click?creativeId=${encodeURIComponent(ad.id)}&placementId=${encodeURIComponent(
            placementId,
          )}&target=${encodeURIComponent(ad.targetUrl)}`,
        },
      })
    }

    if (pathname === '/click') {
      const creativeId = searchParams.get('creativeId')
      const placementId = searchParams.get('placementId')
      const target = searchParams.get('target') || env.CLICK_REDIRECT_BASE

      ctx.waitUntil(
        fetch('https://example.com/analytics/click', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            creativeId,
            placementId,
            at: new Date().toISOString(),
          }),
        }).catch(() => {}),
      )

      return Response.redirect(target, 302)
    }

    if (pathname === '/impression' && request.method === 'POST') {
      const payload = await request.json().catch(() => ({}))
      ctx.waitUntil(
        fetch('https://example.com/analytics/impression', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            at: new Date().toISOString(),
          }),
        }).catch(() => {}),
      )
      return json({ accepted: true }, 202)
    }

    if (pathname.startsWith('/media/')) {
      if (!env.ADS_MEDIA) return json({ error: 'Media bucket not configured' }, 500)
      const key = pathname.replace('/media/', '')
      const object = await env.ADS_MEDIA.get(key)
      if (!object) return json({ error: 'Not found' }, 404)
      return new Response(object.body, {
        headers: { 'content-type': object.httpMetadata?.contentType || 'application/octet-stream' },
      })
    }

    return json({ error: 'Not found' }, 404)
  },
}
