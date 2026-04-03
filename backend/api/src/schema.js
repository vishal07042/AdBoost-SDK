import { z } from 'zod'

export const createCampaignSchema = z.object({
  advertiserId: z.string().min(1),
  name: z.string().min(2),
  dailyBudget: z.number().positive(),
  bidType: z.enum(['cpc', 'cpm']),
})

export const createCreativeSchema = z.object({
  campaignId: z.string().min(1),
  kind: z.enum(['image', 'text']),
  headline: z.string().min(2),
  imageUrl: z.string().url().optional(),
  body: z.string().optional(),
  targetUrl: z.string().url(),
})

export const createPlacementSchema = z.object({
  publisherId: z.string().min(1),
  name: z.string().min(2),
  sitePath: z.string().min(1),
  format: z.enum(['banner', 'rectangle', 'native']),
})

export const eventSchema = z.object({
  type: z.enum(['impression', 'click']),
  placementId: z.string().optional(),
  campaignId: z.string().optional(),
  creativeId: z.string().optional(),
  userAgent: z.string().optional(),
})
