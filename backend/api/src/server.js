import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import {
  addEvent,
  createCampaign,
  createCreative,
  createPlacement,
  db,
  getMetrics,
} from './data.js'
import {
  createCampaignSchema,
  createCreativeSchema,
  createPlacementSchema,
  eventSchema,
} from './schema.js'

const app = express()

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? true,
  }),
)
app.use(express.json())

app.get('/health', (_, res) => {
  res.json({ ok: true, service: 'adsdk-api', at: new Date().toISOString() })
})

app.get('/v1/bootstrap', (_, res) => {
  const workerBase = process.env.PUBLIC_WORKER_BASE_URL || 'http://127.0.0.1:8787'
  res.json({
    workerBase,
    sdkPath: '/sdk/publisher-sdk.min.js',
    metrics: getMetrics(),
  })
})

app.get('/v1/publishers', (_, res) => res.json(db.publishers))
app.get('/v1/advertisers', (_, res) => res.json(db.advertisers))
app.get('/v1/campaigns', (_, res) => res.json(db.campaigns))
app.get('/v1/creatives', (_, res) => res.json(db.creatives))
app.get('/v1/placements', (_, res) => res.json(db.placements))
app.get('/v1/metrics', (_, res) => res.json(getMetrics()))

app.post('/v1/campaigns', (req, res) => {
  const parsed = createCampaignSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() })
  return res.status(201).json(createCampaign(parsed.data))
})

app.post('/v1/creatives', (req, res) => {
  const parsed = createCreativeSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() })
  return res.status(201).json(createCreative(parsed.data))
})

app.post('/v1/placements', (req, res) => {
  const parsed = createPlacementSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() })
  return res.status(201).json(createPlacement(parsed.data))
})

app.post('/v1/events', (req, res) => {
  const parsed = eventSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() })
  addEvent(parsed.data)
  return res.status(202).json({ accepted: true })
})

const port = Number(process.env.PORT || 8788)
app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`[adsdk-api] listening on http://localhost:${port}`)
})
