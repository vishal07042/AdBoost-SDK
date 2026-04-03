import { nanoid } from 'nanoid'

const now = () => new Date().toISOString()

export const db = {
  publishers: [
    { id: 'pub_1', name: 'Demo Publisher', website: 'https://example.com', createdAt: now() },
  ],
  advertisers: [
    { id: 'adv_1', name: 'Demo Advertiser', createdAt: now() },
  ],
  campaigns: [
    {
      id: 'cmp_1',
      advertiserId: 'adv_1',
      name: 'Launch Campaign',
      status: 'active',
      dailyBudget: 100,
      bidType: 'cpc',
      createdAt: now(),
    },
  ],
  creatives: [
    {
      id: 'cr_1',
      campaignId: 'cmp_1',
      kind: 'image',
      headline: 'Recover Ad Revenue',
      imageUrl:
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
      targetUrl: 'https://example.com/pricing',
      createdAt: now(),
    },
  ],
  placements: [
    {
      id: 'pl_1',
      publisherId: 'pub_1',
      name: 'Sidebar Slot',
      sitePath: '/',
      format: 'rectangle',
      createdAt: now(),
    },
  ],
  events: [],
}

export function createCampaign(input) {
  const campaign = {
    id: `cmp_${nanoid(10)}`,
    createdAt: now(),
    status: 'active',
    ...input,
  }

  db.campaigns.push(campaign)
  return campaign
}

export function createCreative(input) {
  const creative = {
    id: `cr_${nanoid(10)}`,
    createdAt: now(),
    ...input,
  }

  db.creatives.push(creative)
  return creative
}

export function createPlacement(input) {
  const placement = {
    id: `pl_${nanoid(10)}`,
    createdAt: now(),
    ...input,
  }

  db.placements.push(placement)
  return placement
}

export function addEvent(event) {
  db.events.push({
    id: `evt_${nanoid(10)}`,
    createdAt: now(),
    ...event,
  })
}

export function getMetrics() {
  const impressions = db.events.filter((e) => e.type === 'impression').length
  const clicks = db.events.filter((e) => e.type === 'click').length
  const ctr = impressions ? Number(((clicks / impressions) * 100).toFixed(2)) : 0
  const estimatedEarnings = Number((impressions * 0.0025 + clicks * 0.08).toFixed(2))
  const spend = Number((clicks * 0.25 + impressions * 0.001).toFixed(2))

  return { impressions, clicks, ctr, estimatedEarnings, spend }
}
